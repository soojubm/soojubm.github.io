import { expect, test, type Page } from '@playwright/test'

import { expectSamePixels, focusByKeyboard, openBoth, pickStyles } from './support'

const STYLES = [
  'display',
  'alignItems',
  'gap',
  'borderRadius',
  'textDecorationLine',
  'textDecorationSkipInk',
  'lineHeight',
  'color',
  'fontSize',
] as const

const open = async (lit: Page, react: Page) => {
  await openBoth(lit, react, { id: 'link', reducedMotion: true, icons: 'box' })
  await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
}

const litLink = (page: Page) => page.locator('fff-component-example fff-link a').first()
const reactLink = (page: Page) => page.getByRole('link', { name: '고래잡이' })

test.describe('Link: Lit과 React가 같다', () => {
  test('주소·새 탭 속성·계산된 스타일·모양이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const attribute of ['href', 'target', 'rel']) {
      expect(await reactLink(react).getAttribute(attribute)).toBe(
        await litLink(lit).getAttribute(attribute),
      )
    }
    expect(await reactLink(react).getAttribute('target')).toBe('_blank')
    expect(await pickStyles(reactLink(react), STYLES)).toEqual(
      await pickStyles(litLink(lit), STYLES),
    )
    await expectSamePixels(
      { page: lit, locator: litLink(lit) },
      { page: react, locator: reactLink(react) },
      { padding: 4 },
    )
  })

  test('키보드 포커스 링이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    await focusByKeyboard(lit, litLink(lit))
    await focusByKeyboard(react, reactLink(react))
    await expectSamePixels(
      { page: lit, locator: litLink(lit) },
      { page: react, locator: reactLink(react) },
      { padding: 6 },
    )
  })

  test('external이 아니면 같은 탭으로 열고 아이콘·rel을 붙이지 않는다', async ({
    page: lit,
    context,
  }) => {
    const react = await context.newPage()
    await open(lit, react)

    const internal = react.getByRole('link', { name: '같은 탭 링크' })
    await expect(internal).toHaveAttribute('target', '_self')
    await expect(internal).not.toHaveAttribute('rel')
    expect(await internal.locator('i').count()).toBe(0)
    expect(await reactLink(react).locator('i').count()).toBe(1)
    expect(await litLink(lit).locator('fff-icon').count()).toBe(1)
  })
})
