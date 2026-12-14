import { expect, test, type Locator, type Page } from '@playwright/test'

import { expectSamePixels, openBoth } from './support'

// 도메인 컴포넌트는 Lit 문서 페이지가 없어, 이 요소들을 이미 쓰는 pricing 페이지를 연 뒤 같은 구성을 직접 만들어 견준다.
const HOST_ID = 'litHost'
const WIDTH = 560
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
  await openBoth(lit, react, { id: 'comment', litId: 'pricing', reducedMotion: true, icons: 'box' })
  await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
  await lit.evaluate(
    ([id, width]) => {
      const host = document.createElement('main')
      host.id = id as string
      host.style.cssText = `position:absolute;top:0;left:0;width:${width}px;padding:32px;box-sizing:content-box;background:var(--background-base-color);z-index:calc(var(--material-zindex-popover) - 1);display:flex;flex-direction:column;gap:32px`
      host.innerHTML = `
        <div data-demo="list">
          <fff-comment-list>
            <fff-comment-item id="first" author="김서연" datetime="2026-01-14 18:20" reply-label="답글" editable>
              <fff-paragraph>이 글 덕분에 많은 도움을 받았습니다. 정리해 주셔서 감사합니다.</fff-paragraph>
              <fff-comment-item slot="replies" author="박도윤" datetime="2026-01-14 19:02">
                <fff-paragraph>저도 같은 생각이에요.</fff-paragraph>
              </fff-comment-item>
            </fff-comment-item>
            <fff-comment-item author="이하린" datetime="2026-01-15 08:41">
              <fff-paragraph>좋은 글 잘 읽었습니다.</fff-paragraph>
            </fff-comment-item>
          </fff-comment-list>
        </div>
        <div data-demo="input">
          <fff-comment-input placeholder="댓글을 입력하세요"></fff-comment-input>
        </div>`
      host.querySelectorAll<HTMLElement & { avatar: unknown }>('fff-comment-item').forEach(item => {
        item.avatar = { src: '/test-photo.png' }
      })
      const events: unknown[] = []
      Object.assign(window, { events })
      const first = host.querySelector('#first')!
      for (const type of ['reply', 'edit', 'delete']) {
        first.addEventListener(type, event => {
          if (event.target === first) events.push({ type })
        })
      }
      host
        .querySelector('fff-comment-input')!
        .addEventListener('submit', event =>
          events.push({ type: 'submit', detail: (event as CustomEvent).detail }),
        )
      document.body.prepend(host)
    },
    [HOST_ID, WIDTH],
  )
}

const litGroup = (page: Page, name: string) => page.locator(`#${HOST_ID} [data-demo="${name}"]`)
const reactGroup = (page: Page, name: string) => page.locator(`[data-demo="${name}"]`)
const events = (page: Page) =>
  page.evaluate(() => (window as unknown as { events: unknown[] }).events)

const expectSame = async (lit: Page, react: Page, name: string) => {
  expect(await reactGroup(react, name).ariaSnapshot()).toBe(
    await litGroup(lit, name).ariaSnapshot(),
  )
  await react.locator('main').evaluate(main => (main.style.visibility = 'hidden'))
  await reactGroup(react, name).evaluate(element => (element.style.visibility = 'visible'))
  await expectSamePixels(
    { page: lit, locator: litGroup(lit, name) },
    { page: react, locator: reactGroup(react, name) },
    { padding: 0 },
  )
  await react.locator('main').evaluate(main => (main.style.visibility = ''))
}

const box = async (locator: Locator) => (await locator.boundingBox())!

test.describe('Comment: Lit과 React가 같다', () => {
  test('목록의 접근성 트리와 모양이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    await expectSame(lit, react, 'list')
  })

  test('입력의 접근성 트리와 모양이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    await expectSame(lit, react, 'input')
  })

  test('Enter로 게시하고 Shift+Enter는 줄바꿈이며 버튼으로도 게시한다', async ({
    page: lit,
    context,
  }) => {
    const react = await context.newPage()
    await open(lit, react)

    await Promise.all(
      [
        [lit, litGroup(lit, 'input')],
        [react, reactGroup(react, 'input')],
      ].map(async ([page, group]) => {
        const textarea = (group as Locator).getByRole('textbox')
        await textarea.fill('첫 줄')
        await (page as Page).keyboard.press('Shift+Enter')
        await (page as Page).keyboard.type('둘째 줄')
        await (page as Page).keyboard.press('Enter')
        await (group as Locator).getByRole('button', { name: '댓글 게시' }).click()
      }),
    )
    const expected = [
      { type: 'submit', detail: { value: '첫 줄\n둘째 줄' } },
      { type: 'submit', detail: { value: '첫 줄\n둘째 줄' } },
    ]
    expect(await events(lit)).toEqual(expected)
    expect(await events(react)).toEqual(expected)
  })

  test('답글 버튼이 reply로 알린다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    await litGroup(lit, 'list').getByRole('button', { name: '답글' }).click()
    await reactGroup(react, 'list').getByRole('button', { name: '답글' }).click()
    expect(await events(lit)).toEqual([{ type: 'reply' }])
    expect(await events(react)).toEqual([{ type: 'reply' }])
  })

  test('댓글 메뉴는 수정·삭제를 열고, 누르면 닫히고 edit·delete로 알린다', async ({
    page: lit,
    context,
  }) => {
    const react = await context.newPage()
    await open(lit, react)

    const trigger = (page: Page, group: Locator) => group.getByRole('button', { name: '댓글 메뉴' })
    const litTrigger = trigger(lit, litGroup(lit, 'list'))
    const reactTrigger = trigger(react, reactGroup(react, 'list'))
    await expect(litTrigger).toHaveAttribute('aria-expanded', 'false')
    await expect(reactTrigger).toHaveAttribute('aria-expanded', 'false')

    await litTrigger.click()
    await reactTrigger.click()
    await expect(litTrigger).toHaveAttribute('aria-expanded', 'true')
    await expect(reactTrigger).toHaveAttribute('aria-expanded', 'true')
    await expect(lit.getByRole('menu', { name: '댓글 메뉴' })).toBeVisible()
    await expect(react.getByRole('menu', { name: '댓글 메뉴' })).toBeVisible()
    expect(await react.getByRole('menu', { name: '댓글 메뉴' }).ariaSnapshot()).toBe(
      await lit.getByRole('menu', { name: '댓글 메뉴' }).ariaSnapshot(),
    )

    // 메뉴 표면은 트리거에 대해 같은 상대 자리·크기에 열린다.
    const relative = async (page: Page, trig: Locator) => {
      const menu = await box(page.getByRole('menu', { name: '댓글 메뉴' }))
      const base = await box(trig)
      return {
        x: Math.round(menu.x - base.x),
        y: Math.round(menu.y - base.y),
        width: Math.round(menu.width),
        height: Math.round(menu.height),
      }
    }
    expect(await relative(react, reactTrigger)).toEqual(await relative(lit, litTrigger))

    await lit.getByRole('menuitem', { name: '수정' }).click()
    await react.getByRole('menuitem', { name: '수정' }).click()
    await expect(lit.getByRole('menu', { name: '댓글 메뉴' })).toBeHidden()
    await expect(react.getByRole('menu', { name: '댓글 메뉴' })).toBeHidden()

    await litTrigger.click()
    await reactTrigger.click()
    await lit.getByRole('menuitem', { name: '삭제' }).click()
    await react.getByRole('menuitem', { name: '삭제' }).click()

    const expected = [{ type: 'edit' }, { type: 'delete' }]
    expect(await events(lit)).toEqual(expected)
    expect(await events(react)).toEqual(expected)
  })

  test('답글 버튼은 내용 너비만큼만 차지한다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    const width = (group: Locator) =>
      group
        .getByRole('button', { name: '답글' })
        .evaluate(button => button.getBoundingClientRect().width)
    expect(await width(reactGroup(react, 'list'))).toBeCloseTo(
      await width(litGroup(lit, 'list')),
      0,
    )
  })

  test('메뉴의 삭제는 위험 색을 쓰고 트리거는 같은 아이콘이다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    await litGroup(lit, 'list').getByRole('button', { name: '댓글 메뉴' }).click()
    await reactGroup(react, 'list').getByRole('button', { name: '댓글 메뉴' }).click()
    const color = (page: Page) =>
      page.getByRole('menuitem', { name: '삭제' }).evaluate(item => {
        const target = item.querySelector('span, *') ?? item
        return getComputedStyle(target).color
      })
    const edit = (page: Page) =>
      page.getByRole('menuitem', { name: '수정' }).evaluate(item => getComputedStyle(item).color)
    expect(await color(react)).toBe(await color(lit))
    expect(await edit(react)).toBe(await edit(lit))
    expect(await color(lit)).not.toBe(await edit(lit))

    const litIcon = await lit
      .locator(
        'fff-comment-item[editable] fff-more-menu fff-more-button fff-icon, fff-comment-item[editable] fff-more-menu fff-more-button',
      )
      .first()
      .evaluate(element => element.shadowRoot?.innerHTML.match(/dots-[a-z]+/)?.[0] ?? '')
    const reactIcon = await reactGroup(react, 'list')
      .getByRole('button', { name: '댓글 메뉴' })
      .locator('i')
      .evaluate(icon => (icon as HTMLElement).style.mask + (icon as HTMLElement).style.webkitMask)
    expect(reactIcon).toContain(litIcon || 'dots-y')
  })
})
