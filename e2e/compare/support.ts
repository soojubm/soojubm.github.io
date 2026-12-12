import { expect, type Locator, type Page } from '@playwright/test'
import { PNG } from 'playwright-core/lib/utilsBundle'

import { openPage, revealTabPanels, stubIcons, type IconStub } from '../support'

const REACT_URL = `http://localhost:${process.env.E2E_REACT_PORT ?? 9300}`

interface OpenBothOptions {
  /** Lit 문서 페이지 id이자 React 데모 html 이름. */
  id: string
  icons?: IconStub
}

/** 같은 시간·테마·아이콘으로 Lit 문서 페이지와 React 데모를 연다. */
export const openBoth = async (
  lit: Page,
  react: Page,
  { id, icons = 'blank' }: OpenBothOptions,
) => {
  await openPage(lit, id, { icons })
  await revealTabPanels(lit)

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

/**
 * React 요소를 Lit 요소와 같은 화면 좌표에 놓고 같은 영역을 찍어 견준다.
 * 하위 픽셀 위치가 다르면 글자 안티앨리어싱이 달라지기 때문이다.
 */
export const expectSamePixels = async (
  lit: { page: Page; locator: Locator },
  react: { page: Page; locator: Locator },
  padding = 0,
) => {
  await lit.locator.scrollIntoViewIfNeeded()
  const box = await lit.locator.boundingBox()
  if (!box) throw new Error('Lit 요소의 위치를 알 수 없습니다.')

  await react.locator.evaluate((element, { x, y }) => {
    element.style.position = 'fixed'
    element.style.left = `${x}px`
    element.style.top = `${y}px`
  }, box)

  const clip = {
    x: box.x - padding,
    y: box.y - padding,
    width: box.width + padding * 2,
    height: box.height + padding * 2,
  }
  const diff = differingPixels(
    await react.page.screenshot({ clip }),
    await lit.page.screenshot({ clip }),
  )
  expect(diff, '다른 픽셀 수').toBe(0)
}

// 키보드 입력 뒤에 포커스를 옮기면 :focus-visible이 켜진다. 문서 페이지의 예제는 Tab 순서에 닿지 않아 직접 포커스한다.
export const focusByKeyboard = async (page: Page, target: Locator) => {
  await page.keyboard.press('Escape')
  await target.focus()
  await expect(target).toBeFocused()
}
