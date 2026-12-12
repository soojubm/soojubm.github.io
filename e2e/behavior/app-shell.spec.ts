import { expect, test } from '@playwright/test'

import { openPage } from '../support'

// 모든 문서 페이지가 공유하는 셸(사이드바·검색·코드 블록)의 동작. 한 페이지에서만 확인한다.
test.describe('App shell', () => {
  test.beforeEach(async ({ page }) => {
    await openPage(page, 'button', { icons: 'blank' })
  })

  test('전체메뉴 버튼이 사이드바를 열고 닫으며 aria-expanded를 맞춘다', async ({ page }) => {
    const sidebar = page.locator('fff-sidebar')
    const menu = page.getByRole('button', { name: '전체메뉴' })

    await expect(sidebar).toHaveAttribute('open', '')
    await expect(menu).toHaveAttribute('aria-expanded', 'true')

    await menu.click()
    await expect(sidebar).not.toHaveAttribute('open', '')
    await expect(menu).toHaveAttribute('aria-expanded', 'false')

    await menu.click()
    await expect(sidebar).toHaveAttribute('open', '')
    await expect(menu).toHaveAttribute('aria-expanded', 'true')
  })

  test('검색 버튼이 검색창을 열고 ESC로 닫는다', async ({ page }) => {
    await expect(page.getByRole('searchbox')).toHaveCount(0)

    await page.getByRole('button', { name: '검색' }).click()
    await expect(page.getByRole('searchbox')).toBeVisible()

    await page.keyboard.press('Escape')
    await expect(page.getByRole('searchbox')).toBeHidden()
  })

  test('복사 버튼이 예제 코드를 클립보드에 담고 복사됨으로 알린다', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write'])
    const copy = page.getByRole('button', { name: '복사', exact: true }).first()

    await copy.click()

    await expect(page.getByRole('button', { name: '복사됨' }).first()).toBeVisible()
    const copied = await page.evaluate(() => navigator.clipboard.readText())
    expect(copied.startsWith('<fff-')).toBe(true)
  })
})
