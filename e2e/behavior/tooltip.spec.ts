import { expect, test } from '@playwright/test'

import { openPage } from '../support'

test.describe('Tooltip', () => {
  test.beforeEach(async ({ page }) => {
    await openPage(page, 'tooltip', { icons: 'blank' })
  })

  const firstTooltip = (page: import('@playwright/test').Page) =>
    page.locator('fff-tooltip').first()

  test('트리거에 올리면 role=tooltip이 보이고 벗어나면 사라진다', async ({ page }) => {
    const tooltip = firstTooltip(page)
    const trigger = tooltip.locator('[slot="trigger"]')
    const content = (await tooltip.getAttribute('content')) ?? ''

    await expect(page.getByRole('tooltip')).toHaveCount(0)

    await trigger.hover()
    await expect(page.getByRole('tooltip')).toHaveText(content)

    await page.mouse.move(5, 5)
    await expect(page.getByRole('tooltip')).toHaveCount(0)
  })

  test('키보드로 포커스를 받아도 보이고 벗어나면 사라진다', async ({ page }) => {
    const trigger = firstTooltip(page).locator('[slot="trigger"]')

    await trigger.focus()
    await expect(page.getByRole('tooltip')).toBeVisible()

    await trigger.blur()
    await expect(page.getByRole('tooltip')).toHaveCount(0)
  })

  test('내용은 트리거의 설명으로도 연결된다', async ({ page }) => {
    const tooltip = firstTooltip(page)
    const content = await tooltip.getAttribute('content')

    await expect(tooltip.locator('[slot="trigger"]')).toHaveAttribute(
      'aria-description',
      content ?? '',
    )
  })
})
