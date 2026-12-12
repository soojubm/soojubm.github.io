import { expect, test } from '@playwright/test'

import { openPage } from '../support'

test.describe('Popover', () => {
  test.beforeEach(async ({ page }) => {
    await openPage(page, 'popover', { icons: 'blank' })
  })

  const trigger = (page: import('@playwright/test').Page) =>
    page.getByRole('button', { name: 'bottom-start', exact: true })

  test('트리거를 누르면 열리고 aria-expanded가 따라간다', async ({ page }) => {
    const popover = page.locator('#popover-bottom-start')

    await expect(trigger(page)).toHaveAttribute('aria-expanded', 'false')
    await trigger(page).click()
    await expect(popover).toHaveAttribute('open', '')
    await expect(trigger(page)).toHaveAttribute('aria-expanded', 'true')

    await trigger(page).click()
    await expect(popover).not.toHaveAttribute('open', '')
    await expect(trigger(page)).toHaveAttribute('aria-expanded', 'false')
  })

  test('ESC로 닫히고 포커스가 트리거로 돌아간다', async ({ page }) => {
    await trigger(page).click()
    await expect(page.locator('#popover-bottom-start')).toHaveAttribute('open', '')

    await page.keyboard.press('Escape')
    await expect(page.locator('#popover-bottom-start')).not.toHaveAttribute('open', '')
    await expect(trigger(page)).toBeFocused()
  })

  test('바깥을 누르면 닫힌다', async ({ page }) => {
    await trigger(page).click()
    await expect(page.locator('#popover-bottom-start')).toHaveAttribute('open', '')

    await page.mouse.click(5, 5)
    await expect(page.locator('#popover-bottom-start')).not.toHaveAttribute('open', '')
  })

  test('열린 popover는 toggle 이벤트로 알린다', async ({ page }) => {
    await page.evaluate(() => {
      const events: boolean[] = []
      const popover = document.querySelector('#popover-bottom-start')
      popover?.addEventListener('toggle', event =>
        events.push(!!(event as CustomEvent).detail?.open),
      )
      Object.assign(window, { toggleEvents: events })
    })

    await trigger(page).click()
    await page.keyboard.press('Escape')

    const events = await page.evaluate(
      () => (window as unknown as { toggleEvents: boolean[] }).toggleEvents,
    )
    expect(events).toEqual([true, false])
  })
})
