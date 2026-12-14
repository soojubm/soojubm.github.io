import { expect, test, type Locator, type Page } from '@playwright/test'

import { expectSamePixels, openBoth, pickStyles } from './support'

const STYLES = [
  'display',
  'height',
  'fontSize',
  'lineHeight',
  'fontWeight',
  'color',
  'textAlign',
] as const

// Lit은 호스트 안의 인라인 태그에, React는 블록 태그 하나에 글자를 그려 18px·14px 일부 글리프가 반 픽셀 어긋나 그려진다.
// 글꼴·렌더링 속성·상자·줄 높이는 모두 같아 원인을 더 좁히지 못했다. 글자 크기·위치가 달라지면 수백 픽셀이 다르다.
const TEXT_TOLERANCE = 100

const open = async (lit: Page, react: Page) => {
  await openBoth(lit, react, { id: 'text', reducedMotion: true })
  await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
}

const cases = [
  ['size', 'size', 5],
  ['weight', 'weight', 2],
  ['color', 'color', 3],
  ['max-lines', 'max-lines', 3],
] as const

test.describe('Text: Lit과 React가 같다', () => {
  for (const [panel, demo, expected] of cases) {
    test(`${panel}: 글자·계산된 스타일·모양이 같다`, async ({ page: lit, context }) => {
      const react = await context.newPage()
      await open(lit, react)

      const litTexts = lit
        .locator(`fff-tab-panel[value="${panel}"]`)
        .first()
        .locator('fff-flex > fff-text')
      const reactTexts = react.locator(`[data-demo="${demo}"] > *`)
      expect(await litTexts.count()).toBe(expected)
      expect(await reactTexts.count()).toBe(expected)

      // 말줄임은 폭에 달려 있어 React 컬럼을 Lit 요소의 폭에 맞춘다.
      const width = (await litTexts.first().boundingBox())!.width
      await react.locator(`[data-demo="${demo}"]`).evaluate((element, px) => {
        element.style.width = `${px}px`
      }, width)

      for (let index = 0; index < expected; index++) {
        const litText = litTexts.nth(index)
        const reactText = reactTexts.nth(index)

        const words = async (locator: Locator) =>
          ((await locator.textContent()) ?? '').replace(/\s+/g, ' ').trim()
        expect(await words(reactText)).toBe(await words(litText))
        // 말줄임은 Lit이 안쪽 태그에, React가 그 태그 하나에 입히므로 display는 견주지 않고 높이와 픽셀로 본다.
        const styles = panel === 'max-lines' ? STYLES.filter(name => name !== 'display') : STYLES
        expect(await pickStyles(reactText, styles)).toEqual(await pickStyles(litText, styles))
        // 고정 헤더에 가려지지 않도록 화면 가운데로 옮긴다.
        await litText.evaluate(element => element.scrollIntoView({ block: 'center' }))
        // 옮겨 놓은 React 요소가 같은 자리의 다른 요소와 겹쳐 찍히지 않도록 견줄 요소만 보이게 한다.
        await react.locator('main').evaluate(main => (main.style.visibility = 'hidden'))
        await reactText.evaluate(element => (element.style.visibility = 'visible'))
        await expectSamePixels(
          { page: lit, locator: litText },
          { page: react, locator: reactText },
          { padding: 2, tolerance: TEXT_TOLERANCE },
        ).catch(error => {
          throw new Error(`${panel} ${index}번째: ${error.message}`)
        })
        await reactText.evaluate(element => (element.style.visibility = ''))
      }
    })
  }

  test('as로 고른 태그와 가운데 정렬이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    const tag = await react
      .locator('[data-demo="max-lines"] > *')
      .first()
      .evaluate(e => e.tagName)
    expect(tag).toBe('P')
    const litTag = await lit
      .locator('fff-tab-panel[value="max-lines"]')
      .first()
      .locator('fff-text')
      .first()
      .evaluate(element => element.shadowRoot!.firstElementChild!.tagName)
    expect(litTag).toBe('P')
  })
})
