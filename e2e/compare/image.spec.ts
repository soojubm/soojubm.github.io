import { expect, test, type Locator, type Page } from '@playwright/test'

import { expectSamePixels, focusByKeyboard, openBoth } from './support'

const open = async (lit: Page, react: Page) => {
  await openBoth(lit, react, { id: 'image', reducedMotion: true, icons: 'box' })
  await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
  // 폭은 예제 영역이 정하므로 React 쪽을 Lit과 같은 폭에 맞춘다.
  const grid = lit.locator('fff-component-example fff-grid')
  const width = (await grid.boundingBox())!.width
  await react.locator('main').evaluate((main, px) => (main.style.width = `${px}px`), width)
  // 이미지를 모두 읽은 뒤에 견준다.
  await expect
    .poll(() =>
      lit
        .locator('fff-image img')
        .evaluateAll(images => images.every(image => (image as HTMLImageElement).complete)),
    )
    .toBe(true)
  await expect
    .poll(() =>
      react
        .locator('img')
        .evaluateAll(images => images.every(image => (image as HTMLImageElement).complete)),
    )
    .toBe(true)
}

const litImages = (page: Page) => page.locator('fff-component-example fff-image')
const reactRatios = (page: Page) => page.locator('[data-demo="ratios"] figure')
const litCaption = (page: Page) =>
  page.locator('fff-component-section[heading="Caption"] fff-image')
const reactCaption = (page: Page) => page.locator('[data-demo="caption"] figure')

// 옮겨 놓은 React 요소가 같은 자리의 다른 요소와 겹쳐 찍히지 않도록 견줄 요소만 보이게 한다.
const compare = async (lit: Page, react: Page, litTarget: Locator, reactTarget: Locator) => {
  await litTarget.evaluate(element => element.scrollIntoView({ block: 'center' }))
  await react.locator('main').evaluate(main => (main.style.visibility = 'hidden'))
  await reactTarget.evaluate(element => (element.style.visibility = 'visible'))
  await expectSamePixels(
    { page: lit, locator: litTarget },
    { page: react, locator: reactTarget },
    { padding: 6 },
  )
  await react.locator('main').evaluate(main => (main.style.visibility = ''))
  await reactTarget.evaluate(element => (element.style.visibility = ''))
}

test.describe('Image: Lit과 React가 같다', () => {
  for (const [index, ratio] of ['1:1', '4:3', '16:9', 'full'].entries()) {
    test(`${ratio}: 접근성 트리와 모양이 같다`, async ({ page: lit, context }) => {
      const react = await context.newPage()
      await open(lit, react)

      expect(await reactRatios(react).nth(index).ariaSnapshot()).toBe(
        await litImages(lit).nth(index).ariaSnapshot(),
      )
      await compare(lit, react, litImages(lit).nth(index), reactRatios(react).nth(index))
    })
  }

  test('캡션이 이미지 아래에 붙고 같은 모양이다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    // 캡션 예제는 비율 예제와 폭이 달라 React 쪽을 그 폭에 다시 맞춘다.
    const width = (await litCaption(lit).boundingBox())!.width
    await react.locator('main').evaluate((main, px) => (main.style.width = `${px}px`), width)
    expect(await reactCaption(react).ariaSnapshot()).toBe(await litCaption(lit).ariaSnapshot())
    await compare(lit, react, litCaption(lit), reactCaption(react))
  })

  test('링크로 감싼 이미지는 hover에서 테두리가 나타난다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    const litLink = litImages(lit).nth(1).locator('a')
    const reactLink = reactRatios(react).nth(1).locator('a')
    expect(await reactLink.getAttribute('href')).toBe(await litLink.getAttribute('href'))

    // 옮겨 찍으면 hover가 풀리므로 이미지 테두리의 계산값으로 견준다.
    const border = (link: Locator) =>
      link.locator('> div').evaluate(wrapper => {
        const style = getComputedStyle(wrapper)
        return `${style.borderTopWidth} ${style.borderTopStyle} ${style.borderTopColor}`
      })
    const before = await border(litLink)
    expect(await border(reactLink)).toBe(before)

    await litLink.hover()
    await reactLink.hover()
    const after = await border(litLink)
    expect(after).not.toBe(before)
    await expect.poll(() => border(reactLink)).toBe(after)
  })

  test('링크로 감싼 이미지의 키보드 포커스 링이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    const litLink = litImages(lit).nth(1).locator('a')
    const reactLink = reactRatios(react).nth(1).locator('a')
    await focusByKeyboard(lit, litLink)
    await focusByKeyboard(react, reactLink)

    // 포커스 뒤 Lit 쪽 레이아웃이 달라져 픽셀로는 견줄 수 없으므로 링의 계산값을 견준다.
    const ring = (link: Locator) =>
      link.evaluate(element => {
        const style = getComputedStyle(element)
        return [
          style.outlineStyle,
          style.outlineWidth,
          style.outlineColor,
          style.outlineOffset,
          style.borderRadius,
        ].join(' ')
      })
    const litRing = await ring(litLink)
    expect(litRing).not.toContain('none')
    expect(await ring(reactLink)).toBe(litRing)
  })

  test('주소가 없거나 읽지 못하면 같은 대체 이미지를 보이고 기본 비율이 같다', async ({
    page: lit,
    context,
  }) => {
    const react = await context.newPage()
    await open(lit, react)

    const litResult = await lit.evaluate(async () => {
      const make = async (attributes: Record<string, string>) => {
        const image = document.createElement('fff-image')
        Object.entries(attributes).forEach(([name, value]) => image.setAttribute(name, value))
        document.body.append(image)
        await (image as HTMLElement & { updateComplete: Promise<boolean> }).updateComplete
        return image
      }
      const missing = await make({ alt: '없는 이미지' })
      const broken = await make({ src: '/nope.png', alt: '깨진 이미지' })
      // 읽기에 실패하면 error 뒤에 대체 이미지로 바뀐다.
      await new Promise(resolve => setTimeout(resolve, 500))
      const read = (image: Element) => ({
        src: image.shadowRoot!.querySelector('img')!.src,
        ratio: getComputedStyle(image.shadowRoot!.querySelector('.image-wrapper')!).aspectRatio,
      })
      return { missing: read(missing), broken: read(broken) }
    })
    const read = (demo: string) =>
      react.locator(`[data-demo="${demo}"]`).evaluate(element => ({
        src: element.querySelector('img')!.src,
        ratio: getComputedStyle(element.querySelector('figure > div')!).aspectRatio,
      }))
    await expect.poll(() => read('broken')).toEqual(litResult.broken)

    expect(litResult.missing.src).toContain('data:image/svg+xml')
    expect(litResult.missing.ratio).toBe('16 / 9')
    expect(await read('missing')).toEqual(litResult.missing)
  })
})
