import { expect, test, type Page } from '@playwright/test'

import { expectSamePixels, openBoth } from './support'

// 문서 예제의 행은 도메인 컴포넌트를 쓰므로, 같은 열 정의와 같은 구성의 행을 Lit 쪽에도 직접 넣어 견준다.
const COLUMNS = [
  { label: '', width: 'var(--table-checkbox-column-width)' },
  { label: 'Name', width: '80px', sortable: true },
  { label: 'Title', width: '280px' },
  { label: 'Link', width: '130px' },
  { label: 'Status', width: '80px' },
  { label: 'Progress', width: '100px' },
  { label: 'Age', width: '80px', textAlign: 'right' },
  { label: '', width: '140px', textAlign: 'right' },
]

const open = async (lit: Page, react: Page) => {
  await openBoth(lit, react, { id: 'table', reducedMotion: true, icons: 'box' })
  await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
  await lit.evaluate(columns => {
    const row = (name: string, age: string) => `
      <tr>
        <td><fff-checkbox></fff-checkbox></td>
        <th scope="row"><div style="display:flex;align-items:center;gap:8px"><fff-avatar variant="secondary" size="32"></fff-avatar>${name}</div></th>
        <td><div style="display:flex;align-items:center;gap:8px"><fff-tag>Male</fff-tag><fff-text>타이틀</fff-text></div></td>
        <td><fff-link external href="#">External link</fff-link></td>
        <td><fff-tag tone="blue">상품</fff-tag></td>
        <td>진행 중</td>
        <td class="cell-align-right">${age}</td>
        <td><div style="display:flex;align-items:center;gap:8px;justify-content:flex-end"><fff-button>액션</fff-button></div></td>
      </tr>`
    const template = document.createElement('template')
    template.innerHTML = row('Gabriel', '13') + row('Noah', '27')

    const host = document.createElement('div')
    host.id = 'probe-table'
    host.style.cssText =
      'position:absolute;top:0;left:0;width:960px;padding:32px;background:var(--background-base-color);z-index:9999;box-sizing:content-box'
    const table = document.createElement('fff-table') as HTMLElement & Record<string, unknown>
    table.caption = '히라가나 오십음도'
    table.height = '320px'
    table.columns = columns
    table.rows = template.content
    host.append(table)
    document.body.prepend(host)
  }, COLUMNS)
  await lit.locator('#probe-table fff-table').waitFor()
}

const litTable = (page: Page) => page.locator('#probe-table fff-table')
const reactTable = (page: Page) => page.locator('main > div')

test.describe('Table: Lit과 React가 같다', () => {
  test('접근성 트리와 모양이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    expect(await reactTable(react).ariaSnapshot()).toBe(await litTable(lit).ariaSnapshot())
    // 옮겨 놓은 React 요소가 같은 자리의 다른 요소와 겹쳐 찍히지 않도록 견줄 요소만 보이게 한다.
    await react.locator('main').evaluate(main => (main.style.visibility = 'hidden'))
    await reactTable(react).evaluate(element => (element.style.visibility = 'visible'))
    await expectSamePixels(
      { page: lit, locator: litTable(lit) },
      { page: react, locator: reactTable(react) },
      { padding: 0 },
    )
  })

  test('열 폭과 행 안쪽 여백이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    const measure = (table: ReturnType<typeof litTable>) =>
      table.evaluate(element => {
        const root = element.shadowRoot ?? element
        const widths = Array.from(root.querySelectorAll('th[scope="col"]')).map(
          th => th.getBoundingClientRect().width,
        )
        const cell = root.querySelector('tbody tr td')!
        const style = getComputedStyle(cell)
        return {
          widths,
          padding: style.padding,
          tableWidth: root.querySelector('table')!.getBoundingClientRect().width,
        }
      })
    expect(await measure(reactTable(react))).toEqual(await measure(litTable(lit)))
  })
  test('정렬 가능한 열의 aria-sort와 아이콘이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    const litHeader = litTable(lit).locator('th[aria-sort]')
    const reactHeader = reactTable(react).locator('th[aria-sort]')
    await expect(litHeader).toHaveCount(1)
    await expect(reactHeader).toHaveCount(1)
    await expect(reactHeader).toHaveAttribute('aria-sort', 'none')

    // icons: 'box'는 아이콘을 빈 상자로 그리므로 이름은 Lit의 name 속성과 React의 mask URL로 견준다.
    const litIcon = await litHeader.locator('fff-icon').getAttribute('name')
    const reactMask = await reactHeader.locator('i').evaluate(element => element.style.mask)
    expect(reactMask).toContain(`/${litIcon}.svg`)
  })
})
