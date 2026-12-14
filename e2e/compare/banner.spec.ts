import { expect, test, type Page } from '@playwright/test'

import { expectSamePixels, openBoth } from './support'

// 도메인 컴포넌트는 Lit 문서 페이지가 없어, 이 요소들을 이미 쓰는 pricing 페이지를 연 뒤 같은 구성을 직접 만들어 견준다.
const HOST_ID = 'litHost'
const WIDTH = 896

const open = async (lit: Page, react: Page) => {
  await openBoth(lit, react, { id: 'banner', litId: 'pricing', reducedMotion: true, icons: 'box' })
  await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
  await lit.evaluate(
    ([id, width]) => {
      const host = document.createElement('main')
      host.id = id as string
      host.style.cssText = `position:absolute;top:0;left:0;width:${width}px;padding:32px;box-sizing:content-box;background:var(--background-base-color);z-index:9999;display:flex;flex-direction:column;gap:32px`
      const block = (level: string, extra = '') =>
        `<fff-text-block level="${level}" ${extra} heading="제목 ${level}" description="설명 문구입니다. 제목 아래에 한두 문장으로 이어집니다."></fff-text-block>`
      host.innerHTML = `
        <div data-demo="text-block" style="display:flex;flex-direction:column;gap:32px">
          ${['1', '2', '3', '4'].map(level => block(level)).join('')}
          <fff-text-block level="1" heading="긴 설명 1" description="긴 설명 문구입니다. 너비 제한이 있는 설명은 이 정도로 길어지면 줄이 바뀌어야 하고, 가운데 정렬이면 각 줄이 가운데에 놓입니다. 문장을 충분히 늘려 한 줄에 다 들어가지 않게 합니다."></fff-text-block>
          <fff-text-block level="2" heading="긴 설명 2" description="긴 설명 문구입니다. 너비 제한이 있는 설명은 이 정도로 길어지면 줄이 바뀌어야 하고, 가운데 정렬이면 각 줄이 가운데에 놓입니다. 문장을 충분히 늘려 한 줄에 다 들어가지 않게 합니다."></fff-text-block>
          <fff-text-block level="2" centered heading="긴 설명 가운데" description="긴 설명 문구입니다. 너비 제한이 있는 설명은 이 정도로 길어지면 줄이 바뀌어야 하고, 가운데 정렬이면 각 줄이 가운데에 놓입니다. 문장을 충분히 늘려 한 줄에 다 들어가지 않게 합니다."></fff-text-block>
          <fff-text-block level="2" centered heading="가운데 정렬\n두 줄 제목" description="가운데에 놓는 설명 문구입니다."></fff-text-block>
        </div>
        <div data-demo="banner" style="display:flex;flex-direction:column;gap:32px">
          <fff-banner heading="배너 제목" description="배너 설명입니다."><fff-button slot="action" variant="primary">시작하기</fff-button></fff-banner>
          <fff-banner variant="primary" heading="강조 배너" description="강조 배경입니다."><fff-button slot="action">더 알아보기</fff-button></fff-banner>
          <fff-banner variant="ghost" heading="면 없는 배너" description="면이 없습니다."></fff-banner>
        </div>
        <div data-demo="auth-layout">
          <fff-auth-layout heading="Sign in to your account" description="Lorem Ipsum is simply dummy text."><fff-button full-width>본문</fff-button></fff-auth-layout>
        </div>`
      document.body.prepend(host)
    },
    [HOST_ID, WIDTH],
  )
}

const litGroup = (page: Page, name: string) => page.locator(`#${HOST_ID} [data-demo="${name}"]`)
const reactGroup = (page: Page, name: string) => page.locator(`[data-demo="${name}"]`)

test.describe('TextBlock·Banner·AuthLayout: Lit과 React가 같다', () => {
  for (const name of ['text-block', 'banner', 'auth-layout']) {
    test(`${name}: 접근성 트리와 모양이 같다`, async ({ page: lit, context }) => {
      const react = await context.newPage()
      await open(lit, react)

      expect(await reactGroup(react, name).ariaSnapshot()).toBe(
        await litGroup(lit, name).ariaSnapshot(),
      )

      await react.locator('main').evaluate((main, width) => {
        main.style.visibility = 'hidden'
        main.style.width = `${width}px`
      }, WIDTH)
      await reactGroup(react, name).evaluate(element => (element.style.visibility = 'visible'))
      await expectSamePixels(
        { page: lit, locator: litGroup(lit, name) },
        { page: react, locator: reactGroup(react, name) },
        { padding: 0 },
      )
    })
  }
})
