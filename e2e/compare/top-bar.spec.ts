import { expect, test, type Locator, type Page } from '@playwright/test'

import { expectSamePixels, focusByKeyboard, openBoth } from './support'

const open = async (lit: Page, react: Page) => {
  await openBoth(lit, react, { id: 'top-bar', reducedMotion: true, icons: 'box' })
  await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
  // 폭은 예제 영역이 정하므로 React 쪽을 Lit과 같은 폭에 맞춘다.
  const width = (await litBars(lit).first().boundingBox())!.width
  await react.locator('main').evaluate((main, px) => (main.style.width = `${px}px`), width)
}

const litBars = (page: Page) => page.locator('fff-component-example fff-top-bar')
const reactBars = (page: Page) => page.locator('main > div:has(> header)')

// 옮겨 놓은 React 요소가 같은 자리의 다른 요소와 겹쳐 찍히지 않도록 견줄 요소만 보이게 한다.
const isolate = async (lit: Page, react: Page, index: number) => {
  await litBars(lit)
    .nth(index)
    .evaluate(element => element.scrollIntoView({ block: 'center' }))
  await react.locator('main').evaluate(main => (main.style.visibility = 'hidden'))
  await reactBars(react)
    .nth(index)
    .evaluate(element => (element.style.visibility = 'visible'))
}

test.describe('TopBar: Lit과 React가 같다', () => {
  // 더보기 메뉴가 붙은 셋째 예제는 옮기지 않았으므로 앞의 둘만 견준다.
  for (const [index, name] of ['닫기', '액션'].entries()) {
    test(`${name}: 접근성 트리와 모양이 같다`, async ({ page: lit, context }) => {
      const react = await context.newPage()
      await open(lit, react)

      expect(await reactBars(react).nth(index).ariaSnapshot()).toBe(
        await litBars(lit).nth(index).ariaSnapshot(),
      )
      await isolate(lit, react, index)
      await expectSamePixels(
        { page: lit, locator: litBars(lit).nth(index) },
        { page: react, locator: reactBars(react).nth(index) },
        { padding: 0 },
      )
    })
  }

  test('뒤로·닫기 버튼을 누르면 nav-click으로 알린다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)
    await lit.evaluate(() => {
      const events: string[] = []
      document
        .querySelectorAll('fff-top-bar')
        .forEach((bar, index) =>
          bar.addEventListener('nav-click', () => events.push(String(index))),
        )
      Object.assign(window, { events })
    })

    await litBars(lit).nth(0).getByRole('button', { name: '닫기' }).click()
    await litBars(lit).nth(1).getByRole('button', { name: '뒤로' }).click()
    await reactBars(react).nth(0).getByRole('button', { name: '닫기' }).click()
    await reactBars(react).nth(1).getByRole('button', { name: '뒤로' }).click()

    const read = (page: Page) =>
      page.evaluate(() => (window as unknown as { events: string[] }).events)
    expect(await read(lit)).toEqual(['0', '1'])
    expect(await read(react)).toEqual(['close', 'back'])
  })

  test('키보드 포커스 링이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    const litButton = litBars(lit).nth(0).getByRole('button', { name: '닫기' })
    const reactButton = reactBars(react).nth(0).getByRole('button', { name: '닫기' })
    await focusByKeyboard(lit, litButton)
    await focusByKeyboard(react, reactButton)

    // 포커스로 뜬 툴팁이 링 곁에 함께 찍히므로(툴팁은 별도 컴포넌트) 링의 계산값을 견준다.
    const ring = (button: Locator) =>
      button.evaluate(element => {
        const style = getComputedStyle(element)
        return [
          style.outlineStyle,
          style.outlineWidth,
          style.outlineColor,
          style.outlineOffset,
          style.borderRadius,
        ].join(' ')
      })
    const litRing = await ring(litButton)
    expect(litRing).not.toContain('none')
    expect(await ring(reactButton)).toBe(litRing)
  })
})
