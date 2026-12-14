import { expect, test, type Page } from '@playwright/test'

import { expectSamePixels, openBoth } from './support'

const open = async (lit: Page, react: Page) => {
  await openBoth(lit, react, { id: 'input', reducedMotion: true, icons: 'box' })
  await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
  // 필드 폭은 컬럼이 정하므로 React 쪽을 Lit과 같은 폭에 맞춘다.
  const width = (await litFields(lit, 'size').first().boundingBox())!.width
  await react.locator('main').evaluate((main, px) => (main.style.width = `${px}px`), width)
}

const litFields = (page: Page, panel: string) =>
  page.locator(`fff-tab-panel[value="${panel}"]`).first().locator('fff-textfield')
const reactFields = (page: Page, demo: string) => page.locator(`[data-demo="${demo}"] > div`)

const cases = [
  ['size', 2],
  ['label', 3],
  ['icon', 2],
  ['state', 3],
] as const

test.describe('Textfield: Lit과 React가 같다', () => {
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
        // 옮겨 놓은 React 요소가 같은 자리의 다른 요소와 겹쳐 찍히지 않도록 견줄 요소만 보이게 한다.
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

  test('입력하면 input으로 value를 알리고 모양이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)
    await lit.evaluate(() => {
      const events: unknown[] = []
      document
        .querySelector('fff-tab-panel[value="size"] fff-textfield')!
        .addEventListener('input', event => events.push((event as CustomEvent).detail))
      Object.assign(window, { events })
    })

    for (const [page, field] of [
      [lit, litFields(lit, 'size').first().getByRole('textbox')],
      [react, reactFields(react, 'size').first().getByRole('textbox')],
    ] as const) {
      await field.click()
      await page.keyboard.type('abc')
      await expect(field).toHaveValue('abc')
    }

    const read = (page: Page) =>
      page.evaluate(() => (window as unknown as { events: unknown[] }).events)
    expect(await read(react)).toEqual(await read(lit))
  })

  test('설명 문구가 입력의 접근 가능한 설명으로 연결된다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    const description = '가입 후에는 변경할 수 없어요.'
    await expect(litFields(lit, 'label').nth(1).getByRole('textbox')).toHaveAccessibleDescription(
      description,
    )
    await expect(
      reactFields(react, 'label').nth(1).getByRole('textbox'),
    ).toHaveAccessibleDescription(description)
  })

  test('비활성 필드는 입력을 받지 않는다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    await expect(litFields(lit, 'state').nth(1).getByRole('textbox')).toBeDisabled()
    await expect(reactFields(react, 'state').nth(1).getByRole('textbox')).toBeDisabled()
  })
})
