import { expect, test } from '@playwright/test'

import { openPage } from '../support'

test.describe('Toast', () => {
  test('트리거로 띄우면 status로 알리고 잠시 뒤 스스로 사라진다', async ({ page }) => {
    await openPage(page, 'toast', { icons: 'blank' })
    const toast = page.locator('#toast-saved')

    await expect(toast).toHaveAttribute('role', 'status')
    await expect(toast).not.toHaveAttribute('open', '')

    await page.getByRole('button', { name: '토스트 띄우기' }).click()
    await expect(toast).toHaveAttribute('open', '')
    await expect(toast).toContainText('저장되었습니다.')

    await expect(toast).not.toHaveAttribute('open', '', { timeout: 6000 })
  })
})
