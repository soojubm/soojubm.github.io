import { expect, test, type Locator, type Page } from '@playwright/test'

import { expectSamePixels, focusByKeyboard, openBoth, pickStyles } from './support'

// 같은 라벨의 버튼을 두 구현에서 찾는다. 역할과 이름으로 찾으므로 접근성 이름이 다르면 여기서 먼저 드러난다.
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

const CASES = ['primary', 'secondary', 'tertiary', 'destructive', 'large', 'medium', 'disabled']

test.describe('Button: Lit과 React가 같다', () => {
  for (const label of CASES) {
    test(`${label}: 접근성 이름·스타일·화면이 같다`, async ({ page: lit, context }) => {
      const react = await context.newPage()
      await openBoth(lit, react, { id: 'button' })

      const litButton = buttonOf(lit, label)
      const reactButton = buttonOf(react, label)
      await expect(litButton).toHaveCount(1)
      await expect(reactButton).toHaveCount(1)

      expect(await pickStyles(reactButton, STYLE_PROPERTIES)).toEqual(
        await pickStyles(litButton, STYLE_PROPERTIES),
      )
      expect(await reactButton.isDisabled()).toBe(await litButton.isDisabled())

      await expectSamePixels(
        { page: lit, locator: litButton },
        { page: react, locator: reactButton },
      )
    })
  }
})

test.describe('Button 상호작용: Lit과 React가 같다', () => {
  test('hover하면 테두리 색이 바뀐다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await openBoth(lit, react, { id: 'button' })

    await buttonOf(lit, 'secondary').hover()
    await buttonOf(react, 'secondary').hover()

    expect(await pickStyles(buttonOf(react, 'secondary'), INTERACTION_PROPERTIES)).toEqual(
      await pickStyles(buttonOf(lit, 'secondary'), INTERACTION_PROPERTIES),
    )
  })

  test('키보드로 포커스하면 포커스 링이 보인다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await openBoth(lit, react, { id: 'button' })

    for (const page of [lit, react]) await focusByKeyboard(page, buttonOf(page, 'primary'))

    const litStyle = await pickStyles(buttonOf(lit, 'primary'), INTERACTION_PROPERTIES)
    expect(litStyle.outlineStyle).not.toBe('none')
    expect(await pickStyles(buttonOf(react, 'primary'), INTERACTION_PROPERTIES)).toEqual(litStyle)
  })

  test('누르거나 Enter·Space로 실행하고 disabled는 실행하지 않는다', async ({
    page: lit,
    context,
  }) => {
    const react = await context.newPage()
    await openBoth(lit, react, { id: 'button' })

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
