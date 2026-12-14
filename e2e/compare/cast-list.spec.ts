import { expect, test, type Page } from '@playwright/test'

import { expectSamePixels, focusByKeyboard, openBoth } from './support'

// 도메인 컴포넌트는 Lit 문서 페이지가 없어, 이 요소들을 이미 쓰는 pricing 페이지를 연 뒤 같은 구성을 직접 만들어 견준다.
const HOST_ID = 'litHost'
const WIDTH = 480

const casts = [
  { name: '김서연', credit: '감독', href: '#director', imageSrc: '/test-photo.png' },
  { name: '박도윤', credit: '주연 · 이준', href: '#lead', imageSrc: '/test-photo.png' },
  { name: '이하린', credit: '조연 · 수아', href: '#support' },
]

const PHOTO = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAIAAACQkWg2AAABlklEQVR4nA3LQQEAIQgAQSMQwQhEIIIRjEAEIhjBCETguU8jGMEId/Of1hrS6A1tWGM0ZsMb0ViN3chGNU7jNl6jNUGELqhgwhCm4EIIS9hCCiUc4QpP/tCRTu9oxzqjMzveic7q7E52qnM6t/P6HxRRuqKKKUOZiiuhLGUrqZRylKs8/YMhRjfUMGMY03AjjGVsI40yjnGNZ38YyKAPdGCDMZgDH8RgDfYgBzU4gzt44w8TmfSJTmwyJnPik5isyZ7kpCZncidv/sERpzvqmDOc6bgTznK2k045x7nO8z8EEvRAAwtGMAMPIljBDjKo4AQ3ePGHhSz6Qhe2GIu58EUs1mIvclGLs7iLt/6wkU3f6MY2YzM3vonN2uxNbmpzNnfz9h8SSXqiiSUjmYknkaxkJ5lUcpKbvPxDIUUvtLBiFLPwIopV7CKLKk5xi1d/OMihH/Rgh3GYBz/EYR32IQ91OId7eOcPF7n0i17sMi7z4pe4rMu+5KUu53Iv7/7hIY/+0Ic9xmM+/BGP9diPfNTjPO7jPT6GdLgQ6NhxmQAAAABJRU5ErkJggg==',
  'base64',
)

const open = async (lit: Page, react: Page) => {
  // 두 페이지가 같은 사진을 받도록 같은 주소로 내려 준다.
  await Promise.all(
    [lit, react].map(page =>
      page.route('**/test-photo.png', route =>
        route.fulfill({ contentType: 'image/png', body: PHOTO }),
      ),
    ),
  )
  await openBoth(lit, react, {
    id: 'cast-list',
    litId: 'pricing',
    reducedMotion: true,
    icons: 'box',
  })
  await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
  await lit.evaluate(
    ([id, width, members]) => {
      const host = document.createElement('main')
      host.id = id as string
      host.style.cssText = `position:absolute;top:0;left:0;width:${width}px;padding:32px;box-sizing:content-box;background:var(--background-base-color);z-index:9999`
      host.innerHTML = '<div data-demo="cast-list"><fff-cast-list></fff-cast-list></div>'
      host.querySelector<HTMLElement & { casts: unknown }>('fff-cast-list')!.casts = members
      document.body.prepend(host)
    },
    [HOST_ID, WIDTH, casts] as const,
  )
}

const litGroup = (page: Page) => page.locator(`#${HOST_ID} [data-demo="cast-list"]`)
const reactGroup = (page: Page) => page.locator('[data-demo="cast-list"]')

test.describe('CastList: Lit과 React가 같다', () => {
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

  test('링크에 포인터를 올리면 행 전체가 hover 색으로 바뀐다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    const background = (link: ReturnType<typeof litGroup>) =>
      link.evaluate(element => getComputedStyle(element, '::before').backgroundColor)
    const litLink = litGroup(lit).locator('a').first()
    const reactLink = reactGroup(react).locator('a').first()
    const rest = await background(litLink)
    await litLink.hover()
    await reactLink.hover()
    const hovered = await background(litLink)
    expect(hovered).not.toBe(rest)
    expect(await background(reactLink)).toBe(hovered)
  })

  test('키보드 포커스 링이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    const litLink = litGroup(lit).locator('a').first()
    const reactLink = reactGroup(react).locator('a').first()
    await focusByKeyboard(lit, litLink)
    await focusByKeyboard(react, reactLink)
    const ring = (link: typeof litLink) =>
      link.evaluate(element => {
        const style = getComputedStyle(element)
        return [
          style.outlineStyle,
          style.outlineWidth,
          style.outlineColor,
          style.outlineOffset,
        ].join(' ')
      })
    const litRing = await ring(litLink)
    expect(litRing).not.toContain('none')
    expect(await ring(reactLink)).toBe(litRing)
  })
})
