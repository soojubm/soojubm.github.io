import { expect, test, type Page } from '@playwright/test'

import { expectSamePixels, openBoth } from './support'

const open = async (lit: Page, react: Page) => {
  await openBoth(lit, react, { id: 'textarea', reducedMotion: true })
  await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
  const width = (await litFields(lit, 'default').first().boundingBox())!.width
  await react.locator('main').evaluate((main, px) => (main.style.width = `${px}px`), width)
}

const litFields = (page: Page, panel: string) =>
  page.locator(`fff-tab-panel[value="${panel}"]`).first().locator('fff-textarea')
const reactFields = (page: Page, demo: string) => page.locator(`[data-demo="${demo}"] > div`)

const cases = [
  ['default', 1],
  ['description', 2],
  ['state', 3],
] as const

test.describe('Textarea: Lit과 React가 같다', () => {
  for (const [panel, expected] of cases) {
    test(`${panel}: 접근성 트리와 모양이 같다`, async ({ page: lit, context }) => {
      const react = await context.newPage()
      await open(lit, react)

      expect(await litFields(lit, panel).count()).toBe(expected)
      expect(await reactFields(react, panel).count()).toBe(expected)

      for (let index = 0; index < expected; index++) {
        const litField = litFields(lit, panel).nth(index)
        const reactField = reactFields(react, panel).nth(index)

        expect(await reactField.ariaSnapshot()).toBe(await litField.ariaSnapshot())
        await litField.evaluate(element => element.scrollIntoView({ block: 'center' }))
        await react.locator('main').evaluate(main => (main.style.visibility = 'hidden'))
        await reactField.evaluate(element => (element.style.visibility = 'visible'))
        await expectSamePixels(
          { page: lit, locator: litField },
          { page: react, locator: reactField },
          { padding: 4 },
        )
        await react.locator('main').evaluate(main => (main.style.visibility = ''))
        await reactField.evaluate(element => (element.style.visibility = ''))
      }
    })
  }

  test('입력하면 글자 수를 함께 보여 주고 input으로 알린다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const [page, field] of [
      [lit, litFields(lit, 'description').first()],
      [react, reactFields(react, 'description').first()],
    ] as const) {
      await field.getByRole('textbox').click()
      await page.keyboard.type('안녕하세요')
      await expect(field.getByRole('textbox')).toHaveValue('안녕하세요')
    }
    expect(await reactFields(react, 'description').first().ariaSnapshot()).toBe(
      await litFields(lit, 'description').first().ariaSnapshot(),
    )
    await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
    await litFields(lit, 'description')
      .first()
      .evaluate(e => e.scrollIntoView({ block: 'center' }))
    // 숨기기와 보이기를 나눠 부르면 그 사이에 포커스가 풀릴 수 있어 한 번에 바꾼다.
    await reactFields(react, 'description')
      .first()
      .evaluate(element => {
        element.closest('main')!.style.visibility = 'hidden'
        element.style.visibility = 'visible'
      })
    await expectSamePixels(
      { page: lit, locator: litFields(lit, 'description').first() },
      { page: react, locator: reactFields(react, 'description').first() },
      { padding: 4 },
    )
  })
})
