import { expect, test, type Page } from '@playwright/test'

import { expectSamePixels, openBoth } from './support'

// 도메인 컴포넌트는 Lit 문서 페이지가 없어, 이 요소를 쓰는 pricing 페이지를 연 뒤 같은 구성을 직접 만들어 견준다.
const HOST_ID = 'litHost'
const WIDTH = 360
const PHOTO = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAIAAACQkWg2AAABlklEQVR4nA3LQQEAIQgAQSMQwQhEIIIRjEAEIhjBCETguU8jGMEId/Of1hrS6A1tWGM0ZsMb0ViN3chGNU7jNl6jNUGELqhgwhCm4EIIS9hCCiUc4QpP/tCRTu9oxzqjMzveic7q7E52qnM6t/P6HxRRuqKKKUOZiiuhLGUrqZRylKs8/YMhRjfUMGMY03AjjGVsI40yjnGNZ38YyKAPdGCDMZgDH8RgDfYgBzU4gzt44w8TmfSJTmwyJnPik5isyZ7kpCZncidv/sERpzvqmDOc6bgTznK2k045x7nO8z8EEvRAAwtGMAMPIljBDjKo4AQ3ePGHhSz6Qhe2GIu58EUs1mIvclGLs7iLt/6wkU3f6MY2YzM3vonN2uxNbmpzNnfz9h8SSXqiiSUjmYknkaxkJ5lUcpKbvPxDIUUvtLBiFLPwIopV7CKLKk5xi1d/OMihH/Rgh3GYBz/EYR32IQ91OId7eOcPF7n0i17sMi7z4pe4rMu+5KUu53Iv7/7hIY/+0Ic9xmM+/BGP9diPfNTjPO7jPT6GdLgQ6NhxmQAAAABJRU5ErkJggg==',
  'base64',
)

const open = async (lit: Page, react: Page) => {
  await Promise.all(
    [lit, react].map(page =>
      page.route('**/test-photo.png', route =>
        route.fulfill({ contentType: 'image/png', body: PHOTO }),
      ),
    ),
  )
  await openBoth(lit, react, {
    id: 'stream-card',
    litId: 'pattern',
    reducedMotion: true,
    icons: 'box',
  })
  await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
  await lit.evaluate(
    ([id, width]) => {
      const host = document.createElement('main')
      host.id = id as string
      host.style.cssText = `position:absolute;top:0;left:0;width:${width}px;padding:32px;box-sizing:content-box;background:var(--background-base-color);z-index:9999;display:flex;flex-direction:column;gap:48px`
      host.innerHTML = `
        <div data-demo="full">
          <fff-stream-card thumbnail="/test-photo.png" channel="듀단." heading="메이플 쇼케이스 다시보기 ㄷㄷ"></fff-stream-card>
        </div>
        <div data-demo="plain">
          <fff-stream-card thumbnail="/test-photo.png" channel="kim seo yeon" heading-level="2" heading="이미지 없는 채널과 아주 길어서 줄바꿈이 일어나야 하는 제목입니다 정말로 길어요"></fff-stream-card>
        </div>`
      const full = host.querySelector('[data-demo="full"] fff-stream-card') as HTMLElement & {
        avatar: unknown
        keywords: string[]
      }
      full.avatar = { src: '/test-photo.png' }
      full.keywords = ['한국어', '메이플스토리', 'CC', '듀단']
      document.body.prepend(host)
    },
    [HOST_ID, WIDTH],
  )
}

const litGroup = (page: Page, name: string) => page.locator(`#${HOST_ID} [data-demo="${name}"]`)
const reactGroup = (page: Page, name: string) => page.locator(`[data-demo="${name}"]`)

// Lit 아바타는 사진이 있어도 보이지 않는 이니셜이 접근성 트리에 남는다. React는 그리지 않으므로 그 한 줄만 맞춘다.
const litSnapshot = async (page: Page, name: string, initials: string) => {
  await expect(litGroup(page, name).getByRole('heading')).toBeVisible()
  const snapshot = await litGroup(page, name).ariaSnapshot()
  return snapshot.replace(`- text: ${initials} `, '- text: ')
}

const expectSame = async (lit: Page, react: Page, name: string, initials = '') => {
  expect(await reactGroup(react, name).ariaSnapshot()).toBe(await litSnapshot(lit, name, initials))
  await react.locator('main').evaluate(main => (main.style.visibility = 'hidden'))
  await reactGroup(react, name).evaluate(element => (element.style.visibility = 'visible'))
  await expectSamePixels(
    { page: lit, locator: litGroup(lit, name) },
    { page: react, locator: reactGroup(react, name) },
    { padding: 32 },
  )
  await react.locator('main').evaluate(main => (main.style.visibility = ''))
}

test.describe('StreamCard: Lit과 React가 같다', () => {
  test('키워드와 아바타 사진이 있는 카드가 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    await expectSame(lit, react, 'full', '듀')
  })

  test('아바타 사진과 키워드가 없고 제목이 길고 단계가 다른 카드가 같다', async ({
    page: lit,
    context,
  }) => {
    const react = await context.newPage()
    await open(lit, react)

    await expectSame(lit, react, 'plain')
  })

  test('hover하면 카드 뒤로 번지는 배경을 같은 색·범위로 채운다', async ({
    page: lit,
    context,
  }) => {
    const react = await context.newPage()
    await open(lit, react)

    const read = (page: Page, selector: string) =>
      page.locator(selector).evaluate(element => {
        const layer = getComputedStyle(element, '::before')
        return {
          background: layer.backgroundColor,
          inset: [layer.top, layer.left, layer.right, layer.bottom],
          radius: layer.borderRadius,
        }
      })
    const litCard = `#${HOST_ID} [data-demo="full"] fff-stream-card`
    const reactCard = '[data-demo="full"] > div'
    const before = await read(react, reactCard)
    expect(before).toEqual(await read(lit, litCard))

    await lit.locator(litCard).hover()
    await react.locator(reactCard).hover()
    const hovered = await read(react, reactCard)
    expect(hovered).toEqual(await read(lit, litCard))
    expect(hovered.background).not.toBe(before.background)
  })
})
