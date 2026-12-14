import { expect, test, type Page } from '@playwright/test'

import { expectSamePixels, openBoth } from './support'

const open = async (lit: Page, react: Page) => {
  await openBoth(lit, react, { id: 'notice', reducedMotion: true, icons: 'box' })
  await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
  // 폭은 컬럼이 정하므로 React 쪽을 Lit과 같은 폭에 맞춘다.
  const width = (await litNotices(lit, 'variant').first().boundingBox())!.width
  await react.locator('main').evaluate((main, px) => (main.style.width = `${px}px`), width)
}

const litNotices = (page: Page, panel: string) =>
  page.locator(`fff-tab-panel[value="${panel}"]`).first().locator('fff-notice')
const reactNotices = (page: Page, demo: string) => page.locator(`[data-demo="${demo}"] > div`)

const cases = [
  ['variant', 3],
  ['action', 2],
] as const

test.describe('Notice: Lit과 React가 같다', () => {
  for (const [panel, expected] of cases) {
    test(`${panel}: 접근성 트리와 모양이 같다`, async ({ page: lit, context }) => {
      const react = await context.newPage()
      await open(lit, react)

      expect(await litNotices(lit, panel).count()).toBe(expected)
      expect(await reactNotices(react, panel).count()).toBe(expected)

      for (let index = 0; index < expected; index++) {
        const litNotice = litNotices(lit, panel).nth(index)
        const reactNotice = reactNotices(react, panel).nth(index)

        expect(await reactNotice.ariaSnapshot()).toBe(await litNotice.ariaSnapshot())
        // 옮겨 놓은 React 요소가 같은 자리의 다른 요소와 겹쳐 찍히지 않도록 견줄 요소만 보이게 한다.
        await litNotice.evaluate(element => element.scrollIntoView({ block: 'center' }))
        await react.locator('main').evaluate(main => (main.style.visibility = 'hidden'))
        await reactNotice.evaluate(element => (element.style.visibility = 'visible'))
        await expectSamePixels(
          { page: lit, locator: litNotice },
          { page: react, locator: reactNotice },
          { padding: 4 },
        )
        await react.locator('main').evaluate(main => (main.style.visibility = ''))
        await reactNotice.evaluate(element => (element.style.visibility = ''))
      }
    })
  }

  test('상태마다 같은 아이콘을 쓴다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    // 아이콘 모양은 빈 상자로 그려지므로 가리키는 이름을 견준다.
    const litNames = await litNotices(lit, 'variant')
      .locator('fff-icon')
      .evaluateAll(icons => icons.map(icon => icon.getAttribute('name')))
    const reactNames = await reactNotices(react, 'variant')
      .locator('i')
      .evaluateAll(icons =>
        icons.map(icon => /\/([^/]+)\.svg/.exec(icon.style.mask || icon.style.webkitMask)?.[1]),
      )
    expect(litNames).toHaveLength(3)
    expect(reactNames).toEqual(litNames)
  })

  test('닫기 버튼을 누르면 사라지고 dismiss를 알린다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)
    await lit.evaluate(() => {
      const events: string[] = []
      document
        .querySelectorAll('fff-tab-panel[value="action"] fff-notice')[1]
        .addEventListener('dismiss', () => events.push('dismiss-info'))
      Object.assign(window, { events })
    })

    await litNotices(lit, 'action').nth(1).getByRole('button', { name: '닫기' }).click()
    await reactNotices(react, 'action').nth(1).getByRole('button', { name: '닫기' }).click()

    await expect(litNotices(lit, 'action')).toHaveCount(2)
    await expect(litNotices(lit, 'action').nth(1)).toBeEmpty()
    await expect(reactNotices(react, 'action')).toHaveCount(1)

    const read = (page: Page) =>
      page.evaluate(() => (window as unknown as { events: string[] }).events)
    expect(await read(react)).toEqual(await read(lit))
  })

  test('액션 버튼을 누르면 해당 동작이 실행된다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const name of ['나중에', '갱신하기']) {
      await expect(litNotices(lit, 'action').first().getByRole('button', { name })).toBeVisible()
      await reactNotices(react, 'action').first().getByRole('button', { name }).click()
    }
    const events = await react.evaluate(() => (window as unknown as { events: string[] }).events)
    expect(events).toEqual(['secondary', 'primary'])
  })
})
