import { expect, test, type Page } from '@playwright/test'

import { expectSamePixels, openBoth } from './support'

const open = async (lit: Page, react: Page) => {
  await openBoth(lit, react, { id: 'content-section', reducedMotion: true, icons: 'box' })
  await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
  // 폭은 예제 영역이 정하므로 React 쪽을 Lit과 같은 폭에 맞춘다.
  const width = (await litSection(lit).boundingBox())!.width
  await react.locator('main').evaluate((main, px) => (main.style.width = `${px}px`), width)
}

// 예제의 첫 구획과, ContentSectionList 예제의 목록.
const litSection = (page: Page) => page.locator('fff-component-example fff-content-section').first()
const litList = (page: Page) =>
  page
    .locator('fff-component-section[heading="ContentSectionList"] fff-content-section-list')
    .first()
const reactSection = (page: Page) => page.locator('[data-demo="section"] > section')
const reactList = (page: Page) => page.locator('[data-demo="list"] > div')

const compare = async (
  lit: Page,
  react: Page,
  litTarget: ReturnType<typeof litSection>,
  reactTarget: ReturnType<typeof reactSection>,
) => {
  // 옮겨 놓은 React 요소가 같은 자리의 다른 요소와 겹쳐 찍히지 않도록 견줄 요소만 보이게 한다.
  await litTarget.evaluate(element => element.scrollIntoView({ block: 'center' }))
  await react.locator('main').evaluate(main => (main.style.visibility = 'hidden'))
  await reactTarget.evaluate(element => (element.style.visibility = 'visible'))
  await expectSamePixels(
    { page: lit, locator: litTarget },
    { page: react, locator: reactTarget },
    { padding: 4 },
  )
}

test.describe('ContentSection: Lit과 React가 같다', () => {
  test('제목·설명·목록·동작·본문의 접근성 트리와 모양이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    expect(await reactSection(react).ariaSnapshot()).toBe(await litSection(lit).ariaSnapshot())
    await compare(lit, react, litSection(lit), reactSection(react))
  })

  test('ContentSectionList: 구획 간격과 하위 구획 간격이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    expect(await reactList(react).ariaSnapshot()).toBe(await litList(lit).ariaSnapshot())
    await compare(lit, react, litList(lit), reactList(react))
  })
})
