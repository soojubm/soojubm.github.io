import { expect, test, type Page } from '@playwright/test'

import { expectSamePixels, openBoth } from './support'

const open = async (lit: Page, react: Page) => {
  await openBoth(lit, react, { id: 'step', reducedMotion: true, icons: 'box' })
  await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
  // 폭은 예제 영역이 정하므로 React 쪽을 Lit과 같은 폭에 맞춘다.
  const width = (await litStep(lit, 'horizontal').boundingBox())!.width
  await react.locator('main').evaluate((main, px) => (main.style.width = `${px}px`), width)
}

const litStep = (page: Page, panel: string) =>
  page.locator(`fff-tab-panel[value="${panel}"]`).first().locator('fff-step')
const reactStep = (page: Page, demo: string) => page.locator(`[data-demo="${demo}"] > div`)

test.describe('Step: Lit과 React가 같다', () => {
  for (const panel of ['horizontal', 'vertical']) {
    test(`${panel}: 접근성 트리와 모양이 같다`, async ({ page: lit, context }) => {
      const react = await context.newPage()
      await open(lit, react)

      const litTarget = litStep(lit, panel)
      const reactTarget = reactStep(react, panel)
      expect(await reactTarget.ariaSnapshot()).toBe(await litTarget.ariaSnapshot())

      // 옮겨 놓은 React 요소가 같은 자리의 다른 요소와 겹쳐 찍히지 않도록 견줄 요소만 보이게 한다.
      await litTarget.evaluate(element => element.scrollIntoView({ block: 'center' }))
      await react.locator('main').evaluate(main => (main.style.visibility = 'hidden'))
      await reactTarget.evaluate(element => (element.style.visibility = 'visible'))
      await expectSamePixels(
        { page: lit, locator: litTarget },
        { page: react, locator: reactTarget },
        { padding: 4 },
      )
    })
  }

  test('현재 단계를 aria-current로 알린다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    const read = (items: import('@playwright/test').Locator) =>
      items.evaluateAll(nodes => nodes.map(node => node.getAttribute('aria-current')))
    expect(await read(reactStep(react, 'horizontal').getByRole('listitem'))).toEqual(
      await read(litStep(lit, 'horizontal').getByRole('listitem')),
    )
    expect(await read(reactStep(react, 'vertical').getByRole('listitem'))).toEqual(
      await read(litStep(lit, 'vertical').getByRole('listitem')),
    )
  })
})
