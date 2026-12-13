import { expect, test } from '@playwright/test'

import { openPage, recordEvents } from '../support'

test.describe('Sheet', () => {
  test.beforeEach(async ({ page }) => {
    await openPage(page, 'sheet', { icons: 'blank' })
  })

  const trigger = (page: import('@playwright/test').Page) =>
    page.getByRole('button', { name: 'Bottom', exact: true })

  test('트리거로 열면 heading을 이름으로 가진 modal dialog가 된다', async ({ page }) => {
    const sheet = page.locator('#bottom-sheet')
    await expect(sheet).not.toHaveAttribute('open', '')

    await trigger(page).click()

    await expect(sheet).toHaveAttribute('open', '')
    await expect(sheet).toHaveAttribute('role', 'dialog')
    await expect(sheet).toHaveAttribute('aria-modal', 'true')
    await expect(sheet).toHaveAttribute('aria-label', 'Bottom Sheet')
  })

  test('열고 닫을 때 toggle로 알린다', async ({ page }) => {
    const events = await recordEvents(page, '#bottom-sheet', 'toggle')

    await trigger(page).click()
    await expect(page.locator('#bottom-sheet')).toHaveAttribute('open', '')
    await page.keyboard.press('Escape')
    await expect(page.locator('#bottom-sheet')).not.toHaveAttribute('open', '')

    expect(await events()).toEqual([{ open: true }, { open: false }])
  })

  test('ESC로 닫으면 포커스가 트리거로 돌아간다', async ({ page }) => {
    await trigger(page).click()
    await expect(page.locator('#bottom-sheet')).toHaveAttribute('open', '')

    await page.keyboard.press('Escape')

    await expect(page.locator('#bottom-sheet')).not.toHaveAttribute('open', '')
    await expect(trigger(page)).toBeFocused()
  })

  test('backdrop을 누르면 닫힌다', async ({ page }) => {
    const sheet = page.locator('#bottom-sheet')

    await trigger(page).click()
    await expect(sheet).toHaveAttribute('open', '')
    await page.mouse.click(5, 5)
    await expect(sheet).not.toHaveAttribute('open', '')
  })

  test('열면 포커스가 sheet로 들어오고 Tab이 뒤 화면에 닿지 않는다', async ({ page }) => {
    await trigger(page).click()
    await expect(page.locator('#bottom-sheet')).toHaveAttribute('open', '')

    // 포커스가 sheet 안(자기 shadow나 슬롯된 자식)에 있거나 어디에도 없을 때만 뒤 화면에 닿지 않은 것이다.
    const isContained = () =>
      page.evaluate(() => {
        const sheet = document.querySelector('#bottom-sheet')
        const active = document.activeElement
        if (!active || active === document.body) return true

        let node: Node | null = active
        while (node) {
          if (node === sheet) return true
          node = node.parentNode ?? (node as ShadowRoot).host ?? null
        }
        return false
      })

    expect(await isContained()).toBe(true)
    await expect(page.locator('#bottom-sheet')).toBeFocused()

    for (let count = 0; count < 12; count++) {
      await page.keyboard.press('Tab')
      expect(await isContained(), `Tab ${count + 1}번째`).toBe(true)
    }
  })

  test('열려 있는 동안 배경 스크롤을 잠그고 닫으면 푼다', async ({ page }) => {
    const overflow = () => page.evaluate(() => getComputedStyle(document.body).overflow)
    const before = await overflow()

    await trigger(page).click()
    await expect.poll(overflow).toBe('hidden')

    await page.keyboard.press('Escape')
    await expect.poll(overflow).toBe(before)
  })

  test('패널 안의 제목을 눌러도 닫히지 않는다', async ({ page }) => {
    const sheet = page.locator('#bottom-sheet')

    await trigger(page).click()
    await expect(sheet).toHaveAttribute('open', '')
    await sheet.getByRole('heading', { name: 'Bottom Sheet' }).click()

    await expect(sheet).toHaveAttribute('open', '')
  })
})
