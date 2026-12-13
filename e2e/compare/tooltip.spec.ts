import { expect, test, type Locator, type Page } from '@playwright/test'

import { differingPixels, openBoth, pickStyles } from './support'

const open = async (lit: Page, react: Page) => {
  await openBoth(lit, react, { id: 'tooltip', reducedMotion: true })
}

type Box = Record<'x' | 'y' | 'width' | 'height', number>

const TRIGGERS: [string, (page: Page) => Locator][] = [
  ['정보 설명형', page => page.getByRole('img', { name: '해임건의 요건 도움말' })],
  ['좌측 정렬', page => page.getByRole('button', { name: '좌측 정렬' })],
  ['가운데 정렬', page => page.getByRole('button', { name: '가운데 정렬' })],
  ['우측 정렬', page => page.getByRole('button', { name: '우측 정렬' })],
]

const bubbleOf = (page: Page) => page.getByRole('tooltip')

// 두 트리거를 같은 화면 좌표에 맞춘다. 말풍선은 트리거 좌표에서 놓이므로 데모 전체를 옮긴다.
const align = async (lit: Page, react: Page, target: (page: Page) => Locator) => {
  await Promise.all(
    [lit, react].map(page =>
      target(page).evaluate(element => element.scrollIntoView({ block: 'center' })),
    ),
  )
  await react.locator('main').evaluate(main => {
    main.style.position = ''
    main.style.left = ''
    main.style.top = ''
  })
  const [litBox, reactBox] = await Promise.all(
    [lit, react].map(async page => (await target(page).boundingBox())!),
  )
  await react.locator('main').evaluate(
    (main, delta) => {
      main.style.position = 'relative'
      main.style.left = `${delta.x}px`
      main.style.top = `${delta.y}px`
    },
    { x: litBox.x - reactBox.x, y: litBox.y - reactBox.y },
  )
}

const inset = (box: Box, by: number): Box => ({
  x: box.x + by,
  y: box.y + by,
  width: box.width - by * 2,
  height: box.height - by * 2,
})

const STYLES = ['boxShadow', 'backgroundColor', 'borderRadius', 'padding', 'color'] as const

test.describe('Tooltip: Lit과 React가 같다', () => {
  test('올리기 전에는 말풍선이 없다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const page of [lit, react]) await expect(bubbleOf(page)).toHaveCount(0)
  })

  for (const [name, target] of TRIGGERS) {
    test(`${name}: 같은 자리에 같은 모양으로 뜬다`, async ({ page: lit, context }) => {
      const react = await context.newPage()
      await open(lit, react)
      await align(lit, react, target)

      for (const page of [lit, react]) {
        await target(page).hover()
        await expect(bubbleOf(page)).toBeVisible()
      }

      expect(await bubbleOf(react).ariaSnapshot()).toBe(await bubbleOf(lit).ariaSnapshot())
      const bubble = (await bubbleOf(lit).boundingBox())!
      expect(await bubbleOf(react).boundingBox()).toEqual(bubble)

      // 말풍선 바깥(모서리 포함)에는 Lit 문서 페이지의 배경과 예제 상자 테두리가 비치므로 안쪽만 견주고, 그림자는 계산된 값으로 견준다.
      const clip = inset(bubble, 3)
      await expect
        .poll(
          async () =>
            differingPixels(await react.screenshot({ clip }), await lit.screenshot({ clip })),
          { message: '다른 픽셀 수', timeout: 3000 },
        )
        .toBe(0)
      expect(await pickStyles(bubbleOf(react), STYLES)).toEqual(
        await pickStyles(bubbleOf(lit), STYLES),
      )
    })
  }

  test('내용은 트리거의 설명으로 연결되고, 이름과 같으면 연결하지 않는다', async ({
    page: lit,
    context,
  }) => {
    const react = await context.newPage()
    await open(lit, react)

    const description = (page: Page, target: (page: Page) => Locator) =>
      target(page).getAttribute('aria-description')

    const [, info] = TRIGGERS[0]
    expect(await description(react, info)).toBe(await description(lit, info))
    expect(await description(react, info)).toContain('해임건의')

    const [, button] = TRIGGERS[1]
    await Promise.all([lit, react].map(page => button(page).hover()))
    expect(await description(react, button)).toBe(await description(lit, button))
    expect(await description(react, button)).toBeNull()
  })

  test('키보드 포커스로도 보이고 벗어나면 사라진다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)
    const [, info] = TRIGGERS[0]

    for (const page of [lit, react]) {
      await info(page).focus()
      await expect(bubbleOf(page)).toBeVisible()
      await info(page).blur()
      await expect(bubbleOf(page)).toHaveCount(0)
    }
  })

  test('마우스를 벗어나면 사라진다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)
    const [, info] = TRIGGERS[0]

    for (const page of [lit, react]) {
      await info(page).hover()
      await expect(bubbleOf(page)).toBeVisible()
      await page.mouse.move(1, 1)
      await expect(bubbleOf(page)).toHaveCount(0)
    }
  })
})
