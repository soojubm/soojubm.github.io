import { expect, test, type Page } from '@playwright/test'

import { expectSamePixels, openBoth } from './support'

// 도메인 컴포넌트는 Lit 문서 페이지가 없어, 이 요소들을 이미 쓰는 pattern 페이지를 연 뒤 같은 구성을 직접 만들어 견준다.
const HOST_ID = 'litHost'
const WIDTH = 640

const open = async (lit: Page, react: Page) => {
  await openBoth(lit, react, {
    id: 'media-card',
    litId: 'pattern',
    reducedMotion: true,
    icons: 'box',
  })
  await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
  await lit.evaluate(
    ([id, width]) => {
      const host = document.createElement('main')
      host.id = id as string
      host.style.cssText = `position:absolute;top:0;left:0;width:${width}px;padding:32px;box-sizing:content-box;background:var(--background-base-color);z-index:9999;display:flex;gap:16px`
      host.innerHTML = `<div data-demo="media-card" style="display:flex;gap:16px">
        <fff-media-card heading="기생충" subtitle="Parasite" director="봉준호" country="대한민국" year="2019"></fff-media-card>
        <fff-media-card heading="제목만 있는 카드"></fff-media-card>
        <div style="width:320px"><fff-media-card heading="넓은 카드" subtitle="Wide" director="감독" country="일본" year="2001"></fff-media-card></div>
      </div>`
      document.body.prepend(host)
    },
    [HOST_ID, WIDTH],
  )
}

const litGroup = (page: Page) => page.locator(`#${HOST_ID} [data-demo="media-card"]`)
const reactGroup = (page: Page) => page.locator('[data-demo="media-card"]')

test.describe('MediaCard: Lit과 React가 같다', () => {
  test('접근성 트리와 모양이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    expect(await reactGroup(react).ariaSnapshot()).toBe(await litGroup(lit).ariaSnapshot())
    await react.locator('main').evaluate(main => (main.style.visibility = 'hidden'))
    await reactGroup(react).evaluate(element => (element.style.visibility = 'visible'))
    await expectSamePixels(
      { page: lit, locator: litGroup(lit) },
      { page: react, locator: reactGroup(react) },
      { padding: 0 },
    )
  })

  test('연도는 time 요소의 datetime으로 알린다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    const litTime = litGroup(lit).locator('fff-media-card').first().locator('time')
    const reactTime = reactGroup(react).locator('time').first()
    await expect(litTime).toHaveAttribute('datetime', '2019')
    await expect(reactTime).toHaveAttribute('datetime', '2019')
    // 연도가 없으면 datetime도 없다.
    const hasDatetime = (page: Page, index: number) =>
      reactGroup(page)
        .locator('time')
        .nth(index)
        .evaluate(element => element.hasAttribute('datetime'))
    expect(await hasDatetime(react, 1)).toBe(false)
    expect(
      await litGroup(lit)
        .locator('time')
        .nth(1)
        .evaluate(element => element.hasAttribute('datetime')),
    ).toBe(false)
  })
})
