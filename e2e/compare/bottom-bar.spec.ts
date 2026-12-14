import { expect, test, type Page } from '@playwright/test'

import { expectSamePixels, focusByKeyboard, openBoth } from './support'

const open = async (lit: Page, react: Page) => {
  await openBoth(lit, react, { id: 'bottom-bar', reducedMotion: true, icons: 'box' })
  await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
  // 폭은 예제 영역이 정하므로 React 쪽을 Lit과 같은 폭에 맞춘다.
  const width = (await litBar(lit).boundingBox())!.width
  await react.locator('main').evaluate((main, px) => (main.style.width = `${px}px`), width)
}

const litBar = (page: Page) => page.locator('fff-component-example fff-bottom-bar')
const reactBar = (page: Page) => page.locator('main > div')

// 옮겨 놓은 React 요소가 같은 자리의 다른 요소와 겹쳐 찍히지 않도록 견줄 요소만 보이게 한다.
const compare = async (lit: Page, react: Page) => {
  await litBar(lit).evaluate(element => element.scrollIntoView({ block: 'center' }))
  await react.locator('main').evaluate(main => (main.style.visibility = 'hidden'))
  await reactBar(react).evaluate(element => (element.style.visibility = 'visible'))
  await expectSamePixels(
    { page: lit, locator: litBar(lit) },
    { page: react, locator: reactBar(react) },
    { padding: 8 },
  )
}

test.describe('BottomBar: Lit과 React가 같다', () => {
  test('접근성 트리와 모양이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    expect(await reactBar(react).ariaSnapshot()).toBe(await litBar(lit).ariaSnapshot())
    await compare(lit, react)
  })

  test('항목을 누르면 현재 항목이 옮겨 가고 change로 알린다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)
    await lit.evaluate(() => {
      const events: unknown[] = []
      document
        .querySelector('fff-bottom-bar')!
        .addEventListener('change', event => events.push((event as CustomEvent).detail))
      Object.assign(window, { events })
    })

    await litBar(lit).getByRole('link', { name: '설정' }).click()
    await reactBar(react).getByRole('link', { name: '설정' }).click()
    await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))

    // 주소가 '#'인 항목은 이동하지 않으므로 문서 주소가 바뀌지 않는다.
    expect(lit.url()).not.toContain('#')
    expect(react.url()).not.toContain('#')
    await expect(litBar(lit).locator('[aria-current="page"]')).toHaveText('설정')
    await expect(reactBar(react).locator('[aria-current="page"]')).toHaveText('설정')
    const read = (page: Page) =>
      page.evaluate(() => (window as unknown as { events: unknown[] }).events)
    expect(await read(lit)).toEqual([{ value: 2 }])
    expect(await read(react)).toEqual(await read(lit))
    expect(await reactBar(react).ariaSnapshot()).toBe(await litBar(lit).ariaSnapshot())
    await compare(lit, react)
  })

  test('키보드 포커스 링이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    const litLink = litBar(lit).getByRole('link').nth(1)
    // 숨긴 뒤에도 찾도록 역할이 아닌 태그로 찾는다.
    const reactLink = reactBar(react).locator('a').nth(1)
    await focusByKeyboard(lit, litLink)
    await focusByKeyboard(react, reactLink)
    await litBar(lit).evaluate(element => element.scrollIntoView({ block: 'center' }))
    await react.locator('main').evaluate(main => (main.style.visibility = 'hidden'))
    await reactBar(react).evaluate(element => (element.style.visibility = 'visible'))
    // 숨기는 순간 포커스가 풀리므로, 키보드를 쓴 직후라 focus-visible이 되는 상태로 다시 준다.
    await reactLink.focus()
    await expectSamePixels(
      { page: lit, locator: litBar(lit) },
      { page: react, locator: reactBar(react) },
      { padding: 8 },
    )
  })
})
