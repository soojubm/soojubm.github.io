import { expect, test } from '@playwright/test'

import { openPage, recordEvents } from '../support'

test.describe('Input', () => {
  test('입력할 때마다 input으로 값을 알린다', async ({ page }) => {
    await openPage(page, 'input', { icons: 'blank' })
    const events = await recordEvents(page, 'fff-textfield', 'input')
    const field = page.getByRole('textbox', { name: 'Default' })

    await field.pressSequentially('hi')

    await expect(field).toHaveValue('hi')
    expect(await events()).toEqual([{ value: 'h' }, { value: 'hi' }])
  })
})

test.describe('Textarea', () => {
  test('입력할 때마다 input으로 값을 알린다', async ({ page }) => {
    await openPage(page, 'textarea', { icons: 'blank' })
    const events = await recordEvents(page, 'fff-textarea', 'input')
    const field = page.getByRole('textbox', { name: '자유롭게 적어주세요' })

    await field.pressSequentially('ok')

    await expect(field).toHaveValue('ok')
    expect(await events()).toEqual([{ value: 'o' }, { value: 'ok' }])
  })
})
