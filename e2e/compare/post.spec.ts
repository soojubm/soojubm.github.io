import { expect, test, type Page } from '@playwright/test'

import { expectSamePixels, focusByKeyboard, openBoth } from './support'

// 도메인 컴포넌트는 Lit 문서 페이지가 없어, 이 요소들을 쓰는 pattern 페이지를 연 뒤 같은 구성을 직접 만들어 견준다.
const HOST_ID = 'litHost'

const PHOTO = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAIAAACQkWg2AAABlklEQVR4nA3LQQEAIQgAQSMQwQhEIIIRjEAEIhjBCETguU8jGMEId/Of1hrS6A1tWGM0ZsMb0ViN3chGNU7jNl6jNUGELqhgwhCm4EIIS9hCCiUc4QpP/tCRTu9oxzqjMzveic7q7E52qnM6t/P6HxRRuqKKKUOZiiuhLGUrqZRylKs8/YMhRjfUMGMY03AjjGVsI40yjnGNZ38YyKAPdGCDMZgDH8RgDfYgBzU4gzt44w8TmfSJTmwyJnPik5isyZ7kpCZncidv/sERpzvqmDOc6bgTznK2k045x7nO8z8EEvRAAwtGMAMPIljBDjKo4AQ3ePGHhSz6Qhe2GIu58EUs1mIvclGLs7iLt/6wkU3f6MY2YzM3vonN2uxNbmpzNnfz9h8SSXqiiSUjmYknkaxkJ5lUcpKbvPxDIUUvtLBiFLPwIopV7CKLKk5xi1d/OMihH/Rgh3GYBz/EYR32IQ91OId7eOcPF7n0i17sMi7z4pe4rMu+5KUu53Iv7/7hIY/+0Ic9xmM+/BGP9diPfNTjPO7jPT6GdLgQ6NhxmQAAAABJRU5ErkJggg==',
  'base64',
)

const posts = [
  { href: '#a', heading: '첫 번째 글', category: '제품', datetime: '2026-03-05' },
  { href: '#b', heading: '두 번째 글은 제목이 조금 더 길어서 두 줄이 됩니다', category: '디자인' },
  { heading: '링크 없는 글', category: '공지', datetime: '2026-01-01' },
]

const open = async (lit: Page, react: Page, width = 900) => {
  await Promise.all(
    [lit, react].map(page =>
      page.route('**/test-photo.png', route =>
        route.fulfill({ contentType: 'image/png', body: PHOTO }),
      ),
    ),
  )
  await openBoth(lit, react, { id: 'post', litId: 'post', reducedMotion: true, icons: 'box' })
  await lit.evaluate(
    ([id, hostWidth, items]) => {
      const host = document.createElement('main')
      host.id = id as string
      host.style.cssText = `position:absolute;top:0;left:0;width:${hostWidth}px;padding:32px;box-sizing:content-box;background:var(--background-base-color);z-index:9999;display:flex;flex-direction:column;gap:40px`
      const cards = (items as Record<string, string>[])
        .map(
          post =>
            `<fff-post-item thumbnail="/test-photo.png" heading-level="3" ${Object.entries(post)
              .map(([key, value]) => `${key}="${value}"`)
              .join(' ')}></fff-post-item>`,
        )
        .join('')
      host.innerHTML = `
        <div data-demo="paywall">
          <p style="margin:0;height:320px">본문의 마지막 단락입니다.</p>
          <fff-post-paywall><p style="margin:0">계속 읽으려면 구독하세요.</p></fff-post-paywall>
        </div>
        <div data-demo="list"><fff-post-list>${cards}</fff-post-list></div>
        <div data-demo="pager"><fff-post-pager></fff-post-pager></div>
        <div data-demo="pager-next"><fff-post-pager></fff-post-pager></div>`
      const [both, only] = host.querySelectorAll<
        HTMLElement & { previous?: unknown; next?: unknown }
      >('fff-post-pager')
      both.previous = { href: '#prev', title: '지난 글의 제목' }
      both.next = { href: '#next', title: '다음 글의 제목' }
      only.next = { href: '#next', title: '다음 글만 있을 때' }
      document.body.prepend(host)
    },
    [HOST_ID, width, posts] as const,
  )
  await react.locator('main').evaluate((main, hostWidth) => {
    main.style.width = `${hostWidth}px`
  }, width)
  await expect(lit.locator(`#${HOST_ID} fff-pager`).first().getByRole('link')).toHaveCount(2)
  await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
}

const litGroup = (page: Page, name: string) => page.locator(`#${HOST_ID} [data-demo="${name}"]`)
const reactGroup = (page: Page, name: string) => page.locator(`[data-demo="${name}"]`)

const expectSame = async (lit: Page, react: Page, name: string) => {
  expect(await reactGroup(react, name).ariaSnapshot()).toBe(
    await litGroup(lit, name).ariaSnapshot(),
  )
  // 숨기기와 보이기를 나눠 부르면 그 사이에 포커스가 풀릴 수 있어 한 번에 바꾼다.
  await reactGroup(react, name).evaluate(element => {
    element.closest('main')!.style.visibility = 'hidden'
    element.style.visibility = 'visible'
  })
  await expectSamePixels(
    { page: lit, locator: litGroup(lit, name) },
    { page: react, locator: reactGroup(react, name) },
    { padding: 16 },
  )
  await react.locator('main').evaluate(main => (main.style.visibility = ''))
}

test.describe('Post: Lit과 React가 같다', () => {
  for (const [name, title] of [
    ['list', '글 목록 카드'],
    ['pager', '이전·다음 글'],
    ['pager-next', '다음 글만 있는 이동'],
    ['paywall', '구독 안내 그라데이션'],
  ] as const) {
    test(`${title}의 접근성 트리와 화면이 같다`, async ({ page: lit, context }) => {
      const react = await context.newPage()
      await open(lit, react)

      await expectSame(lit, react, name)
    })
  }

  test('좁은 화면에서는 두 칸, 더 좁으면 이동이 세로로 쌓인다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await Promise.all([lit, react].map(page => page.setViewportSize({ width: 420, height: 900 })))
    await open(lit, react, 320)

    await expectSame(lit, react, 'list')
    await expectSame(lit, react, 'pager')
  })

  test('링크 카드에 hover·키보드 포커스하면 같은 모양이 된다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    const link = (page: Page) =>
      (page === lit ? litGroup(page, 'list') : reactGroup(page, 'list')).getByRole('link').first()
    await Promise.all([lit, react].map(page => link(page).hover()))
    await expectSame(lit, react, 'list')
    await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
    await focusByKeyboard(lit, link(lit))
    await focusByKeyboard(react, link(react))
    await expectSame(lit, react, 'list')
  })

  test('이전·다음 글에 hover하면 같은 모양이 된다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    const link = (page: Page) =>
      (page === lit ? litGroup(page, 'pager') : reactGroup(page, 'pager')).getByRole('link').first()
    await Promise.all([lit, react].map(page => link(page).hover()))
    await expectSame(lit, react, 'pager')
  })
})
