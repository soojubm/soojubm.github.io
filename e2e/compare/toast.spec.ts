import { expect, test, type Page } from '@playwright/test'

import { differingPixels, openBoth, pickStyles } from './support'

const open = async (lit: Page, react: Page) => {
  await openBoth(lit, react, { id: 'toast', reducedMotion: true })
}

type Box = Record<'x' | 'y' | 'width' | 'height', number>

const STYLES = ['backgroundColor', 'color', 'borderRadius', 'padding', 'minHeight'] as const

const triggerOf = (page: Page) => page.getByRole('button', { name: '토스트 띄우기' })
const toastOf = (page: Page) => page.getByRole('status')

const inset = (box: Box, by: number): Box => ({
  x: box.x + by,
  y: box.y + by,
  width: box.width - by * 2,
  height: box.height - by * 2,
})

// 두 페이지 모두 Playwright 시계가 깔려 있고 실제 시간과 함께 흘러 결과가 흔들린다.
// 시계를 멈춘 뒤 직접 흘려, 표시 시간을 실제 대기 없이 정확히 견준다. 뒤로 간 탭은 더디므로 차례로 앞에 가져온다.
const both = async (lit: Page, react: Page, run: (page: Page) => Promise<unknown>) => {
  for (const page of [lit, react]) {
    await page.bringToFront()
    await page.clock.pauseAt((await page.evaluate(() => Date.now())) + 1000)
    await run(page)
  }
}

test.describe('Toast: Lit과 React가 같다', () => {
  test('띄우기 전에는 접근성 트리에 status가 없다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const page of [lit, react]) await expect(toastOf(page)).toHaveCount(0)
  })

  test('트리거로 띄우면 같은 자리에 같은 모양으로 뜬다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const page of [lit, react]) {
      await triggerOf(page).click()
      await expect(toastOf(page)).toBeVisible()
      await expect(toastOf(page)).toHaveText('저장되었습니다.')
      await page.mouse.move(1, 1)
    }

    expect(await toastOf(react).ariaSnapshot()).toBe(await toastOf(lit).ariaSnapshot())
    const box = (await toastOf(lit).boundingBox())!
    expect(await toastOf(react).boundingBox()).toEqual(box)
    expect(await pickStyles(toastOf(react), STYLES)).toEqual(await pickStyles(toastOf(lit), STYLES))

    // 모서리 바깥에는 Lit 문서 페이지의 배경이 비치므로 안쪽만 견준다.
    const clip = inset(box, 6)
    await expect
      .poll(
        async () =>
          differingPixels(await react.screenshot({ clip }), await lit.screenshot({ clip })),
        { message: '다른 픽셀 수', timeout: 3000 },
      )
      .toBe(0)
  })

  test('표시 시간이 지나면 스스로 사라지고 toggle로 알린다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)
    await lit.evaluate(() => {
      const events: boolean[] = []
      document
        .querySelector('#toast-saved')
        ?.addEventListener('toggle', event => events.push(!!(event as CustomEvent).detail?.open))
      Object.assign(window, { toggles: events })
    })

    await both(lit, react, async page => {
      await triggerOf(page).click()
      await expect(toastOf(page)).toBeVisible()
      // 3초 표시 뒤에 닫힌다.
      await page.clock.runFor(2900)
      await expect(toastOf(page)).toBeVisible()
      await page.clock.runFor(200)
      await expect(toastOf(page)).toHaveCount(0)
    })

    const toggles = (page: Page) =>
      page.evaluate(() => (window as unknown as { toggles: boolean[] }).toggles)
    expect(await toggles(lit)).toEqual([true, false])
    expect(await toggles(react)).toEqual([true, false])
  })

  test('열려 있을 때 다시 누르면 표시 시간이 처음부터 흐른다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    await both(lit, react, async page => {
      await triggerOf(page).click()
      await page.clock.runFor(2000)
      await triggerOf(page).click()
      // 처음 시간으로는 이미 닫혔을 때다.
      await page.clock.runFor(2000)
      await expect(toastOf(page)).toBeVisible()
      await page.clock.runFor(1100)
      await expect(toastOf(page)).toHaveCount(0)
    })
  })

  test('포인터가 올라가 있는 동안은 닫히지 않고, 벗어나면 다시 시간이 흐른다', async ({
    page: lit,
    context,
  }) => {
    const react = await context.newPage()
    await open(lit, react)

    await both(lit, react, async page => {
      await triggerOf(page).click()
      await expect(toastOf(page)).toBeVisible()
      await toastOf(page).hover()
      await page.clock.runFor(3600)
      await expect(toastOf(page)).toBeVisible()

      await page.mouse.move(1, 1)
      await page.clock.runFor(2000)
      await expect(toastOf(page)).toBeVisible()
      await page.clock.runFor(1100)
      await expect(toastOf(page)).toHaveCount(0)
    })
  })

  test('트리거의 aria-expanded는 건드리지 않는다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    await both(lit, react, async page => {
      const before = await triggerOf(page).getAttribute('aria-expanded')
      await triggerOf(page).click()
      await expect(toastOf(page)).toBeVisible()
      expect(await triggerOf(page).getAttribute('aria-expanded')).toBe(before)
    })
  })
})
