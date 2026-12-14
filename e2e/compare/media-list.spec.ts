import { expect, test, type Page } from '@playwright/test'

import { expectSamePixels, openBoth } from './support'

// 도메인 컴포넌트는 Lit 문서 페이지가 없어, 이 요소를 쓰는 pattern 페이지를 연 뒤 같은 구성을 직접 만들어 견준다.
const HOST_ID = 'litHost'
const WIDTH = 640

const open = async (lit: Page, react: Page) => {
  await openBoth(lit, react, {
    id: 'media-list',
    litId: 'pattern',
    reducedMotion: true,
    icons: 'box',
  })
  await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
  await lit.evaluate(
    ([id, width]) => {
      const countries = ['한국', '일본', '미국']
      const items = Array.from({ length: 130 }, (_, index) => ({
        releasedate: 1990 + (index % 30),
        titlekorean: `영화 ${index + 1}`,
        titleenglish: `Film ${index + 1}`,
        director: `감독 ${(index % 7) + 1}`,
        country: countries[index % 3],
        etc: '',
      }))
      const filters = [
        {
          label: '국가',
          options: countries.map(country => ({ value: country, label: country })),
          matches: (item: { country: string }, value: string) => item.country === value,
        },
        {
          label: '연대',
          options: [
            { value: '1990', label: '1990년대' },
            { value: '2000', label: '2000년대' },
          ],
          matches: (item: { releasedate: number }, value: string) =>
            Math.floor(item.releasedate / 10) * 10 === Number(value),
        },
      ]
      const host = document.createElement('main')
      host.id = id as string
      host.style.cssText = `position:absolute;top:0;left:0;width:${width}px;padding:32px;box-sizing:content-box;background:var(--background-base-color);z-index:9999`
      host.innerHTML = `<div data-demo="list"><fff-media-list unit="편"></fff-media-list></div>`
      const list = host.querySelector('fff-media-list') as HTMLElement & {
        items: unknown
        filters: unknown
      }
      list.items = items
      list.filters = filters
      document.body.prepend(host)
    },
    [HOST_ID, WIDTH],
  )
  await expect(lit.locator(`#${HOST_ID} fff-media-card`).first()).toBeVisible()
}

const litList = (page: Page) => page.locator(`#${HOST_ID} [data-demo="list"]`)
const reactList = (page: Page) => page.locator('[data-demo="list"]')

// 카드 130개를 모두 견주지 않고(카드는 media-card 시험이 견준다) 필터 줄과 개수를 견준다.
const litFilter = (page: Page, index: number) =>
  litList(page).locator('fff-media-filter').nth(index)
const reactFilter = (page: Page, index: number) =>
  reactList(page).locator('> div > div:first-child > div').nth(index)

const expectSame = async (lit: Page, react: Page) => {
  await react.locator('main').evaluate(main => (main.style.visibility = 'hidden'))
  await reactList(react).evaluate(element => (element.style.visibility = 'visible'))
  for (const index of [0, 1]) {
    expect(await reactFilter(react, index).ariaSnapshot()).toBe(
      await litFilter(lit, index).ariaSnapshot(),
    )
    await expectSamePixels(
      { page: lit, locator: litFilter(lit, index) },
      { page: react, locator: reactFilter(react, index) },
      { padding: 8 },
    )
  }
  await react.locator('main').evaluate(main => (main.style.visibility = ''))
}

const litCardCount = (page: Page) => page.locator(`#${HOST_ID} fff-media-card`).count()
const reactCardCount = (page: Page) => page.locator('[data-demo="list"] time').count()

const statusText = (page: Page, side: 'lit' | 'react') =>
  (side === 'lit' ? litList(page) : reactList(page)).getByRole('status').innerText()

test.describe('MediaList: Lit과 React가 같다', () => {
  test('필터 줄과 개수와 첫 화면의 접근성이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    await expectSame(lit, react)
    expect(await statusText(react, 'react')).toBe(await statusText(lit, 'lit'))
    const litGroups = await litList(lit).getByRole('group').count()
    expect(await reactList(react).getByRole('group').count()).toBe(litGroups)
  })

  test('국가를 고르면 개수가 줄고 선택한 버튼이 눌림·체크로 바뀐다', async ({
    page: lit,
    context,
  }) => {
    const react = await context.newPage()
    await open(lit, react)

    await Promise.all(
      [litList(lit), reactList(react)].map(list =>
        list.getByRole('group', { name: '국가' }).getByRole('button', { name: '일본' }).click(),
      ),
    )

    expect(await statusText(react, 'react')).toBe(await statusText(lit, 'lit'))
    for (const list of [litList(lit), reactList(react)]) {
      const pressed = list
        .getByRole('group', { name: '국가' })
        .getByRole('button', { name: '일본' })
      await expect(pressed).toHaveAttribute('aria-pressed', 'true')
    }
    await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
    await expectSame(lit, react)
  })

  test('같은 버튼을 다시 누르면 해제되고 두 필터가 함께 걸린다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const list of [litList(lit), reactList(react)]) {
      const country = list.getByRole('group', { name: '국가' })
      await country.getByRole('button', { name: '한국' }).click()
      await country.getByRole('button', { name: '한국' }).click()
      await list
        .getByRole('group', { name: '연대' })
        .getByRole('button', { name: '1990년대' })
        .click()
      await country.getByRole('button', { name: '미국' }).click()
    }
    expect(await statusText(react, 'react')).toBe(await statusText(lit, 'lit'))
  })

  test('더 불러오기는 60개씩 늘리고 끝나면 사라진다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    const more = (list: ReturnType<typeof litList>) =>
      list.getByRole('button', { name: '더 불러오기' })
    const counts = async () => [await litCardCount(lit), await reactCardCount(react)]
    expect(await counts()).toEqual([60, 60])
    for (const list of [litList(lit), reactList(react)]) await more(list).click()
    expect(await counts()).toEqual([120, 120])
    for (const list of [litList(lit), reactList(react)]) await more(list).click()
    expect(await counts()).toEqual([130, 130])
    await expect(more(litList(lit))).toHaveCount(0)
    await expect(more(reactList(react))).toHaveCount(0)
  })

  test('필터를 바꾸면 펼친 개수가 처음 60개로 돌아간다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const list of [litList(lit), reactList(react)]) {
      await list.getByRole('button', { name: '더 불러오기' }).click()
      await list.getByRole('group', { name: '국가' }).getByRole('button', { name: '한국' }).click()
    }
    expect(await statusText(react, 'react')).toBe(await statusText(lit, 'lit'))
    expect(await reactCardCount(react)).toBe(await litCardCount(lit))
  })

  test('방향키로 버튼 사이를 옮기고 눌린 버튼만 Tab 순서에 둔다', async ({
    page: lit,
    context,
  }) => {
    const react = await context.newPage()
    await open(lit, react)

    const tabIndexes = (list: ReturnType<typeof litList>) =>
      list
        .getByRole('group', { name: '국가' })
        .getByRole('button')
        .evaluateAll(buttons => buttons.map(button => (button as HTMLElement).tabIndex))
    await Promise.all(
      [litList(lit), reactList(react)].map(list =>
        list.getByRole('group', { name: '국가' }).getByRole('button', { name: '일본' }).click(),
      ),
    )

    expect(await tabIndexes(reactList(react))).toEqual(await tabIndexes(litList(lit)))
    await lit.keyboard.press('ArrowRight')
    await react.keyboard.press('ArrowRight')
    const focused = (page: Page) =>
      page.evaluate(() => {
        let active: Element | null = document.activeElement
        while (active?.shadowRoot?.activeElement) active = active.shadowRoot.activeElement
        return active?.textContent?.trim() ?? ''
      })
    expect(await focused(react)).toBe(await focused(lit))
  })

  test('체크·더 불러오기 아이콘 이름이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    const litNames = () =>
      litList(lit)
        .locator('xpath=./fff-media-list')
        .evaluate(list => {
          const names: string[] = []
          const visit = (root: ParentNode) => {
            root.querySelectorAll('*').forEach(element => {
              if (element.localName === 'fff-icon') names.push(element.getAttribute('name') ?? '')
              if (element.shadowRoot) visit(element.shadowRoot)
            })
          }
          if (list.shadowRoot) visit(list.shadowRoot)
          return names.sort()
        })
    const reactNames = () =>
      reactList(react)
        .locator('i')
        .evaluateAll(icons =>
          icons
            .map(icon => (icon as HTMLElement).style.mask.match(/\/([^/]+)\.svg/)?.[1] ?? '')
            .sort(),
        )

    // 처음에는 더 불러오기의 화살표만, 한국을 고르면 체크가 더해진다(33개라 더 불러오기는 사라진다).
    expect(await reactNames()).toEqual(await litNames())
    expect(await reactNames()).toContain('angle-down')
    await Promise.all(
      [litList(lit), reactList(react)].map(list =>
        list.getByRole('group', { name: '국가' }).getByRole('button', { name: '일본' }).click(),
      ),
    )

    expect(await reactNames()).toEqual(await litNames())
    expect(await reactNames()).toContain('checkmark')
  })
})
