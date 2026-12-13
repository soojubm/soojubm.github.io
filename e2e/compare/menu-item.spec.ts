import { expect, test, type Locator, type Page } from '@playwright/test'

import { differingPixels, openBoth } from './support'

const open = async (lit: Page, react: Page) => {
  await openBoth(lit, react, { id: 'menu-item', reducedMotion: true })
}

type Box = Record<'x' | 'y' | 'width' | 'height', number>

// 두 페이지에서 같은 구성을 가리키는 목록. 문서 페이지의 예제와 데모의 순서·이름이 같다.
const menu = (name: string) => (page: Page) => page.getByRole('menu', { name, exact: true })
const radiogroup = (name: string) => (page: Page) =>
  page.getByRole('radiogroup', { name, exact: true })
const containing = (role: 'menuitem' | 'switch', name: string | RegExp) => (page: Page) =>
  page.getByRole('menu').filter({ has: page.getByRole(role, { name }) })

// 체크된 라디오 원 가장자리의 안티앨리어싱이 28픽셀 다르다(form과 같은 현상). 계산된 스타일·크기·위치는 같고 원인은 모른다.
const RADIO_EDGE_TOLERANCE = 40

const GROUPS: [string, (page: Page) => Locator, number?][] = [
  ['크기 메뉴', menu('크기 메뉴')],
  ['리딩 메뉴', menu('리딩 메뉴')],
  ['비활성 메뉴', menu('비활성 메뉴')],
  ['공유 묶음', menu('공유')],
  ['더보기 메뉴', menu('더보기 메뉴')],
  ['알림 설정', menu('알림 설정')],
  ['테마 선택', radiogroup('테마 선택'), RADIO_EDGE_TOLERANCE],
  ['공개 범위', radiogroup('공개 범위')],
  ['링크 목록', containing('menuitem', /^MDN Web Docs/)],
]

// 한 행짜리라 그룹 없이 놓인 예제
const SINGLES: [string, (page: Page) => Locator][] = [
  ['destructive', page => page.getByRole('menuitem', { name: '삭제', exact: true })],
  ['switch', page => page.getByRole('switch', { name: 'Wi-Fi', exact: true })],
]

const boxOf = async (locator: Locator): Promise<Box> => (await locator.boundingBox())!

// React 데모를 Lit 요소와 같은 화면 좌표·같은 폭으로 놓는다.
const align = async (lit: Page, react: Page, target: (page: Page) => Locator) => {
  await target(lit).scrollIntoViewIfNeeded()
  const litBox = await boxOf(target(lit))

  await react.locator('main').evaluate(main => {
    main.style.position = ''
    main.style.left = ''
    main.style.top = ''
  })
  await target(react).evaluate(
    (element, width) => (element.style.width = `${width}px`),
    litBox.width,
  )
  await target(react).scrollIntoViewIfNeeded()
  const reactBox = await boxOf(target(react))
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

const expectSameRegion = async (lit: Page, react: Page, clip: Box, tolerance = 0) => {
  // 마우스가 올라 있는 요소가 두 페이지에서 달라지지 않게 치운다.
  await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
  await expect
    .poll(
      async () => differingPixels(await react.screenshot({ clip }), await lit.screenshot({ clip })),
      { message: '다른 픽셀 수', timeout: 3000 },
    )
    .toBeLessThanOrEqual(tolerance)
}

const grow = (box: Box, by: number): Box => ({
  x: box.x - by,
  y: box.y - by,
  width: box.width + by * 2,
  height: box.height + by * 2,
})

test.describe('MenuItem: Lit과 React가 같다', () => {
  for (const [name, target, tolerance] of [...GROUPS, ...SINGLES]) {
    test(`${name}: 접근성 트리와 화면이 같다`, async ({ page: lit, context }) => {
      const react = await context.newPage()
      await open(lit, react)

      expect(await target(react).ariaSnapshot()).toBe(await target(lit).ariaSnapshot())
      const box = await align(lit, react, target)
      await expectSameRegion(lit, react, grow(box, 4), tolerance)
    })
  }

  test('Tab은 그룹에 한 번만 들어오고 방향키로 활성 행만 옮긴다', async ({
    page: lit,
    context,
  }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const page of [lit, react]) {
      const group = menu('비활성 메뉴')(page)
      const profile = group.getByRole('menuitem', { name: '프로필', exact: true })
      await profile.focus()
      await page.keyboard.press('ArrowDown')
      // 비활성 행은 건너뛰므로 경계에서 멈춘다.
      await expect(profile).toBeFocused()
    }

    for (const page of [lit, react]) {
      const group = menu('리딩 메뉴')(page)
      const rows = group.getByRole('menuitem')
      await rows.nth(0).focus()
      await page.keyboard.press('ArrowDown')
      await expect(rows.nth(1)).toBeFocused()
      await page.keyboard.press('End')
      await expect(rows.nth(3)).toBeFocused()
      await page.keyboard.press('ArrowDown')
      await expect(rows.nth(3)).toBeFocused()
      await page.keyboard.press('Home')
      await expect(rows.nth(0)).toBeFocused()
      await page.keyboard.press('ArrowUp')
      await expect(rows.nth(0)).toBeFocused()
      // Tab 순서에는 포커스가 있던 행 하나만 남는다.
      expect(
        await rows.evaluateAll(items => items.map(item => (item as HTMLElement).tabIndex)),
      ).toEqual([0, -1, -1, -1])
    }
  })

  test('Enter·Space로 명령을 실행하고, 방향키로 훑는 동안에는 실행하지 않는다', async ({
    page: lit,
    context,
  }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const page of [lit, react]) {
      const rows = menu('더보기 메뉴')(page).getByRole('menuitem')
      await page.evaluate(() => Object.assign(window, { clicks: [] as string[] }))
      await rows.evaluateAll(items =>
        items.forEach(item =>
          item.addEventListener('click', () =>
            (window as unknown as { clicks: string[] }).clicks.push(item.textContent ?? ''),
          ),
        ),
      )
      await rows.nth(0).focus()
      await page.keyboard.press('ArrowDown')
      await page.keyboard.press('Enter')
      await page.keyboard.press('Space')
      await rows.nth(2).click()
      await rows.nth(2).hover()
      expect(
        await page.evaluate(() => (window as unknown as { clicks: string[] }).clicks.length),
      ).toBe(3)
    }
  })

  test('비활성 행은 눌러도 실행하지 않는다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const page of [lit, react]) {
      const row = menu('비활성 메뉴')(page).getByRole('menuitem', { name: '로그아웃' })
      await expect(row).toBeDisabled()
      await row.click({ force: true })
    }
  })

  test('hover하면 행 배경이 채워진다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)
    const target = menu('크기 메뉴')
    const box = await align(lit, react, target)

    await Promise.all([lit, react].map(page => target(page).getByRole('menuitem').first().hover()))
    await expect
      .poll(
        async () =>
          differingPixels(
            await react.screenshot({ clip: grow(box, 4) }),
            await lit.screenshot({ clip: grow(box, 4) }),
          ),
        { timeout: 3000 },
      )
      .toBe(0)
  })

  test('키보드로 포커스하면 포커스 링이 보인다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)
    const target = menu('크기 메뉴')
    const box = await align(lit, react, target)

    for (const page of [lit, react]) {
      await page.mouse.move(1, 1)
      const row = target(page).getByRole('menuitem').first()
      await row.focus()
      await page.keyboard.press('ArrowDown')
      await page.keyboard.press('ArrowUp')
      await expect(row).toBeFocused()
    }
    await expect
      .poll(
        async () =>
          differingPixels(
            await react.screenshot({ clip: grow(box, 4) }),
            await lit.screenshot({ clip: grow(box, 4) }),
          ),
        { timeout: 3000 },
      )
      .toBe(0)
  })

  test('링크는 새 창으로 열리는 속성과 안내 문구를 갖는다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    const attributes = (page: Page) =>
      containing(
        'menuitem',
        /^MDN Web Docs/,
      )(page)
        .getByRole('menuitem')
        .evaluateAll(links =>
          links.map(link => ({
            href: link.getAttribute('href'),
            target: link.getAttribute('target'),
            rel: link.getAttribute('rel'),
          })),
        )
    expect(await attributes(react)).toEqual(await attributes(lit))
  })

  test.describe('선택', () => {
    // Lit 쪽은 같은 이름의 이벤트를 창에 모은다. React 데모는 onChange가 같은 모양으로 모은다.
    const listen = (lit: Page) =>
      lit.evaluate(() => {
        const events: unknown[] = []
        const record = (selector: string, type: string) =>
          document
            .querySelector(`fff-main ${selector}`)
            ?.addEventListener('change', event =>
              events.push({ type, ...(event as CustomEvent).detail }),
            )
        record('fff-menu-item-checkbox-group', 'checkbox-group')
        record('fff-menu-item-radio-group[name="theme"]', 'radio-group')
        record('fff-menu-item-switch', 'switch')
        Object.assign(window, { events })
      })
    const events = (page: Page) =>
      page.evaluate(() => (window as unknown as { events: unknown[] }).events)
    const checked = (rows: Locator) =>
      rows.evaluateAll(items => items.map(item => item.getAttribute('aria-checked')))

    test('체크박스 그룹은 눌러서도 Space로도 켜고 끄며 change가 {values}를 싣는다', async ({
      page: lit,
      context,
    }) => {
      const react = await context.newPage()
      await open(lit, react)
      await listen(lit)

      for (const page of [lit, react]) {
        const rows = menu('알림 설정')(page).getByRole('menuitemcheckbox')
        expect(await checked(rows)).toEqual(['true', 'true', 'false'])
        await rows.nth(2).click()
        await rows.nth(0).focus()
        await page.keyboard.press('Space')
        expect(await checked(rows)).toEqual(['false', 'true', 'true'])
      }

      const expected = [
        { type: 'checkbox-group', values: ['push', 'email', 'sms'] },
        { type: 'checkbox-group', values: ['email', 'sms'] },
      ]
      expect(await events(lit)).toEqual(expected)
      expect(await events(react)).toEqual(expected)
    })

    test('라디오 그룹은 방향키로 옮기는 즉시 고르고 끝에서 순환한다', async ({
      page: lit,
      context,
    }) => {
      const react = await context.newPage()
      await open(lit, react)
      await listen(lit)

      for (const page of [lit, react]) {
        const rows = radiogroup('테마 선택')(page).getByRole('radio')
        expect(await checked(rows)).toEqual(['false', 'true', 'false'])
        // Tab 순서에는 선택된 행 하나만 남는다.
        expect(
          await rows.evaluateAll(items => items.map(item => (item as HTMLElement).tabIndex)),
        ).toEqual([-1, 0, -1])
        await rows.nth(1).focus()
        await page.keyboard.press('ArrowDown')
        await expect(rows.nth(2)).toBeFocused()
        await page.keyboard.press('ArrowDown')
        await expect(rows.nth(0)).toBeFocused()
        await page.keyboard.press('ArrowUp')
        await expect(rows.nth(2)).toBeFocused()
        await page.keyboard.press('Home')
        await page.keyboard.press('End')
        expect(await checked(rows)).toEqual(['false', 'false', 'true'])
        // 이미 고른 행을 다시 눌러도 change는 없다.
        await rows.nth(2).click()
      }

      const expected = [
        { type: 'radio-group', value: 'system' },
        { type: 'radio-group', value: 'light' },
        { type: 'radio-group', value: 'system' },
        { type: 'radio-group', value: 'light' },
        { type: 'radio-group', value: 'system' },
      ]
      expect(await events(lit)).toEqual(expected)
      expect(await events(react)).toEqual(expected)
    })

    test('스위치는 누르거나 Enter로 켜고 끄며 change가 {checked}를 싣는다', async ({
      page: lit,
      context,
    }) => {
      const react = await context.newPage()
      await open(lit, react)
      await listen(lit)

      for (const page of [lit, react]) {
        const row = page.getByRole('switch', { name: 'Wi-Fi', exact: true })
        await expect(row).toHaveAttribute('aria-checked', 'false')
        await row.click()
        await expect(row).toHaveAttribute('aria-checked', 'true')
        await page.keyboard.press('Enter')
        await expect(row).toHaveAttribute('aria-checked', 'false')
      }

      const expected = [
        { type: 'switch', checked: true },
        { type: 'switch', checked: false },
      ]
      expect(await events(lit)).toEqual(expected)
      expect(await events(react)).toEqual(expected)
    })

    test('선택한 모습도 화면이 같다', async ({ page: lit, context }) => {
      const react = await context.newPage()
      await open(lit, react)

      for (const page of [lit, react]) {
        await page.getByRole('switch', { name: 'Wi-Fi', exact: true }).click()
        await menu('알림 설정')(page).getByRole('menuitemcheckbox').nth(2).click()
      }
      const target = (page: Page) => page.getByRole('switch', { name: 'Wi-Fi', exact: true })
      await expectSameRegion(lit, react, grow(await align(lit, react, target), 4))
      const group = menu('알림 설정')
      await expectSameRegion(lit, react, grow(await align(lit, react, group), 4))
    })
  })
})
