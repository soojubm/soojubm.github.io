import { expect, test, type Page } from '@playwright/test'

import { expectSamePixels, openBoth, pickStyles } from './support'

const STYLES = [
  'display',
  'height',
  'padding',
  'border',
  'borderRadius',
  'backgroundColor',
  'color',
  'fontSize',
  'gap',
] as const

const open = async (lit: Page, react: Page) => {
  await openBoth(lit, react, { id: 'tag', reducedMotion: true, icons: 'box' })
  await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
}

const litTones = (page: Page) => page.locator('fff-tag-group').first().locator('fff-tag')
const reactTones = (page: Page) => page.locator('[data-demo="tones"] > span')

test.describe('Tag: Lit과 React가 같다', () => {
  test('tone마다 글자·계산된 스타일·모양이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    const count = await litTones(lit).count()
    expect(count).toBeGreaterThan(5)
    expect(await reactTones(react).count()).toBe(count)

    for (let index = 0; index < count; index++) {
      const litTag = litTones(lit).nth(index)
      const reactTag = reactTones(react).nth(index)

      expect(await reactTag.textContent()).toBe(await litTag.textContent())
      expect(await pickStyles(reactTag, STYLES)).toEqual(await pickStyles(litTag, STYLES))
      await expectSamePixels(
        { page: lit, locator: litTag },
        { page: react, locator: reactTag },
        { padding: 2 },
      )
    }
  })

  test('아이콘이 있는 태그의 모양이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    const litTag = lit.locator('fff-tag[icon]').first()
    const reactTag = react.locator('[data-demo="icon"] > span')

    expect(await reactTag.textContent()).toBe(await litTag.textContent())
    expect(await pickStyles(reactTag, STYLES)).toEqual(await pickStyles(litTag, STYLES))
    await expectSamePixels(
      { page: lit, locator: litTag },
      { page: react, locator: reactTag },
      { padding: 2 },
    )
  })
})
