import { expect, test, type Page } from '@playwright/test'

import { differingPixels, openBoth } from './support'

const open = async (lit: Page, react: Page) => {
  await openBoth(lit, react, { id: 'slider', reducedMotion: true })
}

type Box = Record<'x' | 'y' | 'width' | 'height', number>

const sliderOf = (page: Page) => page.getByRole('slider', { name: '최대 가격' })
// 슬라이더 전체(라벨·값·트랙)를 감싸는 요소. Lit은 호스트, React는 루트 div다.
const rootOf = (page: Page, side: 'lit' | 'react') =>
  side === 'lit' ? page.locator('fff-slider') : sliderOf(page).locator('xpath=..')

const grow = (box: Box, by: number): Box => ({
  x: box.x - by,
  y: box.y - by,
  width: box.width + by * 2,
  height: box.height + by * 2,
})

// 두 슬라이더를 같은 화면 좌표에 맞춘다.
const align = async (lit: Page, react: Page) => {
  await Promise.all(
    [lit, react].map((page, index) =>
      rootOf(page, index === 0 ? 'lit' : 'react').evaluate(element =>
        element.scrollIntoView({ block: 'center' }),
      ),
    ),
  )
  await react.locator('main').evaluate(main => {
    main.style.position = ''
    main.style.left = ''
    main.style.top = ''
  })
  const litBox = (await rootOf(lit, 'lit').boundingBox())!
  const reactBox = (await rootOf(react, 'react').boundingBox())!
  await react.locator('main').evaluate(
    (main, delta) => {
      main.style.position = 'relative'
      main.style.left = `${delta.x}px`
      main.style.top = `${delta.y}px`
    },
    { x: litBox.x - reactBox.x, y: litBox.y - reactBox.y },
  )
  return litBox
}

const expectSamePixels = async (lit: Page, react: Page) => {
  const box = await align(lit, react)
  const clip = grow(box, 4)
  await expect
    .poll(
      async () => differingPixels(await react.screenshot({ clip }), await lit.screenshot({ clip })),
      { message: '다른 픽셀 수', timeout: 3000 },
    )
    .toBe(0)
}

// Lit 호스트의 input·change 이벤트를 창에 모은다. React 데모는 같은 모양으로 모은다.
const listen = (lit: Page) =>
  lit.evaluate(() => {
    const events: unknown[] = []
    const host = document.querySelector('fff-slider')!
    for (const type of ['input', 'change']) {
      host.addEventListener(type, event =>
        events.push({ type, value: (event as CustomEvent).detail.value }),
      )
    }
    Object.assign(window, { events })
  })
const events = (page: Page) =>
  page.evaluate(() => (window as unknown as { events: unknown[] }).events)

const valueText = (page: Page) => sliderOf(page).getAttribute('aria-valuetext')
const shown = async (page: Page, side: 'lit' | 'react') =>
  (await rootOf(page, side).locator('output').textContent())?.trim()

test.describe('Slider: Lit과 React가 같다', () => {
  test('접근성 트리·값 문구·모양이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    expect(await sliderOf(react).evaluate(e => e.getAttribute('aria-valuetext'))).toBe('50,000원')
    expect(await valueText(react)).toBe(await valueText(lit))
    expect(await shown(react, 'react')).toBe(await shown(lit, 'lit'))
    for (const attribute of ['min', 'max', 'step', 'name']) {
      expect(await sliderOf(react).getAttribute(attribute)).toBe(
        await sliderOf(lit).getAttribute(attribute),
      )
    }
    expect(await sliderOf(react).inputValue()).toBe(await sliderOf(lit).inputValue())

    await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
    await expectSamePixels(lit, react)
  })

  test('키보드로 포커스하면 손잡이에 포커스 링이 같게 그려진다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const page of [lit, react]) {
      await page.keyboard.press('Tab')
      await sliderOf(page).focus()
      // 마우스 포인터가 올라가 hover 모양이 섞이지 않게 비킨다.
      await page.mouse.move(1, 1)
      await page.keyboard.press('ArrowRight')
      await page.keyboard.press('ArrowLeft')
    }
    await expectSamePixels(lit, react)
  })

  test('방향키는 step만큼, Home·End는 양 끝으로 옮기고 값 문구를 갱신한다', async ({
    page: lit,
    context,
  }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const page of [lit, react]) {
      await sliderOf(page).focus()
      for (const [key, text] of [
        ['ArrowRight', '51,000원'],
        ['ArrowLeft', '50,000원'],
        ['ArrowLeft', '49,000원'],
        ['End', '100,000원'],
        ['Home', '0원'],
      ]) {
        await page.keyboard.press(key)
        await expect(sliderOf(page)).toHaveAttribute('aria-valuetext', text)
      }
    }
  })

  test('옮길 때마다 input으로, 확정할 때 change로 값을 알린다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)
    await listen(lit)

    for (const page of [lit, react]) {
      await sliderOf(page).focus()
      await page.keyboard.press('ArrowRight')
      await page.keyboard.press('End')
    }

    const litEvents = await events(lit)
    expect(litEvents).toEqual([
      { type: 'input', value: 51000 },
      { type: 'change', value: 51000 },
      { type: 'input', value: 100000 },
      { type: 'change', value: 100000 },
    ])
    expect(await events(react)).toEqual(litEvents)
  })

  test('끌어서 옮기면 같은 값에 닿고 모양이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)
    await listen(lit)
    await align(lit, react)

    for (const page of [lit, react]) {
      const box = (await sliderOf(page).boundingBox())!
      // 트랙의 25% 지점을 눌러 끌어 75% 지점에 놓는다.
      await page.mouse.move(box.x + box.width * 0.25, box.y + box.height / 2)
      await page.mouse.down()
      await page.mouse.move(box.x + box.width * 0.75, box.y + box.height / 2, { steps: 5 })
      await page.mouse.up()
    }

    expect(await valueText(react)).toBe(await valueText(lit))
    const litEvents = await events(lit)
    expect(litEvents.length).toBeGreaterThan(1)
    expect(await events(react)).toEqual(litEvents)
    await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
    await expectSamePixels(lit, react)
  })

  test('양 끝과 키보드 포커스의 모양이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const key of ['Home', 'End', 'ArrowLeft']) {
      for (const page of [lit, react]) {
        await sliderOf(page).focus()
        await page.keyboard.press(key)
      }
      await expectSamePixels(lit, react)
    }
  })

  test('라벨을 누르면 슬라이더로 포커스가 간다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const [page, side] of [
      [lit, 'lit'],
      [react, 'react'],
    ] as const) {
      await rootOf(page, side).locator('label').click()
      await expect(sliderOf(page)).toBeFocused()
    }
  })
})
