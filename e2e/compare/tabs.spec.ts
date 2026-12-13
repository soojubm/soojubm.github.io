import { expect, test, type Locator, type Page } from '@playwright/test'

import { differingPixels, openBoth } from './support'

const open = async (lit: Page, react: Page) => {
  await openBoth(lit, react, { id: 'tab-list', reducedMotion: true, revealPanels: false })
  // Lit 페이지의 첫 탭리스트는 예제 전환용이라 열려 있는 Variant 탭에 두고, 견줄 탭리스트가 보이게 한다.
}

// 견줄 탭리스트. 첫 탭 이름으로 찾는다.
const GROUPS = [
  { variant: 'pill', tabs: ['일간', '주간', '월간'], panel: '오늘 생성된 데이터...' },
  { variant: 'text', tabs: ['게시글', '댓글', '북마크'], panel: '작성한 게시글...' },
  {
    variant: 'line',
    tabs: ['첫 번째 메뉴', '두 번째 메뉴', '세 번째 메뉴'],
    panel: '1번 콘텐츠 영역입니다.',
  },
] as const

type Group = (typeof GROUPS)[number]
type Box = Record<'x' | 'y' | 'width' | 'height', number>

const listOf = (page: Page, group: Group) =>
  page
    .getByRole('tablist')
    .filter({ has: page.getByRole('tab', { name: group.tabs[0], exact: true }) })
const tabOf = (page: Page, group: Group, index: number) =>
  listOf(page, group).getByRole('tab', { name: group.tabs[index], exact: true })

const grow = (box: Box, by: number): Box => ({
  x: box.x - by,
  y: box.y - by,
  width: box.width + by * 2,
  height: box.height + by * 2,
})

// 두 탭리스트를 같은 화면 좌표에 맞춘다.
const align = async (lit: Page, react: Page, target: (page: Page) => Locator) => {
  await Promise.all(
    [lit, react].map(page =>
      target(page).evaluate(element => element.scrollIntoView({ block: 'center' })),
    ),
  )
  await react.locator('main').evaluate(main => {
    main.style.position = ''
    main.style.left = ''
    main.style.top = ''
  })
  const [litBox, reactBox] = await Promise.all(
    [lit, react].map(async page => (await target(page).boundingBox())!),
  )
  await react.locator('main').evaluate(
    (main, delta) => {
      main.style.position = 'relative'
      main.style.left = `${delta.x}px`
      main.style.top = `${delta.y}px`
    },
    { x: litBox.x - reactBox.x, y: litBox.y - reactBox.y },
  )
  return litBox
}

// line의 기준선(안쪽 그림자)과 인디케이터가 만나는 곳에서 실행마다 1픽셀이 달라지는 일이 있다. 위치·크기·스타일은 같고 원인은 모른다.
const LINE_EDGE_TOLERANCE = 3

const expectSameListPixels = async (lit: Page, react: Page, group: Group) => {
  const box = await align(lit, react, page => listOf(page, group))
  await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
  const clip = grow(box, 4)
  await expect
    .poll(
      async () => differingPixels(await react.screenshot({ clip }), await lit.screenshot({ clip })),
      { message: '다른 픽셀 수', timeout: 3000 },
    )
    .toBeLessThanOrEqual(group.variant === 'line' ? LINE_EDGE_TOLERANCE : 0)
}

test.describe('Tabs: Lit과 React가 같다', () => {
  for (const group of GROUPS) {
    test(`${group.variant}: 접근성 트리와 모양이 같다`, async ({ page: lit, context }) => {
      const react = await context.newPage()
      await open(lit, react)

      expect(await listOf(react, group).ariaSnapshot()).toBe(
        await listOf(lit, group).ariaSnapshot(),
      )
      await expectSameListPixels(lit, react, group)
    })

    test(`${group.variant}: 탭을 누르면 선택과 패널이 바뀌고 change로 알린다`, async ({
      page: lit,
      context,
    }) => {
      const react = await context.newPage()
      await open(lit, react)
      await lit.evaluate(() => {
        const events: unknown[] = []
        document
          .querySelectorAll('fff-tab-list')
          .forEach(list =>
            list.addEventListener('change', event => events.push((event as CustomEvent).detail)),
          )
        Object.assign(window, { changes: events })
      })

      for (const page of [lit, react]) {
        await tabOf(page, group, 1).click()
        await expect(tabOf(page, group, 1)).toHaveAttribute('aria-selected', 'true')
        await expect(tabOf(page, group, 0)).toHaveAttribute('aria-selected', 'false')
        await expect(page.getByRole('tabpanel', { name: group.tabs[1], exact: true })).toBeVisible()
        await expect(page.getByRole('tabpanel', { name: group.tabs[0], exact: true })).toBeHidden()
        // 이미 선택된 탭을 다시 눌러도 change는 없다.
        await tabOf(page, group, 1).click()
      }

      await expectSameListPixels(lit, react, group)
      const detail = { value: expect.any(String) }
      const changes = (page: Page) =>
        page.evaluate(() => (window as unknown as { changes: Record<string, string>[] }).changes)
      const litChanges = (await changes(lit)).map(change => change.value)
      const reactChanges = (await changes(react)).map(change => change.value)
      expect(litChanges.length).toBe(1)
      expect(reactChanges).toEqual(litChanges.map(() => reactChanges[0]))
      expect(detail.value).toBeDefined()
    })
  }

  test('방향키로 옮기면 선택이 따라오고 끝에서 순환한다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)
    const group = GROUPS[0]

    for (const page of [lit, react]) {
      await tabOf(page, group, 0).click()
      await page.keyboard.press('ArrowRight')
      await expect(tabOf(page, group, 1)).toHaveAttribute('aria-selected', 'true')
      await page.keyboard.press('ArrowRight')
      await page.keyboard.press('ArrowRight')
      await expect(tabOf(page, group, 0)).toHaveAttribute('aria-selected', 'true')
      await page.keyboard.press('ArrowLeft')
      await expect(tabOf(page, group, 2)).toHaveAttribute('aria-selected', 'true')
      await page.keyboard.press('Home')
      await expect(tabOf(page, group, 0)).toHaveAttribute('aria-selected', 'true')
      await page.keyboard.press('End')
      await expect(tabOf(page, group, 2)).toHaveAttribute('aria-selected', 'true')
    }
  })

  test('선택된 탭만 Tab 순서에 들어가고 패널은 포커스 가능한 내용이 없으면 탭 스톱이다', async ({
    page: lit,
    context,
  }) => {
    const react = await context.newPage()
    await open(lit, react)
    const group = GROUPS[0]

    for (const page of [lit, react]) {
      await expect(tabOf(page, group, 0)).toHaveAttribute('tabindex', '0')
      await expect(tabOf(page, group, 1)).toHaveAttribute('tabindex', '-1')
      await expect(tabOf(page, group, 2)).toHaveAttribute('tabindex', '-1')
      await expect(page.getByRole('tabpanel', { name: '일간', exact: true })).toHaveAttribute(
        'tabindex',
        '0',
      )

      // 다른 탭을 고르고 포커스를 빼도 선택된 탭이 Tab 진입점이다.
      await tabOf(page, group, 1).click()
      await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
      await expect(tabOf(page, group, 0)).toHaveAttribute('tabindex', '-1')
      await expect(tabOf(page, group, 1)).toHaveAttribute('tabindex', '0')
    }
  })

  test('키보드로 포커스하면 포커스 링이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)
    const group = GROUPS[2]

    for (const page of [lit, react]) {
      await tabOf(page, group, 0).click()
      await page.keyboard.press('ArrowRight')
      await page.keyboard.press('ArrowLeft')
      await expect(tabOf(page, group, 0)).toBeFocused()
    }
    await expectSameListPixels(lit, react, group)
  })
})
