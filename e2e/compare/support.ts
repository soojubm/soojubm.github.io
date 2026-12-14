import { expect, type Locator, type Page } from '@playwright/test'
import { PNG } from 'playwright-core/lib/utilsBundle'

import { openPage, revealTabPanels, stubIcons, type IconStub } from '../support'

const REACT_URL = `http://localhost:${process.env.E2E_REACT_PORT ?? 9300}`

interface OpenBothOptions {
  /** Lit 문서 페이지 id이자 React 데모 html 이름. */
  id: string
  /** React 데모와 견줄 Lit 페이지 id. 문서 페이지가 없는 도메인 컴포넌트는 그 요소를 쓰는 다른 페이지를 연다. */
  litId?: string
  icons?: IconStub
  /** 전환·애니메이션을 바로 끝나게 해, 시작 때 재생되는 모션이 화면 비교에 끼지 않게 한다. */
  reducedMotion?: boolean
  /** Lit 문서 페이지의 탭 패널을 모두 보이게 한다. 패널 전환을 견줄 때는 끈다. */
  revealPanels?: boolean
}

/** 같은 시간·테마·아이콘으로 Lit 문서 페이지와 React 데모를 연다. */
export const openBoth = async (
  lit: Page,
  react: Page,
  { id, litId = id, icons = 'blank', reducedMotion = false, revealPanels = true }: OpenBothOptions,
) => {
  // 웹폰트는 외부 서버에서 글자 집합 단위로 늦게 도착해, 두 페이지가 같은 글꼴로 그려지는 시점이 실행마다 달라진다.
  // 두 구현을 견주는 데 글꼴은 변수가 아니므로 막아서, 둘 다 같은 대체 글꼴로 그린다.
  await Promise.all(
    [lit, react].map(page =>
      page.route(/fonts\.(googleapis|gstatic)\.com/, route => route.abort()),
    ),
  )

  const motion = reducedMotion ? 'reduce' : 'no-preference'
  await Promise.all([lit, react].map(page => page.emulateMedia({ reducedMotion: motion })))

  await openPage(lit, litId, { icons })
  if (revealPanels) await revealTabPanels(lit)

  // 글꼴은 앱 초기화(applyFont)가 정하는 값이라 컴포넌트 비교 밖이다. Lit 페이지의 값을 그대로 쓴다.
  const fontFamily = await lit.evaluate(() =>
    getComputedStyle(document.documentElement).getPropertyValue('--font-family'),
  )

  await stubIcons(react, icons)
  await react.addInitScript(() => localStorage.setItem('theme', 'light'))
  await react.clock.setFixedTime(new Date('2026-01-15T09:00:00+09:00'))
  await react.goto(`${REACT_URL}/${id}.html`)
  await react.evaluate(
    font => document.documentElement.style.setProperty('--font-family', font),
    fontFamily,
  )
  await react.waitForLoadState('networkidle')
  await react.evaluate(() => document.fonts.ready)
}

export const pickStyles = (locator: Locator, properties: readonly string[]) =>
  locator.evaluate((element, names) => {
    const style = getComputedStyle(element)
    return Object.fromEntries(names.map(name => [name, style[name as keyof CSSStyleDeclaration]]))
  }, properties)

export const differingPixels = (a: Buffer, b: Buffer) => {
  const first = PNG.sync.read(a)
  const second = PNG.sync.read(b)
  if (first.width !== second.width || first.height !== second.height) return Infinity

  let count = 0
  for (let index = 0; index < first.data.length; index += 4) {
    const delta =
      Math.abs(first.data[index] - second.data[index]) +
      Math.abs(first.data[index + 1] - second.data[index + 1]) +
      Math.abs(first.data[index + 2] - second.data[index + 2]) +
      Math.abs(first.data[index + 3] - second.data[index + 3])
    if (delta > 8) count++
  }
  return count
}

interface PixelOptions {
  padding?: number
  /** 요소가 컨테이너 폭만큼 늘어날 때 찍을 폭. */
  width?: number
  /** 허용할 다른 픽셀 수. 원인을 알 수 없는 가장자리 안티앨리어싱 차이를 이름 붙여 허용할 때만 쓴다. */
  tolerance?: number
}

/**
 * React 요소를 Lit 요소와 같은 화면 좌표에 놓고 같은 영역을 찍어 견준다.
 * 하위 픽셀 위치가 다르면 글자 안티앨리어싱이 달라지기 때문이다.
 */
export const expectSamePixels = async (
  lit: { page: Page; locator: Locator },
  react: { page: Page; locator: Locator },
  { padding = 0, width, tolerance = 0 }: PixelOptions = {},
) => {
  await lit.locator.scrollIntoViewIfNeeded()
  const box = await lit.locator.boundingBox()
  if (!box) throw new Error('Lit 요소의 위치를 알 수 없습니다.')

  // fixed로 옮기면 합성 레이어가 따로 생겨 회전한 요소의 안티앨리어싱이 달라진다. 흐름은 그대로 두고 그린 자리만 옮긴다.
  // 같은 요소를 여러 번 견줄 수 있도록, 앞서 옮긴 자리를 먼저 되돌린 뒤 잰다.
  await react.locator.evaluate(element => {
    element.style.position = ''
    element.style.left = ''
    element.style.top = ''
  })
  await react.locator.scrollIntoViewIfNeeded()
  const reactBox = await react.locator.boundingBox()
  if (!reactBox) throw new Error('React 요소의 위치를 알 수 없습니다.')
  await react.locator.evaluate(
    (element, offset) => {
      element.style.position = 'relative'
      element.style.left = `${offset.x}px`
      element.style.top = `${offset.y}px`
    },
    { x: box.x - reactBox.x, y: box.y - reactBox.y },
  )

  const clip = {
    x: box.x - padding,
    y: box.y - padding,
    width: (width ?? box.width) + padding * 2,
    height: box.height + padding * 2,
  }
  // 글꼴 교체나 직전 상호작용의 잔상으로 한 프레임만 다를 수 있어, 같아질 때까지 잠깐 다시 찍는다.
  await expect
    .poll(
      async () =>
        differingPixels(await react.page.screenshot({ clip }), await lit.page.screenshot({ clip })),
      { message: '다른 픽셀 수', timeout: 3000 },
    )
    .toBeLessThanOrEqual(tolerance)
}

// 키보드 입력 뒤에 포커스를 옮기면 :focus-visible이 켜진다. 문서 페이지의 예제는 Tab 순서에 닿지 않아 직접 포커스한다.
export const focusByKeyboard = async (page: Page, target: Locator) => {
  await page.keyboard.press('Escape')
  await target.focus()
  await expect(target).toBeFocused()
}
