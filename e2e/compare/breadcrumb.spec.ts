import { expect, test, type Page } from '@playwright/test'

import { expectSamePixels, focusByKeyboard, openBoth } from './support'

const open = async (lit: Page, react: Page) => {
  await openBoth(lit, react, { id: 'breadcrumb', reducedMotion: true, icons: 'box' })
  await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
  // 폭은 예제 영역이 정하므로 React 쪽을 Lit과 같은 폭에 맞춘다.
  const width = (await litBreadcrumb(lit).boundingBox())!.width
  await react.locator('main').evaluate((main, px) => (main.style.width = `${px}px`), width)
}

const litBreadcrumb = (page: Page) => page.locator('fff-component-example fff-breadcrumb')
const reactBreadcrumb = (page: Page) => page.locator('main > nav')

test.describe('Breadcrumb: Lit과 React가 같다', () => {
  test('접근성 트리와 모양이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    expect(await reactBreadcrumb(react).ariaSnapshot()).toBe(
      await litBreadcrumb(lit).ariaSnapshot(),
    )
    // 옮겨 놓은 React 요소가 같은 자리의 다른 요소와 겹쳐 찍히지 않도록 견줄 요소만 보이게 한다.
    await litBreadcrumb(lit).evaluate(element => element.scrollIntoView({ block: 'center' }))
    await react.locator('main').evaluate(main => (main.style.visibility = 'hidden'))
    await reactBreadcrumb(react).evaluate(element => (element.style.visibility = 'visible'))
    await expectSamePixels(
      { page: lit, locator: litBreadcrumb(lit) },
      { page: react, locator: reactBreadcrumb(react) },
      { padding: 4 },
    )
  })

  test('링크는 주소를 갖고 현재 페이지는 aria-current로 알린다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    const litLinks = litBreadcrumb(lit).getByRole('link')
    const reactLinks = reactBreadcrumb(react).getByRole('link')
    expect(
      await reactLinks.evaluateAll(links => links.map(link => link.getAttribute('href'))),
    ).toEqual(await litLinks.evaluateAll(links => links.map(link => link.getAttribute('href'))))
    expect(await litLinks.count()).toBe(2)
    await expect(litBreadcrumb(lit).locator('[aria-current="page"]')).toHaveText('현재 페이지')
    await expect(reactBreadcrumb(react).locator('[aria-current="page"]')).toHaveText('현재 페이지')
  })

  test('키보드 포커스 링이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    const litLink = litBreadcrumb(lit).getByRole('link').first()
    // 숨긴 뒤에도 찾도록 역할이 아닌 태그로 찾는다.
    const reactLink = reactBreadcrumb(react).locator('a').first()
    await focusByKeyboard(lit, litLink)
    await focusByKeyboard(react, reactLink)
    await litBreadcrumb(lit).evaluate(element => element.scrollIntoView({ block: 'center' }))
    await react.locator('main').evaluate(main => (main.style.visibility = 'hidden'))
    await reactBreadcrumb(react).evaluate(element => (element.style.visibility = 'visible'))
    // 숨기는 순간 포커스가 풀리므로, 키보드를 쓴 직후라 focus-visible이 되는 상태로 다시 준다.
    await reactLink.focus()
    // 링은 가로로 잘리는 경로 영역 안에서 그려지므로 링크만이 아니라 영역째 견준다.
    await expectSamePixels(
      { page: lit, locator: litBreadcrumb(lit) },
      { page: react, locator: reactBreadcrumb(react) },
      { padding: 6 },
    )
  })

  test('현재 위치 점은 툴팁 트리거 영역을 갖는다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    const litIndicator = litBreadcrumb(lit).locator('fff-current-indicator')
    const reactIndicator = reactBreadcrumb(react).locator(':scope > span[aria-hidden="true"]')
    const litBox = (await litIndicator.boundingBox())!
    const reactBox = (await reactIndicator.boundingBox())!
    expect(reactBox.width).toBe(litBox.width)
    expect(reactBox.height).toBe(litBox.height)
  })
})
