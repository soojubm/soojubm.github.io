import { expect, test, type Locator, type Page } from '@playwright/test'

import { differingPixels, openBoth, pickStyles } from './support'

const open = async (lit: Page, react: Page) => {
  await openBoth(lit, react, { id: 'select', reducedMotion: true })
}

// 두 페이지에서 이름이 같은 트리거를 번호로 짝짓는다. 문서 페이지의 예제 순서와 데모의 순서가 같다.
const triggerOf = (page: Page, name: string, index = 0) =>
  page.getByRole('button', { name, exact: true }).nth(index)

const listboxOf = (page: Page, name: string) => page.getByRole('listbox', { name, exact: true })

const optionsOf = (listbox: Locator) => listbox.getByRole('option')

// 열린 표면은 트리거 좌표에서 놓이므로, 두 트리거를 같은 화면 좌표에 맞춘다.
// 두 페이지 모두 트리거를 화면 가운데로 스크롤한 뒤 React 데모 전체를 차이만큼 옮긴다.
const alignTriggers = async (
  lit: Page,
  react: Page,
  trigger: (page: Page) => Locator,
  block: ScrollLogicalPosition = 'center',
) => {
  await Promise.all(
    [lit, react].map(page =>
      trigger(page).evaluate(
        (element, position) => element.scrollIntoView({ block: position, inline: 'center' }),
        block,
      ),
    ),
  )
  await react.locator('main').evaluate(main => {
    main.style.position = ''
    main.style.left = ''
    main.style.top = ''
  })
  const [litBox, reactBox] = await Promise.all(
    [lit, react].map(async page => (await trigger(page).boundingBox())!),
  )
  await react.locator('main').evaluate(
    (main, delta) => {
      main.style.position = 'relative'
      main.style.left = `${delta.x}px`
      main.style.top = `${delta.y}px`
    },
    { x: litBox.x - reactBox.x, y: litBox.y - reactBox.y },
  )
}

const boxOf = async (locator: Locator) => (await locator.boundingBox())!

// 두 페이지의 같은 화면 영역을 같아질 때까지 3초 안에서 다시 찍어 견준다.
const expectSameRegion = async (
  lit: Page,
  react: Page,
  clip: Record<'x' | 'y' | 'width' | 'height', number>,
) => {
  await expect
    .poll(
      async () => differingPixels(await react.screenshot({ clip }), await lit.screenshot({ clip })),
      { message: '다른 픽셀 수', timeout: 3000 },
    )
    .toBe(0)
}

const grow = (box: Record<'x' | 'y' | 'width' | 'height', number>, by: number) => ({
  x: box.x - by,
  y: box.y - by,
  width: box.width + by * 2,
  height: box.height + by * 2,
})

// 패널은 목록 둘레에 padding 8과 border 1을 두르고, 옵션이 5개를 넘으면 5개 높이에서 멈춰 스크롤한다.
// 모서리 바깥에는 페이지 배경이 비쳐 두 페이지가 다르므로, 둥근 모서리가 끝나는 3px 안쪽부터 견준다.
const panelRegion = async (listbox: Locator) => {
  const box = await boxOf(listbox)
  const rows = Math.min(await optionsOf(listbox).count(), 5)
  return { x: box.x - 6, y: box.y - 6, width: box.width + 12, height: rows * 32 + 12 }
}

const TRIGGER_STYLES = [
  'display',
  'width',
  'height',
  'paddingLeft',
  'paddingRight',
  'color',
  'backgroundColor',
  'borderRadius',
  'borderTopColor',
  'fontSize',
  'lineHeight',
  'fontWeight',
] as const

test.describe('Select: Lit과 React가 같다', () => {
  for (const [name, index] of [
    ['릴리스 채널, Stable', 0],
    ['릴리스 채널, Stable', 1],
  ] as const) {
    test(`닫힌 트리거 #${index}: 이름·상태·스타일·화면이 같다`, async ({ page: lit, context }) => {
      const react = await context.newPage()
      await open(lit, react)

      const litTrigger = triggerOf(lit, name, index)
      const reactTrigger = triggerOf(react, name, index)
      await expect(reactTrigger).toHaveAttribute('aria-haspopup', 'listbox')
      await expect(reactTrigger).toHaveAttribute('aria-expanded', 'false')
      expect(await reactTrigger.ariaSnapshot()).toBe(await litTrigger.ariaSnapshot())
      expect(await pickStyles(reactTrigger, TRIGGER_STYLES)).toEqual(
        await pickStyles(litTrigger, TRIGGER_STYLES),
      )

      await alignTriggers(lit, react, page => triggerOf(page, name, index))
      await expectSameRegion(lit, react, grow(await boxOf(litTrigger), 4))
    })
  }

  test('열면 목록이 뜨고 선택된 옵션에 포커스가 간다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)
    await alignTriggers(lit, react, page => triggerOf(page, '릴리스 채널, Stable'))

    for (const page of [lit, react]) {
      await triggerOf(page, '릴리스 채널, Stable').click()
      await expect(triggerOf(page, '릴리스 채널, Stable')).toHaveAttribute('aria-expanded', 'true')
      await expect(optionsOf(listboxOf(page, '릴리스 채널'))).toHaveCount(6)
      await expect(page.getByRole('option', { name: 'Stable' })).toBeFocused()
    }

    expect(await listboxOf(react, '릴리스 채널').ariaSnapshot()).toBe(
      await listboxOf(lit, '릴리스 채널').ariaSnapshot(),
    )
    await expectSameRegion(lit, react, await panelRegion(listboxOf(lit, '릴리스 채널')))
  })

  test('방향키로 옮겨 Enter로 고르면 값이 바뀌고 닫히며 change·toggle이 나간다', async ({
    page: lit,
    context,
  }) => {
    const react = await context.newPage()
    await open(lit, react)
    await lit.evaluate(() => {
      const events: unknown[] = []
      const select = document.querySelector('fff-select[aria-label="릴리스 채널"]')
      select?.addEventListener('change', event =>
        events.push({ type: 'change', ...(event as CustomEvent).detail }),
      )
      select?.addEventListener('toggle', event =>
        events.push({ type: 'toggle', ...(event as CustomEvent).detail }),
      )
      Object.assign(window, { events })
    })

    for (const page of [lit, react]) {
      const trigger = triggerOf(page, '릴리스 채널, Stable')
      await trigger.focus()
      await trigger.press('Enter')
      await expect(page.getByRole('option', { name: 'Stable' })).toBeFocused()
      await page.keyboard.press('ArrowDown')
      await page.keyboard.press('ArrowDown')
      await expect(page.getByRole('option', { name: 'Alpha' })).toBeFocused()
      await page.keyboard.press('Enter')

      await expect(triggerOf(page, '릴리스 채널, Alpha')).toBeFocused()
      await expect(triggerOf(page, '릴리스 채널, Alpha')).toHaveAttribute('aria-expanded', 'false')
    }

    const events = (page: Page) =>
      page.evaluate(() => (window as unknown as { events: unknown[] }).events)
    const expected = [
      { type: 'toggle', open: true },
      { type: 'change', value: 'alpha' },
      { type: 'toggle', open: false },
    ]
    expect(await events(lit)).toEqual(expected)
    expect(await events(react)).toEqual(expected)

    // 이미 고른 값을 다시 고르면 닫기만 하고 change는 내지 않는다.
    for (const page of [lit, react]) {
      await triggerOf(page, '릴리스 채널, Alpha').click()
      await page.getByRole('option', { name: 'Alpha' }).click()
      await expect(triggerOf(page, '릴리스 채널, Alpha')).toHaveAttribute('aria-expanded', 'false')
    }
    const withoutChange = [
      ...expected,
      { type: 'toggle', open: true },
      { type: 'toggle', open: false },
    ]
    expect(await events(lit)).toEqual(withoutChange)
    expect(await events(react)).toEqual(withoutChange)
  })

  test('Home·End로 처음과 끝으로 옮기고, 경계에서 멈춘다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const page of [lit, react]) {
      await triggerOf(page, '릴리스 채널, Stable').click()
      await page.keyboard.press('End')
      await expect(page.getByRole('option', { name: 'Release Candidate' })).toBeFocused()
      await page.keyboard.press('ArrowDown')
      await expect(page.getByRole('option', { name: 'Release Candidate' })).toBeFocused()
      await page.keyboard.press('Home')
      await expect(page.getByRole('option', { name: 'Stable' })).toBeFocused()
      await page.keyboard.press('ArrowUp')
      await expect(page.getByRole('option', { name: 'Stable' })).toBeFocused()
    }
  })

  test('Esc는 값을 지키고 닫으며 포커스를 트리거로 돌린다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const page of [lit, react]) {
      const trigger = triggerOf(page, '릴리스 채널, Stable')
      await trigger.click()
      await page.keyboard.press('ArrowDown')
      await page.keyboard.press('Escape')
      await expect(trigger).toHaveAttribute('aria-expanded', 'false')
      await expect(trigger).toBeFocused()
    }
  })

  test('바깥을 누르면 닫고, 트리거를 다시 누르면 토글한다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const page of [lit, react]) {
      const trigger = triggerOf(page, '릴리스 채널, Stable')
      await trigger.click()
      await expect(trigger).toHaveAttribute('aria-expanded', 'true')
      await page.mouse.click(1, 1)
      await expect(trigger).toHaveAttribute('aria-expanded', 'false')

      await trigger.click()
      await expect(trigger).toHaveAttribute('aria-expanded', 'true')
      await trigger.click()
      await expect(trigger).toHaveAttribute('aria-expanded', 'false')
    }
  })

  test('Tab으로 표면을 벗어나면 닫고 트리거로 돌아온다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const page of [lit, react]) {
      const trigger = triggerOf(page, '릴리스 채널, Stable')
      await trigger.click()
      await page.keyboard.press('Tab')
      await expect(trigger).toHaveAttribute('aria-expanded', 'false')
      await expect(trigger).toBeFocused()
    }
  })

  test('옵션을 누르면 고르고 닫는다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const page of [lit, react]) {
      await triggerOf(page, '릴리스 채널, Stable').click()
      await page.getByRole('option', { name: 'Beta' }).click()
      await expect(triggerOf(page, '릴리스 채널, Beta')).toHaveAttribute('aria-expanded', 'false')
    }
  })

  for (const placement of ['bottom-start', 'bottom-end', 'top-start', 'top-end']) {
    test(`placement ${placement}: 목록이 트리거 기준 같은 자리에 같은 모양으로 열린다`, async ({
      page: lit,
      context,
    }) => {
      const react = await context.newPage()
      await open(lit, react)
      const name = `패널 위치, ${placement}`
      await alignTriggers(lit, react, page => triggerOf(page, name))

      for (const page of [lit, react]) await triggerOf(page, name).click()
      const [litList, reactList] = [lit, react].map(page => listboxOf(page, '패널 위치'))
      await expect(reactList).toBeVisible()
      expect(await boxOf(reactList)).toEqual(await boxOf(litList))
      await expectSameRegion(lit, react, await panelRegion(litList))
    })
  }

  test('아래쪽 공간이 모자라면 bottom-start가 위로 뒤집어 열린다', async ({
    page: lit,
    context,
  }) => {
    const react = await context.newPage()
    await open(lit, react)
    const name = '패널 위치, bottom-start'
    await alignTriggers(lit, react, page => triggerOf(page, name), 'end')

    for (const page of [lit, react]) await triggerOf(page, name).click()
    const [litList, reactList] = [lit, react].map(page => listboxOf(page, '패널 위치'))
    await expect(reactList).toBeVisible()
    const trigger = await boxOf(triggerOf(lit, name))
    expect((await boxOf(litList)).y).toBeLessThan(trigger.y)
    expect(await boxOf(reactList)).toEqual(await boxOf(litList))
  })

  test('label과 description이 트리거 이름·설명으로 이어진다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)
    const name = '릴리스 채널 Stable'

    expect(await triggerOf(react, name).ariaSnapshot()).toBe(
      await triggerOf(lit, name).ariaSnapshot(),
    )
    await expect(triggerOf(react, name)).toHaveAccessibleDescription(
      'Stable 외 채널은 새 기능을 먼저 받는 대신 문제가 생길 수 있습니다.',
    )

    await alignTriggers(lit, react, page => triggerOf(page, name))
    const trigger = await boxOf(triggerOf(lit, name))
    const description = await boxOf(
      lit.getByText('Stable 외 채널은 새 기능을 먼저 받는 대신 문제가 생길 수 있습니다.', {
        exact: true,
      }),
    )
    const region = {
      x: trigger.x - 4,
      y: trigger.y - 32,
      width: description.width + 8,
      height: description.y + description.height - trigger.y + 36,
    }
    await expectSameRegion(lit, react, region)
  })
})
