import { expect, test } from '@playwright/test'

import { openPage } from '../support'

test.describe('Tab List', () => {
  test.beforeEach(async ({ page }) => {
    await openPage(page, 'tab-list', { icons: 'blank' })
  })

  const dailyTabs = (page: import('@playwright/test').Page) =>
    page.getByRole('tablist').filter({ has: page.getByRole('tab', { name: '일간' }) })

  test('탭을 누르면 그 탭이 선택되고 해당 패널만 보인다', async ({ page }) => {
    const tabs = dailyTabs(page)
    await tabs.getByRole('tab', { name: '주간' }).click()

    await expect(tabs.getByRole('tab', { name: '주간' })).toHaveAttribute('aria-selected', 'true')
    await expect(tabs.getByRole('tab', { name: '일간' })).toHaveAttribute('aria-selected', 'false')
    await expect(page.getByRole('tabpanel', { name: '주간' })).toBeVisible()
    await expect(page.getByRole('tabpanel', { name: '일간' })).toBeHidden()
  })

  test('방향키로 옮기면 선택이 따라오고 끝에서 순환한다', async ({ page }) => {
    const tabs = dailyTabs(page)
    await tabs.getByRole('tab', { name: '일간' }).click()

    await page.keyboard.press('ArrowRight')
    await expect(tabs.getByRole('tab', { name: '주간' })).toHaveAttribute('aria-selected', 'true')

    await page.keyboard.press('ArrowRight')
    await page.keyboard.press('ArrowRight')
    await expect(tabs.getByRole('tab', { name: '일간' })).toHaveAttribute('aria-selected', 'true')

    await page.keyboard.press('ArrowLeft')
    await expect(tabs.getByRole('tab', { name: '월간' })).toHaveAttribute('aria-selected', 'true')
  })

  test('선택된 탭만 Tab 순서에 들어간다', async ({ page }) => {
    const tabs = dailyTabs(page)

    await expect(tabs.getByRole('tab', { name: '일간' })).toHaveAttribute('tabindex', '0')
    await expect(tabs.getByRole('tab', { name: '주간' })).toHaveAttribute('tabindex', '-1')
    await expect(tabs.getByRole('tab', { name: '월간' })).toHaveAttribute('tabindex', '-1')
  })
})
