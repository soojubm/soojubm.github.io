import { expect, test } from '@playwright/test'

import { openPage, recordEvents } from '../support'

test.describe('Switch', () => {
  test.beforeEach(async ({ page }) => {
    await openPage(page, 'switch', { icons: 'blank' })
  })

  test('누르거나 Space로 켜고 끄며 change로 알린다', async ({ page }) => {
    const example = page.locator('fff-component-example').first()
    const toggle = example.getByRole('switch', { name: '뉴스레터 받아보기' })
    const events = await recordEvents(page, 'fff-switch', 'change')

    await expect(toggle).not.toBeChecked()
    // 네이티브 input은 레이블 아래에 있어 레이블 글자를 눌러 켠다.
    await example.locator('fff-switch').first().click()
    await expect(toggle).toBeChecked()

    await toggle.focus()
    await page.keyboard.press('Space')
    await expect(toggle).not.toBeChecked()

    expect(await events()).toEqual([{ checked: true }, { checked: false }])
  })

  test('disabled면 바뀌지 않는다', async ({ page }) => {
    const toggle = page
      .locator('fff-component-example')
      .first()
      .getByRole('switch', { name: 'Receive weekly newsletter' })

    await expect(toggle).toBeDisabled()
    await expect(toggle).toBeChecked()
  })
})

test.describe('Checkbox', () => {
  test.beforeEach(async ({ page }) => {
    await openPage(page, 'checkbox', { icons: 'blank' })
  })

  test('그룹이 선택된 값 목록을 change로 알린다', async ({ page }) => {
    const group = page.locator('fff-checkbox-group').first()
    const labels = group.getByText('기본 크기')
    const first = group.getByRole('checkbox').nth(0)
    const events = await recordEvents(page, 'fff-checkbox-group', 'change')

    await labels.nth(0).click()
    await expect(first).toBeChecked()
    await labels.nth(1).click()
    await labels.nth(0).click()
    await expect(first).not.toBeChecked()

    expect(await events()).toEqual([{ values: ['a'] }, { values: ['a', 'b'] }, { values: ['b'] }])
  })
})

test.describe('Radio', () => {
  test.beforeEach(async ({ page }) => {
    await openPage(page, 'radio', { icons: 'blank' })
  })

  test('하나만 선택되고 방향키가 선택을 옮긴다', async ({ page }) => {
    const group = page.getByRole('radiogroup').first()
    const basic = group.getByRole('radio', { name: '베이직 요금제' })
    const premium = group.getByRole('radio', { name: '프리미엄 요금제' })
    const events = await recordEvents(page, 'fff-radio-group', 'change')

    await expect(basic).toBeChecked()
    await group.getByText('프리미엄 요금제').click()
    await expect(premium).toBeChecked()
    await expect(basic).not.toBeChecked()

    await page.keyboard.press('ArrowUp')
    await expect(basic).toBeChecked()
    await expect(basic).toBeFocused()

    expect(await events()).toEqual([{ value: 'premium' }, { value: 'basic' }])
  })
})

test.describe('Toggle Button', () => {
  test.beforeEach(async ({ page }) => {
    await openPage(page, 'toggle-button', { icons: 'blank' })
  })

  test('누를 때마다 pressed가 바뀌고 change로 알린다', async ({ page }) => {
    const like = page
      .locator('fff-component-example')
      .first()
      .getByRole('button', { name: '좋아요' })
    const events = await recordEvents(page, 'fff-toggle-button[value="like"]', 'change')

    await expect(like).toHaveAttribute('aria-pressed', 'false')
    await like.click()
    await expect(like).toHaveAttribute('aria-pressed', 'true')
    await like.click()
    await expect(like).toHaveAttribute('aria-pressed', 'false')

    expect(await events()).toEqual([{ pressed: true }, { pressed: false }])
  })

  test('disabled면 눌리지 않는다', async ({ page }) => {
    await expect(
      page.locator('fff-component-example').first().getByRole('button', { name: '비활성' }),
    ).toBeDisabled()
  })
})

test.describe('Select', () => {
  test.beforeEach(async ({ page }) => {
    await openPage(page, 'select', { icons: 'blank' })
  })

  test('열어서 옵션을 고르면 값이 바뀌고 닫힌다', async ({ page }) => {
    const trigger = page.getByRole('button', { name: '릴리스 채널, Stable' }).first()
    const events = await recordEvents(page, 'fff-select', 'change')

    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await trigger.click()
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')

    await page.getByRole('option', { name: 'Beta' }).click()

    await expect(page.getByRole('button', { name: '릴리스 채널, Beta' }).first()).toBeVisible()
    await expect(page.getByRole('option', { name: 'Beta' })).toBeHidden()
    expect(await events()).toEqual([{ value: 'beta' }])
  })

  test('ESC로 닫고 포커스가 트리거로 돌아간다', async ({ page }) => {
    const trigger = page.getByRole('button', { name: '릴리스 채널, Stable' }).first()

    await trigger.click()
    await expect(page.getByRole('option', { name: 'Beta' })).toBeVisible()

    await page.keyboard.press('Escape')
    await expect(page.getByRole('option', { name: 'Beta' })).toBeHidden()
    await expect(trigger).toBeFocused()
  })
})

test.describe('Menu Item', () => {
  test('방향키로 항목 사이를 옮긴다', async ({ page }) => {
    await openPage(page, 'menu-item', { icons: 'blank' })
    const menu = page.getByRole('menu', { name: '크기 메뉴' })
    const [first, second] = await menu.getByRole('menuitem').all()

    await first.focus()
    await page.keyboard.press('ArrowDown')
    await expect(second).toBeFocused()

    await page.keyboard.press('ArrowUp')
    await expect(first).toBeFocused()
  })
})
