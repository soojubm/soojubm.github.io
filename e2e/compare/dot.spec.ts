import { expect, test, type Page } from '@playwright/test'

import { expectSamePixels, openBoth, pickStyles } from './support'

const STYLES = ['display', 'width', 'height', 'borderRadius', 'backgroundColor'] as const

const open = async (lit: Page, react: Page) => {
  await openBoth(lit, react, { id: 'dot', reducedMotion: true })
  await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
}

const litDots = (page: Page, panel: 'tone' | 'size') =>
  page.locator(`fff-tab-panel[value="${panel}"] fff-dot`)
const reactDots = (page: Page, demo: 'tones' | 'sizes') =>
  page.locator(`[data-demo="${demo}"] > span`)

const cases = [
  ['tone', 'tones'],
  ['size', 'sizes'],
] as const

test.describe('Dot: Lit과 React가 같다', () => {
  for (const [panel, demo] of cases) {
    test(`${panel}마다 보조 기술에 숨기고 모양이 같다`, async ({ page: lit, context }) => {
      const react = await context.newPage()
      await open(lit, react)

      const count = await litDots(lit, panel).count()
      expect(count).toBeGreaterThan(1)
      expect(await reactDots(react, demo).count()).toBe(count)

      for (let index = 0; index < count; index++) {
        const litDot = litDots(lit, panel).nth(index)
        const reactDot = reactDots(react, demo).nth(index)

        await expect(reactDot).toHaveAttribute('aria-hidden', 'true')
        await expect(litDot).toHaveAttribute('aria-hidden', 'true')
        expect(await pickStyles(reactDot, STYLES)).toEqual(await pickStyles(litDot, STYLES))
        await expectSamePixels(
          { page: lit, locator: litDot },
          { page: react, locator: reactDot },
          { padding: 2 },
        )
      }
    })
  }
})
