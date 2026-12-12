import { expect, test } from '@playwright/test'

import { openPage, recordEvents } from '../support'

test.describe('Slider', () => {
  test.beforeEach(async ({ page }) => {
    await openPage(page, 'slider', { icons: 'blank' })
  })

  const config = async (page: import('@playwright/test').Page) => {
    const host = page.locator('fff-slider').first()
    const read = async (name: string) => Number(await host.getAttribute(name))
    return {
      min: await read('min'),
      max: await read('max'),
      step: await read('step'),
      value: await read('value'),
    }
  }

  test('방향키는 step만큼, Home·End는 양 끝으로 옮기고 값 문구를 갱신한다', async ({ page }) => {
    const { min, max, step, value } = await config(page)
    const slider = page.getByRole('slider', { name: '최대 가격' })
    const format = (amount: number) => `${amount.toLocaleString('ko-KR')}원`

    await slider.focus()
    await expect(slider).toHaveAttribute('aria-valuetext', format(value))

    await page.keyboard.press('ArrowRight')
    await expect(slider).toHaveAttribute('aria-valuetext', format(value + step))

    await page.keyboard.press('ArrowLeft')
    await page.keyboard.press('ArrowLeft')
    await expect(slider).toHaveAttribute('aria-valuetext', format(value - step))

    await page.keyboard.press('End')
    await expect(slider).toHaveAttribute('aria-valuetext', format(max))

    await page.keyboard.press('Home')
    await expect(slider).toHaveAttribute('aria-valuetext', format(min))
  })

  test('옮길 때마다 input으로 값을 알린다', async ({ page }) => {
    const { max, step, value } = await config(page)
    const slider = page.getByRole('slider', { name: '최대 가격' })
    const events = await recordEvents(page, 'fff-slider', 'input')

    await slider.focus()
    await page.keyboard.press('ArrowRight')
    await page.keyboard.press('End')

    expect(await events()).toEqual([{ value: value + step }, { value: max }])
  })
})
