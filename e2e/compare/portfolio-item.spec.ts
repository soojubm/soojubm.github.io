import { expect, test, type Page } from '@playwright/test'

import { expectSamePixels, focusByKeyboard, openBoth } from './support'

// 도메인 컴포넌트는 Lit 문서 페이지가 없어, 이 요소를 쓰는 pattern 페이지를 연 뒤 같은 구성을 직접 만들어 견준다.
const HOST_ID = 'litHost'

const PHOTO = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAIAAACQkWg2AAABlklEQVR4nA3LQQEAIQgAQSMQwQhEIIIRjEAEIhjBCETguU8jGMEId/Of1hrS6A1tWGM0ZsMb0ViN3chGNU7jNl6jNUGELqhgwhCm4EIIS9hCCiUc4QpP/tCRTu9oxzqjMzveic7q7E52qnM6t/P6HxRRuqKKKUOZiiuhLGUrqZRylKs8/YMhRjfUMGMY03AjjGVsI40yjnGNZ38YyKAPdGCDMZgDH8RgDfYgBzU4gzt44w8TmfSJTmwyJnPik5isyZ7kpCZncidv/sERpzvqmDOc6bgTznK2k045x7nO8z8EEvRAAwtGMAMPIljBDjKo4AQ3ePGHhSz6Qhe2GIu58EUs1mIvclGLs7iLt/6wkU3f6MY2YzM3vonN2uxNbmpzNnfz9h8SSXqiiSUjmYknkaxkJ5lUcpKbvPxDIUUvtLBiFLPwIopV7CKLKk5xi1d/OMihH/Rgh3GYBz/EYR32IQ91OId7eOcPF7n0i17sMi7z4pe4rMu+5KUu53Iv7/7hIY/+0Ic9xmM+/BGP9diPfNTjPO7jPT6GdLgQ6NhxmQAAAABJRU5ErkJggg==',
  'base64',
)

const full = {
  label: '디자인 시스템',
  description: '컴포넌트와 토큰을 정리한 작업',
  src: '/test-photo.png',
  alt: '작업 화면',
  badge: 'NEW',
  datetime: '2026-03-05',
}

const open = async (lit: Page, react: Page) => {
  await Promise.all(
    [lit, react].map(page =>
      page.route('**/test-photo.png', route =>
        route.fulfill({ contentType: 'image/png', body: PHOTO }),
      ),
    ),
  )
  await openBoth(lit, react, {
    id: 'portfolio-item',
    litId: 'pattern',
    reducedMotion: true,
    icons: 'box',
  })
  await lit.evaluate(
    ([id, attributes]) => {
      const host = document.createElement('main')
      host.id = id as string
      host.style.cssText =
        'position:absolute;top:0;left:0;width:360px;padding:32px;box-sizing:content-box;background:var(--background-base-color);z-index:9999;display:flex;flex-direction:column;gap:40px'
      const item = (extra: string, body = '') =>
        `<fff-portfolio-item ${extra}>${body}</fff-portfolio-item>`
      const attrs = Object.entries(attributes as Record<string, string>)
        .map(([key, value]) => `${key}="${value}"`)
        .join(' ')
      host.innerHTML = `
        <div data-demo="grid">${item(attrs)}</div>
        <div data-demo="list">${item(`${attrs} layout="list"`)}</div>
        <div data-demo="plain">${item(
          'label="이미지 없는 항목"',
          '<span>덧붙이는 내용</span>',
        )}</div>
        <div data-demo="button">${item(
          'label="열리는 항목" aria-controls="sheet" aria-haspopup="dialog"',
        )}</div>`
      host
        .querySelectorAll<HTMLElement & { keywords: string[] }>(
          '[data-demo="grid"] fff-portfolio-item, [data-demo="list"] fff-portfolio-item',
        )
        .forEach(element => {
          element.keywords = ['Lit', 'React']
        })
      const events: unknown[] = []
      Object.assign(window, { events })
      const wrapper = host.querySelector('[data-demo="button"]')!
      wrapper.addEventListener('click', () => events.push({ type: 'click' }))
      wrapper.addEventListener('keydown', event =>
        events.push({ type: 'keydown', detail: (event as KeyboardEvent).key }),
      )
      document.body.prepend(host)
    },
    [HOST_ID, full] as const,
  )
  await expect(lit.locator(`#${HOST_ID} [data-demo="grid"]`).getByRole('heading')).toBeVisible()
  await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
}

const litGroup = (page: Page, name: string) => page.locator(`#${HOST_ID} [data-demo="${name}"]`)
const reactGroup = (page: Page, name: string) => page.locator(`[data-demo="${name}"]`)
const events = (page: Page) =>
  page.evaluate(() => (window as unknown as { events: unknown[] }).events)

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

test.describe('PortfolioItem: Lit과 React가 같다', () => {
  for (const [name, title] of [
    ['grid', '격자 모양(배지·이미지·키워드)'],
    ['list', '목록 모양'],
    ['plain', '이미지 없는 항목과 덧붙인 내용'],
    ['button', '표면을 여는 항목'],
  ] as const) {
    test(`${title}의 접근성 트리와 화면이 같다`, async ({ page: lit, context }) => {
      const react = await context.newPage()
      await open(lit, react)

      await expectSame(lit, react, name)
    })
  }

  test('hover하면 표면이 같게 채워진다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    await Promise.all(
      [litGroup(lit, 'grid'), reactGroup(react, 'grid')].map(group =>
        group.getByRole('heading').hover(),
      ),
    )
    await expectSame(lit, react, 'grid')
  })

  test('여는 항목은 Enter·Space가 클릭이 되고 일반 항목은 아니다', async ({
    page: lit,
    context,
  }) => {
    const react = await context.newPage()
    await open(lit, react)

    const button = (page: Page) =>
      (page === lit ? litGroup(page, 'button') : reactGroup(page, 'button')).getByRole('button', {
        name: /열리는 항목/,
      })
    await focusByKeyboard(lit, button(lit))
    await focusByKeyboard(react, button(react))
    await expectSame(lit, react, 'button')

    await Promise.all(
      [lit, react].map(async page => {
        await page.keyboard.press('Enter')
        await page.keyboard.press(' ')
      }),
    )
    expect(await events(react)).toEqual(await events(lit))
    expect(
      (await events(react)).filter(entry => (entry as { type: string }).type === 'click'),
    ).toHaveLength(2)
    const tabIndex = (group: ReturnType<typeof litGroup>) =>
      group.locator('article').evaluate(element => (element as HTMLElement).tabIndex)
    expect(await tabIndex(reactGroup(react, 'button'))).toBe(0)
    expect(await tabIndex(reactGroup(react, 'grid'))).toBe(await tabIndex(litGroup(lit, 'grid')))
  })
})
