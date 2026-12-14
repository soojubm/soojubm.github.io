import { expect, test, type Page } from '@playwright/test'

import { openBoth, pickStyles } from './support'

const STYLES = [
  'display',
  'flexDirection',
  'position',
  'paddingTop',
  'paddingRight',
  'paddingBottom',
  'paddingLeft',
  'borderTopWidth',
  'borderTopStyle',
  'borderTopColor',
  'borderLeftWidth',
  'borderTopLeftRadius',
  'backgroundColor',
  'backgroundImage',
  'color',
  'boxShadow',
  'clipPath',
  'marginLeft',
  'marginRight',
] as const

const open = async (lit: Page, react: Page) => {
  await openBoth(lit, react, { id: 'surface', reducedMotion: true })
  await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
}

const litSurfaces = (page: Page, panel: string) =>
  page.locator(`fff-tab-panel[value="${panel}"]`).first().locator('fff-surface')
const reactSurfaces = (page: Page, demo: string) => page.locator(`[data-demo="${demo}"] > div`)

const cases = [
  ['variant', 4],
  ['radius', 2],
  ['bleed', 2],
] as const

test.describe('Surface: Lit과 React가 같다', () => {
  for (const [panel, expected] of cases) {
    test(`${panel}: 면의 계산된 스타일이 같다`, async ({ page: lit, context }) => {
      const react = await context.newPage()
      await open(lit, react)

      expect(await litSurfaces(lit, panel).count()).toBe(expected)
      expect(await reactSurfaces(react, panel).count()).toBe(expected)

      for (let index = 0; index < expected; index++) {
        const litSurface = litSurfaces(lit, panel).nth(index)
        const reactSurface = reactSurfaces(react, panel).nth(index)
        // bleed의 padding·번짐은 뷰포트 단위라 같은 뷰포트의 계산값을 견준다.
        expect(await pickStyles(reactSurface, STYLES)).toEqual(await pickStyles(litSurface, STYLES))
      }
    })
  }

  test('좁은 화면에서 narrow는 면이 페이지 좌우 여백까지 넓어진다', async ({
    page: lit,
    context,
  }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const page of [lit, react]) await page.setViewportSize({ width: 700, height: 900 })
    const litSurface = litSurfaces(lit, 'bleed').first()
    const reactSurface = reactSurfaces(react, 'bleed').first()

    expect(await pickStyles(reactSurface, STYLES)).toEqual(await pickStyles(litSurface, STYLES))
    // 넓은 화면에서는 걷지 않은 값과 달라야 해서, 좁은 화면 규칙이 실제로 적용됐는지도 본다.
    expect(await reactSurface.evaluate(e => getComputedStyle(e).borderTopLeftRadius)).toBe('0px')
  })
})
