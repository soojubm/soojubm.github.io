import { expect, test, type Page } from '@playwright/test'

import { expectSamePixels, openBoth } from './support'

// 도메인 컴포넌트는 Lit 문서 페이지가 없어, 이 요소들을 쓰는 pattern 페이지를 연 뒤 같은 구성을 직접 만들어 견준다.
const HOST_ID = 'litHost'
const WIDTH = 480

const results = [
  {
    href: '#button',
    label: 'Button',
    description: [
      { text: '양식 제출이나 저장처럼 ' },
      { text: '버튼', match: true },
      {
        text: '은 사용자 여정의 핵심 과업을 실행하는 컨트롤입니다. 레이블로 수행할 행동을 드러내고 누르는 즉시 작업을 실행하므로 사용자는 망설임 없이 다음 단계로 나아갑니다.',
      },
    ],
  },
  {
    href: '#icon-button',
    label: 'Icon Button',
    description: '아이콘 하나로 행동을 나타내는 버튼입니다.',
  },
  { href: '#plain', label: '설명 없는 결과' },
]

const open = async (lit: Page, react: Page) => {
  await openBoth(lit, react, { id: 'search', litId: 'pattern', reducedMotion: true, icons: 'box' })
  await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
  await lit.evaluate(
    ([id, width, items]) => {
      const host = document.createElement('main')
      host.id = id as string
      host.style.cssText = `position:absolute;top:0;left:0;width:${width}px;padding:32px;box-sizing:content-box;background:var(--background-base-color);z-index:9999;display:flex;flex-direction:column;gap:40px`
      host.innerHTML = `
        <div data-demo="link"><fff-search-link href="#search">컴포넌트, 패턴을 검색하세요</fff-search-link></div>
        <div data-demo="results"><fff-search-result-list heading="검색 결과"></fff-search-result-list></div>
        <div data-demo="empty">
          <fff-search-result-empty query="키워드">
            <fff-search-suggestion-group aria-label="추천 검색어">
              <fff-search-suggestion>버튼</fff-search-suggestion>
              <fff-search-suggestion value="button-group">버튼 그룹</fff-search-suggestion>
              <fff-search-suggestion>아이콘 버튼</fff-search-suggestion>
            </fff-search-suggestion-group>
          </fff-search-result-empty>
        </div>
        <div data-demo="recent"><fff-recent-search-list heading="최근 검색어"></fff-recent-search-list></div>`
      ;(
        host.querySelector('fff-search-result-list') as HTMLElement & { results: unknown }
      ).results = items
      const recent = host.querySelector('fff-recent-search-list') as HTMLElement & {
        keywords: string[]
      }
      recent.keywords = ['버튼', '탭', '다이얼로그']
      const events: unknown[] = []
      Object.assign(window, { events })
      for (const type of ['recent-search-select', 'recent-search-remove']) {
        recent.addEventListener(type, event =>
          events.push({
            type: type.replace('recent-search-', ''),
            detail: (event as CustomEvent).detail,
          }),
        )
      }
      host
        .querySelectorAll('fff-search-suggestion')
        .forEach(item =>
          item.addEventListener('search-suggestion-select', event =>
            events.push({ type: 'suggestion', detail: (event as CustomEvent).detail }),
          ),
        )
      document.body.prepend(host)
    },
    [HOST_ID, WIDTH, results] as const,
  )
  // Lit 요소가 올라온 뒤에 읽도록 마지막 그룹의 내용을 기다린다.
  await expect(
    lit
      .locator(`#${HOST_ID} [data-demo="recent"]`)
      .getByRole('button', { name: '버튼', exact: true })
      .first(),
  ).toBeVisible()
}

const litGroup = (page: Page, name: string) => page.locator(`#${HOST_ID} [data-demo="${name}"]`)
const reactGroup = (page: Page, name: string) => page.locator(`[data-demo="${name}"]`)
const events = (page: Page) =>
  page.evaluate(() => (window as unknown as { events: unknown[] }).events)

const expectSame = async (lit: Page, react: Page, name: string) => {
  // Lit의 강조(fff-highlight)는 요소 경계마다 접근 가능한 이름에 공백이 끼므로, 글자만 이어 읽도록 맞춘다.
  const litSnapshot = (await litGroup(lit, name).ariaSnapshot()).replace('버튼 은', '버튼은')
  expect(await reactGroup(react, name).ariaSnapshot()).toBe(litSnapshot)
  await react.locator('main').evaluate(main => (main.style.visibility = 'hidden'))
  await reactGroup(react, name).evaluate(element => (element.style.visibility = 'visible'))
  await expectSamePixels(
    { page: lit, locator: litGroup(lit, name) },
    { page: react, locator: reactGroup(react, name) },
    { padding: 8 },
  )
  await react.locator('main').evaluate(main => (main.style.visibility = ''))
}

test.describe('Search: Lit과 React가 같다', () => {
  for (const [name, title] of [
    ['link', '검색 링크'],
    ['results', '검색 결과 목록(강조·설명 없음 포함)'],
    ['empty', '결과 없음과 추천 검색어'],
    ['recent', '최근 검색어'],
  ] as const) {
    test(`${title}의 접근성 트리와 화면이 같다`, async ({ page: lit, context }) => {
      const react = await context.newPage()
      await open(lit, react)

      await expectSame(lit, react, name)
    })
  }

  test('추천 검색어는 적힌 글자 또는 value를 알린다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const label of ['버튼 그룹', '아이콘 버튼']) {
      await litGroup(lit, 'empty').getByRole('button', { name: label }).click()
      await reactGroup(react, 'empty').getByRole('button', { name: label }).click()
    }

    const expected = [
      { type: 'suggestion', detail: { value: 'button-group' } },
      { type: 'suggestion', detail: { value: '아이콘 버튼' } },
    ]
    expect(await events(lit)).toEqual(expected)
    expect(await events(react)).toEqual(expected)
  })

  test('최근 검색어는 선택과 삭제를 알리고 삭제한 항목을 걷는다', async ({
    page: lit,
    context,
  }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const group of [litGroup(lit, 'recent'), reactGroup(react, 'recent')]) {
      await group.getByRole('button', { name: '탭', exact: true }).click()
      await group.getByRole('button', { name: "'버튼' 검색 기록 삭제" }).click()
    }
    const expected = [
      { type: 'select', detail: { value: '탭' } },
      { type: 'remove', detail: { value: '버튼' } },
    ]
    expect(await events(lit)).toEqual(expected)
    expect(await events(react)).toEqual(expected)
    await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
    await expectSame(lit, react, 'recent')
  })

  test('결과 행 hover는 같은 배경을 채우고 링크 주소가 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    const litRow = litGroup(lit, 'results').getByRole('link').first()
    const reactRow = reactGroup(react, 'results').getByRole('link').first()
    expect(await reactRow.getAttribute('href')).toBe(await litRow.getAttribute('href'))
    await litRow.hover()
    await reactRow.hover()
    const background = (row: typeof litRow) =>
      row.evaluate(element => getComputedStyle(element, '::before').backgroundColor)
    const hovered = await background(litRow)
    expect(await background(reactRow)).toBe(hovered)
    expect(hovered).not.toBe('rgba(0, 0, 0, 0)')
  })

  test('검색 링크와 삭제 버튼의 아이콘 이름이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    const litNames = await lit
      .locator(`#${HOST_ID} fff-search-link, #${HOST_ID} fff-recent-search-list`)
      .evaluateAll(hosts => {
        const names: string[] = []
        const visit = (root: ParentNode) => {
          root.querySelectorAll('*').forEach(element => {
            if (element.localName === 'fff-icon') names.push(element.getAttribute('name') ?? '')
            if (element.shadowRoot) visit(element.shadowRoot)
          })
        }
        hosts.forEach(host => host.shadowRoot && visit(host.shadowRoot))
        return names
      })
    const reactNames = await react
      .locator('[data-demo="link"] i, [data-demo="recent"] i')
      .evaluateAll(icons =>
        icons.map(icon => {
          const mask = (icon as HTMLElement).style.mask || (icon as HTMLElement).style.webkitMask
          return mask.match(/\/([^/]+)\.svg/)?.[1] ?? ''
        }),
      )
    expect(reactNames.length).toBeGreaterThan(0)
    expect(new Set(reactNames)).toEqual(new Set(litNames.filter(Boolean)))
  })
})
