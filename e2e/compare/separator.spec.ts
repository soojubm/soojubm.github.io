import { expect, test, type Locator, type Page } from '@playwright/test'

import { expectSamePixels, openBoth, pickStyles } from './support'

// 레이블은 반 픽셀 위치(x .625, y .5)에 그려져 한글 글리프의 안티앨리어싱이 달라진다. 두 화면의 상자·위치는 같고 눈으로 구분되지 않는다.
// 선만 있는 section은 0픽셀이 같다.
const LABEL_TOLERANCE = 200

const open = async (lit: Page, react: Page) => {
  await openBoth(lit, react, { id: 'separator', reducedMotion: true })
  await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
}

const cases = [
  ['element', 0, '또는'],
  ['section', 1, ''],
] as const

test.describe('Separator: Lit과 React가 같다', () => {
  for (const [level, index, label] of cases) {
    test(`${level}: 선·여백·레이블 모양이 같다`, async ({ page: lit, context }) => {
      const react = await context.newPage()
      await open(lit, react)

      const litSeparator = lit.locator('fff-component-example fff-separator').nth(index)
      const reactSeparator = react.locator(`[data-demo="${level}"] > div:nth-child(2)`)
      expect((await litSeparator.textContent())?.trim()).toBe(label)
      expect((await reactSeparator.textContent())?.trim()).toBe(label)

      // 폭은 컬럼이 정하므로 React 쪽을 Lit과 같은 폭에 맞춘다.
      const litBox = (await litSeparator.locator('hr').boundingBox())!
      await react.locator('main').evaluate((main, px) => {
        main.style.width = `${px}px`
      }, litBox.width)

      // 선 둘레에 놓인 자리표시 블록은 견줄 대상이 아니라 두 쪽 모두 숨긴다.
      await lit.addStyleTag({ content: 'fff-ui-placeholder { visibility: hidden; }' })
      await react.addStyleTag({
        content: `[data-demo] > div:not(:nth-child(2)) { visibility: hidden; }`,
      })

      const litLine = litSeparator.locator('hr')
      const reactLine = reactSeparator.locator('hr')
      const lineStyles = ['marginTop', 'marginBottom', 'borderTopWidth', 'borderTopColor'] as const
      expect(await pickStyles(reactLine, lineStyles)).toEqual(await pickStyles(litLine, lineStyles))

      if (label) {
        // 허용치가 레이블 위치·색의 어긋남을 가리지 않도록 상자(선 기준 상대 좌표)와 글자 색은 따로 견준다.
        const relativeBox = async (target: Locator, line: Locator) => {
          const [box, lineBox] = [(await target.boundingBox())!, (await line.boundingBox())!]
          return {
            x: box.x - lineBox.x,
            y: box.y - lineBox.y,
            width: box.width,
            height: box.height,
          }
        }
        expect(await relativeBox(reactSeparator.locator('span').first(), reactLine)).toEqual(
          await relativeBox(litSeparator.locator('fff-caption'), litLine),
        )
        expect(
          await pickStyles(reactSeparator.locator('span > span'), ['color', 'fontSize']),
        ).toEqual(
          await pickStyles(litSeparator.locator('fff-caption fff-text'), ['color', 'fontSize']),
        )
      }

      // Lit 호스트는 display를 정하지 않아 inline이라 상자가 선을 따라가지 않는다. 선의 상자를 기준으로 레이블까지 견준다.
      await expectSamePixels(
        { page: lit, locator: litLine },
        { page: react, locator: reactLine },
        { padding: 16, tolerance: label ? LABEL_TOLERANCE : 0 },
      )
    })
  }
})
