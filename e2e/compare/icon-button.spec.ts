import { expect, test, type Locator, type Page } from '@playwright/test'

import { expectSamePixels, focusByKeyboard, openBoth, pickStyles } from './support'

const buttonOf = (page: Page, label: string): Locator =>
  page.getByRole('button', { name: label, exact: true }).first()

// 열려 있는 말풍선의 자리와 크기를 트리거 기준으로 읽는다.
const relativeBox = async (page: Page, label: string) => {
  const trigger = await buttonOf(page, label).boundingBox()
  const bubble = await page.getByRole('tooltip').boundingBox()
  if (!trigger || !bubble) throw new Error('트리거나 말풍선의 위치를 알 수 없습니다.')

  return {
    dx: Math.round((bubble.x - trigger.x) * 100) / 100,
    dy: Math.round((bubble.y - trigger.y) * 100) / 100,
    width: Math.round(bubble.width * 100) / 100,
    height: Math.round(bubble.height * 100) / 100,
  }
}

const STYLE_PROPERTIES = [
  'display',
  'alignItems',
  'justifyContent',
  'boxSizing',
  'width',
  'height',
  'borderTopWidth',
  'borderTopStyle',
  'borderTopColor',
  'borderTopLeftRadius',
  'backgroundColor',
  'boxShadow',
  'color',
  'opacity',
  'cursor',
  'outlineStyle',
  'outlineColor',
  'outlineOffset',
] as const

const CASES = [
  'Primary',
  'Secondary',
  'Tertiary',
  'Elevated',
  'Destructive',
  'medium',
  'small',
  '다음',
  '좋아요',
  '이전',
]

test.describe('IconButton: Lit과 React가 같다', () => {
  for (const label of CASES) {
    test(`${label}: 접근성 이름·스타일·화면이 같다`, async ({ page: lit, context }) => {
      const react = await context.newPage()
      // 아이콘은 글자색으로 채운 칸으로 바꿔, 위치·크기·색까지 픽셀로 견준다.
      await openBoth(lit, react, { id: 'icon-button', icons: 'box' })

      const litButton = buttonOf(lit, label)
      const reactButton = buttonOf(react, label)
      await expect(litButton).toHaveCount(1)
      await expect(reactButton).toHaveCount(1)

      expect(await pickStyles(reactButton, STYLE_PROPERTIES)).toEqual(
        await pickStyles(litButton, STYLE_PROPERTIES),
      )
      expect(await reactButton.isDisabled()).toBe(await litButton.isDisabled())

      await expectSamePixels(
        { page: lit, locator: litButton },
        { page: react, locator: reactButton },
      )
    })
  }
})

test.describe('IconButton 상호작용: Lit과 React가 같다', () => {
  test('hover하면 말풍선이 뜨고 같은 자리에 같은 모양으로 놓인다', async ({
    page: lit,
    context,
  }) => {
    const react = await context.newPage()
    await openBoth(lit, react, { id: 'icon-button' })

    for (const page of [lit, react]) {
      await expect(page.getByRole('tooltip')).toHaveCount(0)
      await buttonOf(page, 'Secondary').hover()
      await expect(page.getByRole('tooltip')).toHaveText('Secondary')
      // fade-in이 끝난 뒤에 잰다.
      await expect(page.getByRole('tooltip')).toHaveCSS('opacity', '1')
    }

    // 페이지 안의 절대 위치는 두 문서가 달라 견줄 수 없다. 트리거에 상대적인 자리와 크기만 견준다.
    const props = ['backgroundColor', 'color', 'borderTopLeftRadius', 'boxShadow', 'position']
    const [litBubble, reactBubble] = [lit, react].map(page => page.getByRole('tooltip'))
    expect(await pickStyles(reactBubble, props)).toEqual(await pickStyles(litBubble, props))

    // Lit은 글자 크기를 안쪽 fff-text가 정한다.
    const textProps = ['fontSize', 'lineHeight', 'fontWeight']
    expect(await pickStyles(reactBubble, textProps)).toEqual(
      await pickStyles(litBubble.locator('fff-text'), textProps),
    )
    expect(await relativeBox(react, 'Secondary')).toEqual(await relativeBox(lit, 'Secondary'))

    for (const page of [lit, react]) {
      await page.mouse.move(5, 5)
      await expect(page.getByRole('tooltip')).toHaveCount(0)
    }
  })

  test('placement에 따라 말풍선이 트리거의 같은 모서리에 맞는다', async ({
    page: lit,
    context,
  }) => {
    const react = await context.newPage()
    await openBoth(lit, react, { id: 'icon-button' })

    // 예제의 첫 버튼들은 bottom이고, Size 탭의 버튼들은 기본값 bottom-start다.
    for (const label of ['Primary', 'medium']) {
      const boxes: unknown[] = []
      for (const page of [lit, react]) {
        await buttonOf(page, label).hover()
        await expect(page.getByRole('tooltip')).toHaveCSS('opacity', '1')
        boxes.push(await relativeBox(page, label))
        await page.mouse.move(5, 5)
        await expect(page.getByRole('tooltip')).toHaveCount(0)
      }
      expect(boxes[1], label).toEqual(boxes[0])
    }
  })

  test('키보드 포커스에서도 말풍선이 뜨고 포커스 링이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await openBoth(lit, react, { id: 'icon-button' })

    for (const page of [lit, react]) {
      await focusByKeyboard(page, buttonOf(page, 'Elevated'))
      await expect(page.getByRole('tooltip')).toBeVisible()
    }

    const props = ['outlineStyle', 'outlineColor', 'outlineOffset']
    expect(await pickStyles(buttonOf(react, 'Elevated'), props)).toEqual(
      await pickStyles(buttonOf(lit, 'Elevated'), props),
    )
  })

  test('이름과 같은 내용은 설명으로 다시 연결하지 않는다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await openBoth(lit, react, { id: 'icon-button' })

    await Promise.all(
      [lit, react].map(page =>
        expect(buttonOf(page, 'Secondary')).not.toHaveAttribute('aria-description', /.+/),
      ),
    )
  })
})
