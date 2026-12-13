import { expect, test, type Page } from '@playwright/test'

import { differingPixels, openBoth } from './support'

const open = async (lit: Page, react: Page) => {
  await openBoth(lit, react, { id: 'dialog', reducedMotion: true })
}

type Box = Record<'x' | 'y' | 'width' | 'height', number>

const DIALOGS = [
  { trigger: 'Alert', name: 'Alert Dialog' },
  { trigger: 'Confirm', name: '페이지를 나가시겠어요?' },
]

const triggerOf = (page: Page, name: string) => page.getByRole('button', { name, exact: true })
const dialogOf = (page: Page, name: string) => page.getByRole('alertdialog', { name })

const inset = (box: Box, by: number): Box => ({
  x: box.x + by,
  y: box.y + by,
  width: box.width - by * 2,
  height: box.height - by * 2,
})

test.describe('Dialog: Lit과 React가 같다', () => {
  test('닫혀 있으면 접근성 트리에 alertdialog가 없다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const page of [lit, react]) {
      await expect(page.getByRole('alertdialog')).toHaveCount(0)
      await Promise.all(
        DIALOGS.map(({ trigger }) =>
          expect(triggerOf(page, trigger)).toHaveAttribute('aria-expanded', 'false'),
        ),
      )
    }
  })

  for (const { trigger, name } of DIALOGS) {
    test(`${trigger}: 같은 자리에 같은 모양으로 열린다`, async ({ page: lit, context }) => {
      const react = await context.newPage()
      await open(lit, react)

      for (const page of [lit, react]) {
        await triggerOf(page, trigger).click()
        await expect(dialogOf(page, name)).toBeVisible()
        await expect(triggerOf(page, trigger)).toHaveAttribute('aria-expanded', 'true')
        await page.mouse.move(1, 1)
      }

      expect(await dialogOf(react, name).ariaSnapshot()).toBe(
        await dialogOf(lit, name).ariaSnapshot(),
      )
      await expect(dialogOf(react, name)).toHaveAttribute('aria-modal', 'true')

      const panel = (await dialogOf(lit, name).locator('.panel').boundingBox())!
      const reactPanel = (await dialogOf(react, name).locator('div').nth(1).boundingBox())!
      expect(reactPanel).toEqual(panel)

      // 모서리 바깥에는 뒤 화면이 비치므로 패널 안쪽만 견준다.
      const clip = inset(panel, 12)
      await expect
        .poll(
          async () =>
            differingPixels(await react.screenshot({ clip }), await lit.screenshot({ clip })),
          { message: '다른 픽셀 수', timeout: 3000 },
        )
        .toBe(0)
    })
  }

  test('배경을 눌러도 닫히지 않고 ESC로만 닫힌다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const page of [lit, react]) {
      await triggerOf(page, 'Confirm').click()
      await expect(dialogOf(page, '페이지를 나가시겠어요?')).toBeVisible()

      await page.mouse.click(5, 5)
      await expect(dialogOf(page, '페이지를 나가시겠어요?')).toBeVisible()

      await page.keyboard.press('Escape')
      await expect(page.getByRole('alertdialog')).toHaveCount(0)
      await expect(triggerOf(page, 'Confirm')).toBeFocused()
    }
  })

  test('액션을 누르면 닫히고 포커스가 트리거로 돌아간다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const page of [lit, react]) {
      await triggerOf(page, 'Alert').click()
      await dialogOf(page, 'Alert Dialog').getByRole('button', { name: '확인' }).click()
      await expect(page.getByRole('alertdialog')).toHaveCount(0)
      await expect(triggerOf(page, 'Alert')).toBeFocused()

      await triggerOf(page, 'Confirm').click()
      await dialogOf(page, '페이지를 나가시겠어요?').getByRole('button', { name: '나가기' }).click()
      await expect(page.getByRole('alertdialog')).toHaveCount(0)
    }
  })

  test('열면 포커스가 dialog로 들어오고 Tab이 뒤 화면에 닿지 않는다', async ({
    page: lit,
    context,
  }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const page of [lit, react]) {
      await triggerOf(page, 'Confirm').click()
      const dialog = dialogOf(page, '페이지를 나가시겠어요?')
      await expect(dialog).toBeFocused()

      for (let count = 0; count < 8; count++) {
        await page.keyboard.press('Tab')
        const contained = await dialog.evaluate(host => {
          let node: Node | null = document.activeElement
          if (!node || node === document.body) return true
          while (node) {
            if (node === host) return true
            node = node.parentNode ?? (node as ShadowRoot).host ?? null
          }
          return false
        })
        expect(contained, `Tab ${count + 1}번째`).toBe(true)
      }
    }
  })

  test('열려 있는 동안 배경 스크롤을 잠그고 닫으면 푼다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const page of [lit, react]) {
      const overflow = () => page.evaluate(() => getComputedStyle(document.body).overflow)
      const before = await overflow()

      await triggerOf(page, 'Alert').click()
      await expect.poll(overflow).toBe('hidden')
      await page.keyboard.press('Escape')
      await expect.poll(overflow).toBe(before)
    }
  })

  test('열고 닫을 때 toggle로 알린다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)
    await lit.evaluate(() => {
      const events: boolean[] = []
      document
        .querySelector('#dialog-alert')
        ?.addEventListener('toggle', event => events.push(!!(event as CustomEvent).detail?.open))
      Object.assign(window, { toggles: events })
    })

    for (const page of [lit, react]) {
      await triggerOf(page, 'Alert').click()
      await page.keyboard.press('Escape')
    }

    const toggles = (page: Page) =>
      page.evaluate(() => (window as unknown as { toggles: boolean[] }).toggles)
    expect(await toggles(lit)).toEqual([true, false])
    expect(await toggles(react)).toEqual([true, false])
  })
})
