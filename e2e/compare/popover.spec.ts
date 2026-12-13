import { expect, test, type Locator, type Page } from '@playwright/test'

import { differingPixels, openBoth } from './support'

const open = async (lit: Page, react: Page) => {
  await openBoth(lit, react, { id: 'popover', reducedMotion: true })
}

type Box = Record<'x' | 'y' | 'width' | 'height', number>

const PLACEMENTS = ['bottom-start', 'bottom-end', 'top-start', 'top-end']

const triggerOf = (page: Page, placement: string) =>
  page.getByRole('button', { name: placement, exact: true })
const panelText = (page: Page, placement: string) =>
  page.getByText(`${placement}에 붙는 패널입니다.`, { exact: true })

const boxOf = async (locator: Locator): Promise<Box> => (await locator.boundingBox())!

// 두 트리거를 같은 화면 좌표에 맞춘다. 열린 표면은 트리거 좌표에서 놓이므로 데모 전체를 옮긴다.
const align = async (lit: Page, react: Page, placement: string, block: ScrollLogicalPosition) => {
  await Promise.all(
    [lit, react].map(page =>
      triggerOf(page, placement).evaluate(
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
    [lit, react].map(page => boxOf(triggerOf(page, placement))),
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

const grow = (box: Box, by: number): Box => ({
  x: box.x - by,
  y: box.y - by,
  width: box.width + by * 2,
  height: box.height + by * 2,
})

test.describe('Popover: Lit과 React가 같다', () => {
  test('닫힌 트리거는 aria-expanded=false이고 접근성 트리가 같다', async ({
    page: lit,
    context,
  }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const placement of PLACEMENTS) {
      await expect(triggerOf(react, placement)).toHaveAttribute('aria-expanded', 'false')
      await expect(triggerOf(lit, placement)).toHaveAttribute('aria-expanded', 'false')
      await expect(panelText(react, placement)).toBeHidden()
    }
  })

  for (const placement of PLACEMENTS) {
    test(`${placement}: 같은 자리에 같은 모양으로 열린다`, async ({ page: lit, context }) => {
      const react = await context.newPage()
      await open(lit, react)
      await align(lit, react, placement, 'center')

      for (const page of [lit, react]) {
        await triggerOf(page, placement).click()
        await expect(triggerOf(page, placement)).toHaveAttribute('aria-expanded', 'true')
        await expect(panelText(page, placement)).toBeVisible()
        await page.mouse.move(1, 1)
      }

      const text = await boxOf(panelText(lit, placement))
      expect(await boxOf(panelText(react, placement))).toEqual(text)
      // 패널 padding 8·border 1 안쪽을 견준다. 모서리 바깥에는 페이지 배경이 비친다.
      const clip = grow(text, 6)
      await expect
        .poll(
          async () =>
            differingPixels(await react.screenshot({ clip }), await lit.screenshot({ clip })),
          { message: '다른 픽셀 수', timeout: 3000 },
        )
        .toBe(0)
    })
  }

  test('트리거를 다시 누르면 닫히고, ESC는 닫고 포커스를 트리거로 돌린다', async ({
    page: lit,
    context,
  }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const page of [lit, react]) {
      const trigger = triggerOf(page, 'bottom-start')
      await trigger.click()
      await expect(panelText(page, 'bottom-start')).toBeVisible()
      await trigger.click()
      await expect(trigger).toHaveAttribute('aria-expanded', 'false')

      await trigger.click()
      await page.keyboard.press('Escape')
      await expect(trigger).toHaveAttribute('aria-expanded', 'false')
      await expect(trigger).toBeFocused()
    }
  })

  test('바깥을 누르거나 Tab으로 벗어나면 닫힌다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const page of [lit, react]) {
      const trigger = triggerOf(page, 'bottom-start')
      await trigger.click()
      await page.mouse.click(5, 5)
      await expect(trigger).toHaveAttribute('aria-expanded', 'false')

      await trigger.click()
      await page.keyboard.press('Tab')
      await expect(trigger).toHaveAttribute('aria-expanded', 'false')
      await expect(trigger).toBeFocused()
    }
  })

  test('열린 popover는 toggle 이벤트를 열릴 때와 닫힐 때 한 번씩 알린다', async ({
    page: lit,
    context,
  }) => {
    const react = await context.newPage()
    await open(lit, react)
    await lit.evaluate(() => {
      const events: boolean[] = []
      document
        .querySelector('#popover-bottom-start')
        ?.addEventListener('toggle', event => events.push(!!(event as CustomEvent).detail?.open))
      Object.assign(window, { toggles: events })
    })

    for (const page of [lit, react]) {
      await triggerOf(page, 'bottom-start').click()
      await page.keyboard.press('Escape')
    }

    const toggles = (page: Page) =>
      page.evaluate(() => (window as unknown as { toggles: boolean[] }).toggles)
    expect(await toggles(lit)).toEqual([true, false])
    expect(await toggles(react)).toEqual([true, false])
  })

  test('아래쪽 공간이 모자라면 bottom-start가 위로 뒤집어 열린다', async ({
    page: lit,
    context,
  }) => {
    const react = await context.newPage()
    await open(lit, react)
    await align(lit, react, 'bottom-start', 'center')
    // 트리거 아래 공간이 패널보다 작아지도록 화면 높이를 트리거 바로 아래까지만 남긴다.
    const trigger = await boxOf(triggerOf(lit, 'bottom-start'))
    const height = Math.ceil(trigger.y + trigger.height) + 20
    await Promise.all([lit, react].map(page => page.setViewportSize({ width: 1280, height })))
    await align(lit, react, 'bottom-start', 'nearest')

    for (const page of [lit, react]) await triggerOf(page, 'bottom-start').click()
    await expect(panelText(react, 'bottom-start')).toBeVisible()
    const litText = await boxOf(panelText(lit, 'bottom-start'))
    expect(litText.y).toBeLessThan((await boxOf(triggerOf(lit, 'bottom-start'))).y)
    expect(await boxOf(panelText(react, 'bottom-start'))).toEqual(litText)
  })
})
