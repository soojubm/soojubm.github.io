import { expect, test } from '@playwright/test'

import { openPage } from '../support'

test.describe('Breadcrumb', () => {
  test('이동 경로의 마지막 항목만 현재 페이지로 표시하고 나머지는 링크다', async ({ page }) => {
    await openPage(page, 'breadcrumb', { icons: 'blank' })
    const trail = page.getByRole('navigation', { name: '이동 경로' })

    await expect(trail.getByRole('link', { name: '홈' })).toHaveAttribute('href', /.+/)
    await expect(trail.getByRole('link', { name: '페이지 이름' })).toHaveAttribute('href', /.+/)

    const current = trail.locator('[aria-current="page"]')
    await expect(current).toHaveCount(1)
    await expect(current).toHaveText('현재 페이지')
    await expect(trail.getByRole('link', { name: '현재 페이지' })).toHaveCount(0)
  })
})
