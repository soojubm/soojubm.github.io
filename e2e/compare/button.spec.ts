import { expect, test, type Locator, type Page } from '@playwright/test'
import { PNG } from 'playwright-core/lib/utilsBundle'

import { openPage, revealTabPanels } from '../support'

const REACT_URL = `http://localhost:${process.env.E2E_REACT_PORT ?? 9300}`

type Implementation = 'lit' | 'react'

// 같은 라벨의 버튼을 두 구현에서 찾는다. 역할과 이름으로 찾으므로 접근성 이름이 다르면 여기서 먼저 드러난다.
const open = async (page: Page, implementation: Implementation, fontFamily = '') => {
  if (implementation === 'lit') {
    await openPage(page, 'button', { icons: 'blank' })
    await revealTabPanels(page)
    return
  }

  await page.addInitScript(() => localStorage.setItem('theme', 'light'))
  await page.clock.setFixedTime(new Date('2026-01-15T09:00:00+09:00'))
  await page.goto(`${REACT_URL}/button.html`)
  // 글꼴은 앱 초기화(applyFont)가 정하는 값이라 컴포넌트 비교 밖이다. Lit 페이지의 값을 그대로 쓴다.
  await page.evaluate(
    font => document.documentElement.style.setProperty('--font-family', font),
    fontFamily,
  )
  await page.waitForLoadState('networkidle')
  await page.evaluate(() => document.fonts.ready)
}

const buttonOf = (page: Page, label: string): Locator =>
  page.getByRole('button', { name: label, exact: true }).first()

const STYLE_PROPERTIES = [
  'display',
  'alignItems',
  'justifyContent',
  'boxSizing',
  'width',
  'height',
  'minWidth',
  'gap',
  'paddingTop',
  'paddingRight',
  'paddingBottom',
  'paddingLeft',
  'borderTopWidth',
  'borderTopStyle',
  'borderTopColor',
  'borderTopLeftRadius',
  'backgroundColor',
  'boxShadow',
  'fontFamily',
  'fontSize',
  'fontWeight',
  'lineHeight',
  'letterSpacing',
  'textAlign',
  'textTransform',
  'whiteSpace',
  'color',
  'opacity',
  'cursor',
  'outlineStyle',
  'outlineColor',
  'outlineOffset',
] as const

const computedStyles = (locator: Locator) =>
  locator.evaluate((element, properties) => {
    const style = getComputedStyle(element)
    return Object.fromEntries(
      properties.map(property => [property, style[property as keyof CSSStyleDeclaration]]),
    )
  }, STYLE_PROPERTIES)

const differingPixels = (a: Buffer, b: Buffer) => {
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

// 키보드 입력 뒤에 포커스를 옮기면 :focus-visible이 켜진다. 문서 페이지의 예제는 Tab 순서에 닿지 않아 직접 포커스한다.
const focusByKeyboard = async (page: Page, target: Locator) => {
  await page.keyboard.press('Escape')
  await target.focus()
  await expect(target).toBeFocused()
}

const CASES = ['primary', 'secondary', 'tertiary', 'destructive', 'large', 'medium', 'disabled']

test.describe('Button: Lit과 React가 같다', () => {
  for (const label of CASES) {
    test(`${label}: 접근성 이름·스타일·화면이 같다`, async ({ page: lit, context }) => {
      const react = await context.newPage()
      await open(lit, 'lit')
      const fontFamily = await lit.evaluate(() =>
        getComputedStyle(document.documentElement).getPropertyValue('--font-family'),
      )
      await open(react, 'react', fontFamily)

      const litButton = buttonOf(lit, label)
      const reactButton = buttonOf(react, label)
      await expect(litButton).toHaveCount(1)
      await expect(reactButton).toHaveCount(1)

      expect(await computedStyles(reactButton)).toEqual(await computedStyles(litButton))
      expect(await reactButton.isDisabled()).toBe(await litButton.isDisabled())

      // 하위 픽셀 위치가 다르면 글자 안티앨리어싱이 달라지므로, React 버튼을 Lit 버튼과 같은 화면 좌표에 놓고 같은 영역을 찍는다.
      await litButton.scrollIntoViewIfNeeded()
      const box = await litButton.boundingBox()
      if (!box) throw new Error('Lit 버튼의 위치를 알 수 없습니다.')
      await reactButton.evaluate((element, { x, y }) => {
        element.style.position = 'fixed'
        element.style.left = `${x}px`
        element.style.top = `${y}px`
      }, box)

      const diff = differingPixels(
        await react.screenshot({ clip: box }),
        await lit.screenshot({ clip: box }),
      )
      expect(diff, '다른 픽셀 수').toBe(0)
    })
  }
})

test.describe('Button 상호작용: Lit과 React가 같다', () => {
  const openBoth = async (lit: Page, react: Page) => {
    await open(lit, 'lit')
    const fontFamily = await lit.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue('--font-family'),
    )
    await open(react, 'react', fontFamily)
  }

  const INTERACTION_PROPERTIES = [
    'borderTopColor',
    'backgroundColor',
    'color',
    'outlineStyle',
    'outlineWidth',
    'outlineColor',
    'outlineOffset',
    'opacity',
  ] as const

  const pick = (locator: Locator) =>
    locator.evaluate((element, properties) => {
      const style = getComputedStyle(element)
      return Object.fromEntries(
        properties.map(property => [property, style[property as keyof CSSStyleDeclaration]]),
      )
    }, INTERACTION_PROPERTIES)

  test('hover하면 테두리 색이 바뀐다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await openBoth(lit, react)

    await buttonOf(lit, 'secondary').hover()
    await buttonOf(react, 'secondary').hover()

    expect(await pick(buttonOf(react, 'secondary'))).toEqual(await pick(buttonOf(lit, 'secondary')))
  })

  test('키보드로 포커스하면 포커스 링이 보인다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await openBoth(lit, react)

    for (const page of [lit, react]) await focusByKeyboard(page, buttonOf(page, 'primary'))

    const litStyle = await pick(buttonOf(lit, 'primary'))
    expect(litStyle.outlineStyle).not.toBe('none')
    expect(await pick(buttonOf(react, 'primary'))).toEqual(litStyle)
  })

  test('누르거나 Enter·Space로 실행하고 disabled는 실행하지 않는다', async ({
    page: lit,
    context,
  }) => {
    const react = await context.newPage()
    await openBoth(lit, react)

    for (const page of [lit, react]) {
      await page.evaluate(() => {
        const w = window as unknown as { clicks: Record<string, number> }
        w.clicks = {}
        for (const label of ['primary', 'disabled']) {
          const button =
            [...document.querySelectorAll('button')].find(
              candidate => candidate.textContent?.trim() === label,
            ) ??
            [...document.querySelectorAll('fff-button')]
              .map(host => host.shadowRoot?.querySelector('button'))
              .find(
                candidate =>
                  candidate?.getRootNode() instanceof ShadowRoot &&
                  (candidate.getRootNode() as ShadowRoot).host.textContent?.trim() === label,
              )
          button?.addEventListener('click', () => (w.clicks[label] = (w.clicks[label] ?? 0) + 1))
        }
      })

      const primary = buttonOf(page, 'primary')
      await primary.click()
      await primary.focus()
      await page.keyboard.press('Enter')
      await page.keyboard.press('Space')
      await buttonOf(page, 'disabled').click({ force: true })

      const clicks = await page.evaluate(
        () => (window as unknown as { clicks: Record<string, number> }).clicks,
      )
      expect(clicks).toEqual({ primary: 3 })
    }
  })
})
