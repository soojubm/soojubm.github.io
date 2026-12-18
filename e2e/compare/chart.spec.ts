import { expect, test, type Page } from '@playwright/test'

import { expectSamePixels, focusByKeyboard, openBoth } from './support'

// 도메인 컴포넌트는 Lit 문서 페이지가 없어, 이 요소들을 쓰는 pattern 페이지를 연 뒤 같은 구성을 직접 만들어 견준다.
const HOST_ID = 'litHost'
const WIDTH = 480

const groups = [
  { label: '버튼', value: '12개', tone: 'blue', share: 40 },
  { label: '입력', value: '9개', tone: 'green', share: 30 },
  { label: '탐색', value: '6개', tone: 'gold', share: 20 },
  { label: '기타', tone: 'gray', share: 10 },
]
const columns = [
  { label: '월', share: 30, value: '3' },
  { label: '화', share: 80, value: '8' },
  { label: '수', share: 55 },
  { label: '목', share: 100, value: '10' },
]

const open = async (lit: Page, react: Page) => {
  await openBoth(lit, react, { id: 'chart', litId: 'pattern', reducedMotion: true, icons: 'box' })
  await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
  await lit.evaluate(
    ([id, width, legend, cols]) => {
      const host = document.createElement('main')
      host.id = id as string
      host.style.cssText = `position:absolute;top:0;left:0;width:${width}px;padding:32px;box-sizing:content-box;background:var(--background-base-color);z-index:9999;display:flex;flex-direction:column;gap:40px`
      host.innerHTML = `
        <div data-demo="ring">
          <div style="display:flex;gap:24px">
            <fff-chart-progress-ring value="0"></fff-chart-progress-ring>
            <fff-chart-progress-ring value="42"></fff-chart-progress-ring>
            <fff-chart-progress-ring value="100"></fff-chart-progress-ring>
          </div>
        </div>
        <div data-demo="stacked">
          <div style="display:flex;flex-direction:column;gap:16px">
            <fff-chart-stacked-bar></fff-chart-stacked-bar>
            <fff-chart-legend></fff-chart-legend>
          </div>
        </div>
        <div data-demo="columns">
          <div style="display:flex;flex-direction:column;gap:24px">
            <fff-chart-column></fff-chart-column>
            <fff-chart-column style="--chart-column-width:48px;--chart-column-height:120px;--chart-column-color:var(--primary-color)"></fff-chart-column>
          </div>
        </div>
        <div data-demo="selectable"><fff-chart-column selectable></fff-chart-column></div>`
      const set = (selector: string, items: unknown) => {
        host.querySelectorAll<HTMLElement & { items: unknown }>(selector).forEach(element => {
          element.items = items
        })
      }
      set('fff-chart-stacked-bar', legend)
      set('fff-chart-legend', legend)
      set('fff-chart-column', cols)
      const events: unknown[] = []
      Object.assign(window, { events })
      host
        .querySelector('[data-demo="selectable"] fff-chart-column')!
        .addEventListener('change', event =>
          events.push({ type: 'change', detail: (event as CustomEvent).detail }),
        )
      document.body.prepend(host)
    },
    [HOST_ID, WIDTH, groups, columns] as const,
  )
  await expect(
    lit.locator(`#${HOST_ID} fff-chart-legend`).getByRole('listitem').first(),
  ).toBeVisible()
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
    { padding: 8 },
  )
  await react.locator('main').evaluate(main => (main.style.visibility = ''))
}

test.describe('Chart: Lit과 React가 같다', () => {
  for (const [name, title] of [
    ['ring', '진행 링(0·42·100)'],
    ['stacked', '누적 막대와 범례'],
    ['columns', '막대 열(기본·너비·높이·색 조정)'],
    ['selectable', '선택할 수 있는 막대 열'],
  ] as const) {
    test(`${title}의 접근성 트리와 화면이 같다`, async ({ page: lit, context }) => {
      const react = await context.newPage()
      await open(lit, react)

      await expectSame(lit, react, name)
    })
  }

  test('열을 누르면 선택하고 눌린 상태·색이 바뀌며, 다시 누르면 해제한다', async ({
    page: lit,
    context,
  }) => {
    const react = await context.newPage()
    await open(lit, react)

    const column = (page: Page, label: string) =>
      (page === lit ? litGroup(page, 'selectable') : reactGroup(page, 'selectable')).getByRole(
        'button',
        { name: new RegExp(label) },
      )
    await Promise.all([lit, react].map(page => column(page, '화').click()))
    await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
    await expect(column(lit, '화')).toHaveAttribute('aria-pressed', 'true')
    await expect(column(react, '화')).toHaveAttribute('aria-pressed', 'true')
    await expectSame(lit, react, 'selectable')

    await Promise.all([lit, react].map(page => column(page, '목').click()))
    await Promise.all([lit, react].map(page => column(page, '목').click()))
    expect(await events(react)).toEqual(await events(lit))
    expect(await events(react)).toEqual([
      { type: 'change', detail: { value: '화' } },
      { type: 'change', detail: { value: '목' } },
      { type: 'change', detail: { value: '' } },
    ])
  })

  test('열 hover 색이 같다(라이트 테마에서는 기본 배경과 같은 값)', async ({
    page: lit,
    context,
  }) => {
    const react = await context.newPage()
    await open(lit, react)

    const color = (page: Page, side: 'lit' | 'react') =>
      page.evaluate(
        ([root, kind]) => {
          const scope =
            kind === 'lit'
              ? (document.querySelector(`${root} [data-demo="selectable"] fff-chart-column`)!
                  .shadowRoot as ShadowRoot)
              : document.querySelector('[data-demo="selectable"]')!
          const buttons = [...scope.querySelectorAll('button')]
          const track = buttons[2].querySelector('div') as HTMLElement
          return getComputedStyle(track).backgroundColor
        },
        [`#${HOST_ID}`, side] as const,
      )
    const base = await color(react, 'react')
    expect(base).toBe(await color(lit, 'lit'))
    await litGroup(lit, 'selectable').getByRole('button', { name: /수/ }).hover()
    await reactGroup(react, 'selectable').getByRole('button', { name: /수/ }).hover()
    const hovered = await color(react, 'react')
    expect(hovered).toBe(await color(lit, 'lit'))
  })

  test('열에 키보드로 포커스하면 같은 포커스 링이 생긴다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    const outline = (button: ReturnType<typeof litGroup>) =>
      button.evaluate(element => {
        const style = getComputedStyle(element)
        return `${style.outlineStyle} ${style.outlineWidth} ${style.outlineColor} ${style.outlineOffset}`
      })
    const litButton = litGroup(lit, 'selectable').getByRole('button').first()
    const reactButton = reactGroup(react, 'selectable').getByRole('button').first()
    await focusByKeyboard(lit, litButton)
    await focusByKeyboard(react, reactButton)
    expect(await outline(reactButton)).toBe(await outline(litButton))
    expect(await outline(litButton)).not.toContain('none')
  })
})
