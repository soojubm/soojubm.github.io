import { expect, test, type Page } from '@playwright/test'

import { expectSamePixels, openBoth } from './support'

// 도메인 컴포넌트는 Lit 문서 페이지가 없어, 이 요소를 쓰는 pattern 페이지를 연 뒤 같은 구성을 직접 만들어 견준다.
const HOST_ID = 'litHost'

const open = async (lit: Page, react: Page) => {
  await openBoth(lit, react, {
    id: 'ui-placeholder',
    litId: 'separator',
    reducedMotion: true,
    icons: 'box',
  })
  await lit.evaluate(id => {
    const host = document.createElement('main')
    host.id = id
    host.style.cssText =
      'position:absolute;top:0;left:0;width:400px;padding:32px;box-sizing:content-box;background:var(--background-base-color);z-index:9999;display:flex;flex-direction:column;gap:40px'
    const box = (attributes: string, body = '') =>
      `<fff-ui-placeholder ${attributes}>${body}</fff-ui-placeholder>`
    host.innerHTML = `
      <div data-demo="variants">${box('')}${box('variant="avatar"')}${box(
      'variant="heading"',
    )}${box('variant="text"')}${box('variant="slot"', '<span>여기에 내용</span>')}</div>
      <div data-demo="spaces">${box('space="0"')}${box('space="4"')}${box('space="12"')}${box(
      'space="section"',
    )}</div>`
    document.body.prepend(host)
  }, HOST_ID)
  await expect.poll(() => lit.evaluate(() => !!customElements.get('fff-ui-placeholder'))).toBe(true)
}

const litGroup = (page: Page, name: string) => page.locator(`#${HOST_ID} [data-demo="${name}"]`)
const reactGroup = (page: Page, name: string) => page.locator(`[data-demo="${name}"]`)

const expectSame = async (lit: Page, react: Page, name: string) => {
  expect(await reactGroup(react, name).ariaSnapshot()).toBe(
    await litGroup(lit, name).ariaSnapshot(),
  )
  await react.locator('main').evaluate(main => (main.style.visibility = 'hidden'))
  await reactGroup(react, name).evaluate(element => (element.style.visibility = 'visible'))
  await expectSamePixels(
    { page: lit, locator: litGroup(lit, name) },
    { page: react, locator: reactGroup(react, name) },
    { padding: 8 },
  )
  await react.locator('main').evaluate(main => (main.style.visibility = ''))
}

test.describe('UiPlaceholder: Lit과 React가 같다', () => {
  for (const [name, title] of [
    ['variants', '모양(기본·아바타·제목·본문·자리)'],
    ['spaces', '간격 단계'],
  ] as const) {
    test(`${title}의 접근성 트리와 화면이 같다`, async ({ page: lit, context }) => {
      const react = await context.newPage()
      await open(lit, react)

      await expectSame(lit, react, name)
    })
  }
})
