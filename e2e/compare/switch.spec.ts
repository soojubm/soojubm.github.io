import { expect, test, type Locator, type Page } from '@playwright/test'

import { expectSamePixels, focusByKeyboard, openBoth, pickStyles } from './support'

type Side = 'lit' | 'react'

const open = async (lit: Page, react: Page) => {
  await openBoth(lit, react, { id: 'switch', reducedMotion: true })
  await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
  // 두 스위치의 폭은 컬럼이 정하므로 React 쪽을 Lit과 같은 폭에 맞춘다.
  const width = (await rootOf(lit, 'lit', 0).boundingBox())!.width
  await react.locator('main').evaluate((main, px) => (main.style.width = `${px}px`), width)
}

// Lit 문서 페이지는 다른 곳에도 같은 이름의 스위치가 있어 첫 예제 안으로 범위를 좁힌다.
const rootOf = (page: Page, side: Side, index: number): Locator =>
  side === 'lit'
    ? page.locator('fff-component-example fff-switch').nth(index)
    : page.locator('main > div').nth(index)
const inputOf = (page: Page, side: Side, index: number) =>
  rootOf(page, side, index).getByRole('switch')
// 입력이 레이블 위를 투명하게 덮어 눌림을 받으므로 입력을 누른다. 고정 헤더에 가려지지 않게 가운데로 옮긴다.
const press = async (page: Page, side: Side, index: number, options?: { force?: boolean }) => {
  await rootOf(page, side, index).evaluate(element => element.scrollIntoView({ block: 'center' }))
  await inputOf(page, side, index).click(options)
}

const sides = (lit: Page, react: Page) =>
  [
    [lit, 'lit'],
    [react, 'react'],
  ] as const

test.describe('Switch: Lit과 React가 같다', () => {
  test('접근성 상태와 켜짐·꺼짐·비활성 모양이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const index of [0, 1]) {
      expect(await inputOf(react, 'react', index).isChecked()).toBe(
        await inputOf(lit, 'lit', index).isChecked(),
      )
      expect(await inputOf(react, 'react', index).isDisabled()).toBe(
        await inputOf(lit, 'lit', index).isDisabled(),
      )
      expect(await inputOf(react, 'react', index).getAttribute('name')).toBe(
        await inputOf(lit, 'lit', index).getAttribute('name'),
      )

      const styles = ['display', 'height', 'position'] as const
      expect(await pickStyles(rootOf(react, 'react', index), styles)).toEqual(
        await pickStyles(rootOf(lit, 'lit', index), styles),
      )
      await expectSamePixels(
        { page: lit, locator: rootOf(lit, 'lit', index) },
        { page: react, locator: rootOf(react, 'react', index) },
        { padding: 4 },
      )
    }
  })

  test('누르면 켜지고 change로 checked를 알린다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)
    await lit.evaluate(() => {
      const events: unknown[] = []
      document
        .querySelector('fff-component-example fff-switch')!
        .addEventListener('change', event => events.push((event as CustomEvent).detail))
      Object.assign(window, { events })
    })
    const read = (page: Page) =>
      page.evaluate(() => (window as unknown as { events: unknown[] }).events)

    for (const [page, side] of sides(lit, react)) {
      await press(page, side, 0)
      await expect(inputOf(page, side, 0)).toBeChecked()
    }
    await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
    await expectSamePixels(
      { page: lit, locator: rootOf(lit, 'lit', 0) },
      { page: react, locator: rootOf(react, 'react', 0) },
      { padding: 4 },
    )

    for (const [page, side] of sides(lit, react)) {
      await press(page, side, 0)
      await expect(inputOf(page, side, 0)).not.toBeChecked()
    }
    expect(await read(lit)).toEqual([{ checked: true }, { checked: false }])
    expect(await read(react)).toEqual([{ checked: true }, { checked: false }])
  })

  test('Space로 켜고 포커스 링이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const [page, side] of sides(lit, react)) {
      await focusByKeyboard(page, inputOf(page, side, 0))
      await page.keyboard.press('Space')
      await expect(inputOf(page, side, 0)).toBeChecked()
    }
    await expectSamePixels(
      { page: lit, locator: rootOf(lit, 'lit', 0) },
      { page: react, locator: rootOf(react, 'react', 0) },
      { padding: 6 },
    )
  })

  test('비활성 스위치는 눌러도 바뀌지 않는다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const [page, side] of sides(lit, react)) {
      await press(page, side, 1, { force: true })
      await expect(inputOf(page, side, 1)).toBeChecked()
    }
  })
})
