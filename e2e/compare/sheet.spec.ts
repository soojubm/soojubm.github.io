import { expect, test, type Page } from '@playwright/test'

import { differingPixels, openBoth } from './support'

const open = async (lit: Page, react: Page) => {
  await openBoth(lit, react, { id: 'sheet', reducedMotion: true })
}

type Box = Record<'x' | 'y' | 'width' | 'height', number>

const PLACEMENTS = ['Top', 'Bottom', 'Left', 'Right']

const triggerOf = (page: Page, placement: string) =>
  page.getByRole('button', { name: placement, exact: true })
const dialogOf = (page: Page, placement: string) =>
  page.getByRole('dialog', { name: `${placement} Sheet` })
const panelOf = (page: Page, placement: string) => dialogOf(page, placement).locator('aside')

const inset = (box: Box, by: number): Box => ({
  x: box.x + by,
  y: box.y + by,
  width: box.width - by * 2,
  height: box.height - by * 2,
})

test.describe('Sheet: Lit과 React가 같다', () => {
  test('닫혀 있으면 접근성 트리에 dialog가 없다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const page of [lit, react]) {
      await expect(page.getByRole('dialog')).toHaveCount(0)
      await expect(page.locator('body')).toHaveCSS('overflow', 'visible')
    }
  })

  for (const placement of PLACEMENTS) {
    test(`${placement}: 같은 자리에 같은 모양으로 열린다`, async ({ page: lit, context }) => {
      const react = await context.newPage()
      await open(lit, react)

      for (const page of [lit, react]) {
        await triggerOf(page, placement).click()
        await expect(dialogOf(page, placement)).toBeVisible()
        await expect(panelOf(page, placement)).toBeVisible()
        await page.mouse.move(1, 1)
      }

      const dialog = dialogOf(react, placement)
      await expect(dialog).toHaveAttribute('aria-modal', 'true')
      await expect(dialogOf(lit, placement)).toHaveAttribute('aria-modal', 'true')

      expect(await dialog.ariaSnapshot()).toBe(await dialogOf(lit, placement).ariaSnapshot())

      const panel = (await panelOf(lit, placement).boundingBox())!
      expect(await panelOf(react, placement).boundingBox()).toEqual(panel)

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

  test('열려 있는 동안 배경 스크롤을 잠그고 닫으면 푼다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const page of [lit, react]) {
      const overflow = () => page.evaluate(() => getComputedStyle(document.body).overflow)
      const before = await overflow()

      await triggerOf(page, 'Bottom').click()
      await expect.poll(overflow).toBe('hidden')
      await page.keyboard.press('Escape')
      await expect.poll(overflow).toBe(before)
    }
  })

  test('ESC로 닫히고 포커스가 트리거로 돌아간다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const page of [lit, react]) {
      await triggerOf(page, 'Bottom').click()
      await expect(dialogOf(page, 'Bottom')).toBeVisible()
      await page.keyboard.press('Escape')
      await expect(page.getByRole('dialog')).toHaveCount(0)
      await expect(triggerOf(page, 'Bottom')).toBeFocused()
    }
  })

  test('배경을 누르거나 닫기 버튼을 누르면 닫힌다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const page of [lit, react]) {
      await triggerOf(page, 'Bottom').click()
      await expect(dialogOf(page, 'Bottom')).toBeVisible()
      await page.mouse.click(5, 5)
      await expect(page.getByRole('dialog')).toHaveCount(0)

      await triggerOf(page, 'Bottom').click()
      await dialogOf(page, 'Bottom').getByRole('button', { name: '닫기' }).click()
      await expect(page.getByRole('dialog')).toHaveCount(0)
      await expect(triggerOf(page, 'Bottom')).toBeFocused()

      // 패널 안의 항목을 누르면 닫히지 않는다.
      await triggerOf(page, 'Bottom').click()
      await dialogOf(page, 'Bottom').getByRole('menuitem', { name: '검색' }).click()
      await expect(dialogOf(page, 'Bottom')).toBeVisible()
    }
  })

  test('열면 포커스가 sheet로 들어오고 Tab이 뒤 화면에 닿지 않는다', async ({
    page: lit,
    context,
  }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const page of [lit, react]) {
      await triggerOf(page, 'Bottom').click()
      await expect(dialogOf(page, 'Bottom')).toBeFocused()

      const dialog = dialogOf(page, 'Bottom')
      // 포커스가 sheet 안(자기 shadow나 슬롯된 자식)에 있거나 어디에도 없을 때만 뒤 화면에 닿지 않은 것이다.
      for (let count = 0; count < 12; count++) {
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

  test('열고 닫을 때 toggle로 알린다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)
    await lit.evaluate(() => {
      const events: boolean[] = []
      document
        .querySelector('#bottom-sheet')
        ?.addEventListener('toggle', event => events.push(!!(event as CustomEvent).detail?.open))
      Object.assign(window, { toggles: events })
    })

    for (const page of [lit, react]) {
      await triggerOf(page, 'Bottom').click()
      await page.keyboard.press('Escape')
    }

    const toggles = (page: Page) =>
      page.evaluate(() => (window as unknown as { toggles: boolean[] }).toggles)
    expect(await toggles(lit)).toEqual([true, false])
    expect(await toggles(react)).toEqual([true, false])
  })

  test('아래로 많이 끌면 닫힌다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const page of [lit, react]) {
      await triggerOf(page, 'Bottom').click()
      await expect(dialogOf(page, 'Bottom')).toBeVisible()
      await dragHandle(page, 0.5)
      await expect(page.getByRole('dialog')).toHaveCount(0)
    }
  })

  // Lit은 패널 shadow 안(제목·드래그 핸들)의 클릭이 host로 재지정돼 배경 클릭으로 읽히고 닫힌다.
  // React는 배경만 닫으므로 비교하지 않고 React 쪽만 확인한다.
  test('React: 조금만 끌거나 제목을 눌러도 닫히지 않는다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    await triggerOf(react, 'Bottom').click()
    await dragHandle(react, 0.1)
    await expect(dialogOf(react, 'Bottom')).toBeVisible()
    await panelOf(react, 'Bottom').getByRole('heading', { name: 'Bottom Sheet' }).click()
    await expect(dialogOf(react, 'Bottom')).toBeVisible()
  })
})

const dragHandle = async (page: Page, ratio: number) => {
  const box = (await panelOf(page, 'Bottom').boundingBox())!
  const handle = { x: box.x + box.width / 2, y: box.y + 2 }
  await page.mouse.move(handle.x, handle.y)
  await page.mouse.down()
  await page.mouse.move(handle.x, handle.y + box.height * ratio, { steps: 4 })
  await page.mouse.up()
}
