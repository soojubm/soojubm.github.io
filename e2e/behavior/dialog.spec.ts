import { expect, test } from '@playwright/test'

import { openPage } from '../support'

test.describe('Dialog', () => {
  test.beforeEach(async ({ page }) => {
    await openPage(page, 'dialog', { icons: 'blank' })
  })

  test('트리거로 열면 alertdialog로 보이고 확인 액션이 닫는다', async ({ page }) => {
    await page.getByRole('button', { name: 'Alert', exact: true }).click()

    const dialog = page.locator('#dialog-alert')
    await expect(dialog).toHaveAttribute('open', '')
    await expect(dialog).toHaveAttribute('role', 'alertdialog')
    await expect(dialog).toHaveAttribute('aria-modal', 'true')

    await dialog.getByRole('button', { name: '확인' }).click()
    await expect(dialog).not.toHaveAttribute('open', '')
  })

  test('배경을 눌러도 닫히지 않고 ESC로만 닫힌다', async ({ page }) => {
    await page.getByRole('button', { name: 'Confirm', exact: true }).click()
    const dialog = page.locator('#dialog-confirm')
    await expect(dialog).toHaveAttribute('open', '')

    await page.mouse.click(5, 5)
    await expect(dialog).toHaveAttribute('open', '')

    await page.keyboard.press('Escape')
    await expect(dialog).not.toHaveAttribute('open', '')
  })
})
