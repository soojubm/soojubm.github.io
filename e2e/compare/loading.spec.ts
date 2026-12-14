import { expect, test, type Page } from '@playwright/test'

import { expectSamePixels, openBoth, pickStyles } from './support'

const INDICATOR_STYLES = [
  'width',
  'height',
  'borderTopWidth',
  'borderTopStyle',
  'borderTopColor',
  'borderRightColor',
  'borderRadius',
  'boxSizing',
  'animationDuration',
  'animationTimingFunction',
  'animationIterationCount',
] as const
const HOST_STYLES = ['display', 'flexDirection', 'alignItems', 'gap', 'width', 'height'] as const

const open = async (lit: Page, react: Page) => {
  await openBoth(lit, react, { id: 'loading' })
  await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
}

const litSpinners = (page: Page) => page.locator('fff-component-example fff-spinner')
const reactSpinners = (page: Page) => page.locator('main > div > span')

test.describe('Loading: Lit과 React가 같다', () => {
  for (const [index, name] of ['element', 'section'].entries()) {
    test(`${name}: 이름·계산된 스타일·모양이 같다`, async ({ page: lit, context }) => {
      const react = await context.newPage()
      await open(lit, react)

      const litSpinner = litSpinners(lit).nth(index)
      const reactSpinner = reactSpinners(react).nth(index)
      const litStatus = litSpinner.getByRole('status')
      const reactStatus = reactSpinner.getByRole('status')

      expect(await reactStatus.getAttribute('aria-label')).toBe(
        await litStatus.getAttribute('aria-label'),
      )
      expect(await pickStyles(reactSpinner, HOST_STYLES)).toEqual(
        await pickStyles(litSpinner, HOST_STYLES),
      )
      expect(await pickStyles(reactStatus, INDICATOR_STYLES)).toEqual(
        await pickStyles(litStatus, INDICATOR_STYLES),
      )

      // 보이는 레이블(section)은 보조 기술에 이름이 겹쳐 읽히지 않게 숨긴다.
      const labelOf = (spinner: typeof litSpinner) => spinner.locator('[aria-hidden="true"]')
      expect(await labelOf(reactSpinner).count()).toBe(await labelOf(litSpinner).count())
      if (name === 'section') {
        expect((await labelOf(reactSpinner).textContent())?.trim()).toBe(
          (await labelOf(litSpinner).textContent())?.trim(),
        )
      }

      // 회전은 시작 시각에 따라 달라지므로 모든 애니메이션을 처음 시점에 멈춘 모양을 견준다. shadow root 안의 것은 root마다 따로 잡힌다.
      await Promise.all(
        [lit, react].map(page =>
          page.evaluate(() => {
            const freeze = (root: Document | ShadowRoot) => {
              root.getAnimations().forEach(animation => {
                animation.pause()
                animation.currentTime = 0
              })
              root.querySelectorAll('*').forEach(element => {
                if (element.shadowRoot) freeze(element.shadowRoot)
              })
            }
            freeze(document)
          }),
        ),
      )
      // 옮겨 놓은 React 요소가 같은 자리의 다른 요소와 겹쳐 찍히지 않도록 견줄 요소만 보이게 한다.
      await react.locator('main').evaluate(main => (main.style.visibility = 'hidden'))
      await reactSpinner.evaluate(element => (element.style.visibility = 'visible'))
      await expectSamePixels(
        { page: lit, locator: litSpinner },
        { page: react, locator: reactSpinner },
        { padding: 4 },
      )
    })
  }
})
