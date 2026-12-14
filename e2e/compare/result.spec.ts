import { expect, test, type Page } from '@playwright/test'

import { expectSamePixels, openBoth } from './support'

const open = async (lit: Page, react: Page) => {
  await openBoth(lit, react, { id: 'result', reducedMotion: true, icons: 'box' })
  await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
  // 폭은 예제 영역이 정하므로 React 쪽을 Lit과 같은 폭에 맞춘다.
  const width = (await lit.locator('fff-result').boundingBox())!.width
  await react.locator('main').evaluate((main, px) => (main.style.width = `${px}px`), width)
}

test.describe('Result: Lit과 React가 같다', () => {
  test('접근성 트리와 모양이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    const litResult = lit.locator('fff-result')
    const reactResult = react.locator('main > div')
    expect(await reactResult.ariaSnapshot()).toBe(await litResult.ariaSnapshot())

    // 옮겨 놓은 React 요소가 같은 자리의 다른 요소와 겹쳐 찍히지 않도록 견줄 요소만 보이게 한다.
    await litResult.evaluate(element => element.scrollIntoView({ block: 'center' }))
    await react.locator('main').evaluate(main => (main.style.visibility = 'hidden'))
    await reactResult.evaluate(element => (element.style.visibility = 'visible'))
    await expectSamePixels(
      { page: lit, locator: litResult },
      { page: react, locator: reactResult },
      { padding: 4 },
    )
  })

  test('결과 아이콘이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    // 아이콘 모양은 빈 상자로 그려지므로 가리키는 이름을 견준다.
    const litName = await lit.locator('fff-result fff-icon').getAttribute('name')
    const reactName = await react
      .locator('main > div i')
      .evaluate(icon => /\/([^/]+)\.svg/.exec(icon.style.mask || icon.style.webkitMask)?.[1])
    expect(litName).toBe('clipboard-check')
    expect(reactName).toBe(litName)
  })

  test('액션 버튼을 누르면 해당 동작이 실행된다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const name of ['홈으로', '주문내역 보기']) {
      await expect(lit.locator('fff-result').getByRole('button', { name })).toBeVisible()
      await react.locator('main > div').getByRole('button', { name }).click()
    }
    const events = await react.evaluate(() => (window as unknown as { events: string[] }).events)
    expect(events).toEqual(['secondary', 'primary'])
  })
})
