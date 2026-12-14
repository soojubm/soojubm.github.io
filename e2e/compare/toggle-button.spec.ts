import { expect, test, type Page } from '@playwright/test'

import { expectSamePixels, focusByKeyboard, openBoth, pickStyles } from './support'

const STYLES = [
  'display',
  'width',
  'height',
  'padding',
  'border',
  'borderRadius',
  'backgroundColor',
  'color',
  'fontSize',
  'fontWeight',
  'gap',
  'opacity',
] as const

const open = async (lit: Page, react: Page) => {
  await openBoth(lit, react, { id: 'toggle-button', reducedMotion: true, icons: 'box' })
  await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
}

const labels = ['북마크', '좋아요', '알림', '비활성']
const litButton = (page: Page, label: string) =>
  page
    .locator('fff-component-example fff-toggle-button')
    .filter({ hasText: label })
    .locator('button')
const reactButton = (page: Page, label: string) =>
  page.getByRole('button', { name: label, exact: true })

test.describe('ToggleButton: Lit과 React가 같다', () => {
  test('접근성 상태·계산된 스타일·모양이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const label of labels) {
      const litTarget = litButton(lit, label)
      const reactTarget = reactButton(react, label)

      expect(await reactTarget.getAttribute('aria-pressed')).toBe(
        await litTarget.getAttribute('aria-pressed'),
      )
      expect(await reactTarget.isDisabled()).toBe(await litTarget.isDisabled())
      expect(await pickStyles(reactTarget, STYLES)).toEqual(await pickStyles(litTarget, STYLES))
      await expectSamePixels(
        { page: lit, locator: litTarget },
        { page: react, locator: reactTarget },
        { padding: 3 },
      )
    }
  })

  test('누를 때마다 눌림이 뒤집히고 change로 알린다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)
    await lit.evaluate(() => {
      const events: unknown[] = []
      document
        .querySelectorAll('fff-component-example fff-toggle-button')
        .forEach(host =>
          host.addEventListener('change', event =>
            events.push({ value: host.getAttribute('value'), ...(event as CustomEvent).detail }),
          ),
        )
      Object.assign(window, { events })
    })
    const read = (page: Page) =>
      page.evaluate(() => (window as unknown as { events: unknown[] }).events)

    for (const page of [lit, react]) {
      const target = page === lit ? litButton(page, '좋아요') : reactButton(page, '좋아요')
      const bookmark = page === lit ? litButton(page, '북마크') : reactButton(page, '북마크')
      await target.click()
      await expect(target).toHaveAttribute('aria-pressed', 'true')
      await bookmark.click()
      await expect(bookmark).toHaveAttribute('aria-pressed', 'false')
    }
    await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
    await expectSamePixels(
      { page: lit, locator: litButton(lit, '좋아요') },
      { page: react, locator: reactButton(react, '좋아요') },
      { padding: 3 },
    )

    const litEvents = await read(lit)
    expect(litEvents).toEqual([
      { value: 'like', pressed: true },
      { value: 'bookmark', pressed: false },
    ])
    expect(await read(react)).toEqual(litEvents)
  })

  test('비활성 버튼은 눌러도 알리지 않는다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)
    await lit.evaluate(() => {
      const events: unknown[] = []
      document
        .querySelectorAll('fff-component-example fff-toggle-button')
        .forEach(host =>
          host.addEventListener('change', event =>
            events.push({ value: host.getAttribute('value'), ...(event as CustomEvent).detail }),
          ),
        )
      Object.assign(window, { events })
    })

    for (const [page, target] of [
      [lit, litButton(lit, '비활성')],
      [react, reactButton(react, '비활성')],
    ] as const) {
      await target.click({ force: true })
      await expect(target).toHaveAttribute('aria-pressed', 'false')
      const events = await page.evaluate(() => (window as unknown as { events: unknown[] }).events)
      expect(events).toEqual([])
    }
  })

  test('키보드 포커스 링이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const page of [lit, react]) {
      const target = page === lit ? litButton(page, '알림') : reactButton(page, '알림')
      await focusByKeyboard(page, target)
    }
    await expectSamePixels(
      { page: lit, locator: litButton(lit, '알림') },
      { page: react, locator: reactButton(react, '알림') },
      { padding: 6 },
    )
  })
})
