import { expect, test, type Page } from '@playwright/test'

import { expectSamePixels, openBoth } from './support'

// 도메인 컴포넌트는 Lit 문서 페이지가 없어, 이 요소들을 이미 쓰는 pricing 페이지를 연 뒤 같은 구성을 직접 만들어 견준다.
const HOST_ID = 'litHost'
const WIDTH = 896

const open = async (lit: Page, react: Page) => {
  await openBoth(lit, react, { id: 'faq', litId: 'pricing', reducedMotion: true, icons: 'box' })
  await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
  await lit.evaluate(
    ([id, width]) => {
      const host = document.createElement('main')
      host.id = id as string
      host.style.cssText = `position:absolute;top:0;left:0;width:${width}px;padding:32px;box-sizing:content-box;background:var(--background-base-color);z-index:9999`
      host.innerHTML = `<div data-demo="faq"><fff-faq-list>
        <fff-faq-item question="요금제는 언제든 바꿀 수 있나요?" heading-level="4"><fff-paragraph>네, 설정에서 언제든 바꿀 수 있고 차액은 일할 계산됩니다.</fff-paragraph><a href="#faq-detail">자세히 보기</a></fff-faq-item>
        <fff-faq-item question="환불은 가능한가요?" heading-level="4" open><fff-paragraph>결제 후 7일 안에는 전액 환불됩니다.</fff-paragraph></fff-faq-item>
        <fff-faq-item question="팀 좌석은 어떻게 추가하나요?" heading-level="4"><fff-paragraph>관리 화면에서 좌석을 추가하면 다음 결제부터 반영됩니다.</fff-paragraph></fff-faq-item>
      </fff-faq-list></div>`
      const events: unknown[] = []
      ;(window as unknown as { events: unknown[] }).events = events
      host
        .querySelector('fff-faq-item')!
        .addEventListener('toggle', event =>
          events.push({ type: 'toggle', detail: (event as CustomEvent).detail }),
        )
      document.body.prepend(host)
    },
    [HOST_ID, WIDTH],
  )
}

const litGroup = (page: Page) => page.locator(`#${HOST_ID} [data-demo="faq"]`)
const reactGroup = (page: Page) => page.locator('[data-demo="faq"]')
const litTrigger = (page: Page, index: number) => litGroup(page).getByRole('button').nth(index)
const reactTrigger = (page: Page, index: number) => reactGroup(page).getByRole('button').nth(index)

const events = (page: Page) =>
  page.evaluate(() => (window as unknown as { events: unknown[] }).events)

const expectSame = async (lit: Page, react: Page) => {
  expect(await reactGroup(react).ariaSnapshot()).toBe(await litGroup(lit).ariaSnapshot())
  await react.locator('main').evaluate(main => (main.style.visibility = 'hidden'))
  await reactGroup(react).evaluate(element => (element.style.visibility = 'visible'))
  await expectSamePixels(
    { page: lit, locator: litGroup(lit) },
    { page: react, locator: reactGroup(react) },
    { padding: 0 },
  )
}

test.describe('FaqItem: Lit과 React가 같다', () => {
  test('접근성 트리와 모양이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    await expectSame(lit, react)
  })

  test('질문을 누르면 펼쳐지고 한 번 더 누르면 접힌다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    await litTrigger(lit, 0).click()
    await reactTrigger(react, 0).click()
    await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
    await expect(litTrigger(lit, 0)).toHaveAttribute('aria-expanded', 'true')
    await expect(reactTrigger(react, 0)).toHaveAttribute('aria-expanded', 'true')
    await expectSame(lit, react)

    await litTrigger(lit, 0).click()
    await reactTrigger(react, 0).click()
    await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
    await expect(reactTrigger(react, 0)).toHaveAttribute('aria-expanded', 'false')
    await expectSame(lit, react)
  })

  test('펼쳐지고 접힐 때마다 toggle로 알린다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const [page, trigger] of [
      [lit, litTrigger],
      [react, reactTrigger],
    ] as const) {
      await trigger(page, 0).click()
      await trigger(page, 0).click()
    }
    const expected = [
      { type: 'toggle', detail: { open: true } },
      { type: 'toggle', detail: { open: false } },
    ]
    expect(await events(lit)).toEqual(expected)
    expect(await events(react)).toEqual(expected)
  })

  test('접힌 답변 안은 Tab 순서에 들어오지 않고 키보드로 펼칠 수 있다', async ({
    page: lit,
    context,
  }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const [page, trigger] of [
      [lit, litTrigger],
      [react, reactTrigger],
    ] as const) {
      await trigger(page, 0).focus()
      await page.keyboard.press('Enter')
      await expect(trigger(page, 0)).toHaveAttribute('aria-expanded', 'true')
      await page.keyboard.press('Space')
      await expect(trigger(page, 0)).toHaveAttribute('aria-expanded', 'false')
      // 다음 Tab은 접힌 답변을 건너뛰고 다음 질문으로 간다.
      await page.keyboard.press('Tab')
      await expect(trigger(page, 1)).toBeFocused()
    }
  })
  test('질문은 답변을 aria-controls로 가리키고, 펼침 아이콘은 이름과 회전이 같다', async ({
    page: lit,
    context,
  }) => {
    const react = await context.newPage()
    await open(lit, react)

    const controlled = (trigger: ReturnType<typeof litTrigger>) =>
      trigger.evaluate(element => {
        const id = element.getAttribute('aria-controls')
        const target = id
          ? (element.getRootNode() as Document | ShadowRoot).getElementById(id)
          : null
        return { linked: Boolean(target), inert: target?.hasAttribute('inert') }
      })
    expect(await controlled(litTrigger(lit, 0))).toEqual({ linked: true, inert: true })
    expect(await controlled(reactTrigger(react, 0))).toEqual({ linked: true, inert: true })
    expect(await controlled(reactTrigger(react, 1))).toEqual({ linked: true, inert: false })

    // icons: 'box'는 아이콘을 빈 상자로 그리므로 이름은 Lit의 name 속성과 React의 mask URL로 견준다.
    const litName = await litTrigger(lit, 0)
      .locator('fff-expand-indicator')
      .evaluate(element => element.shadowRoot!.querySelector('fff-icon')!.getAttribute('name'))
    const reactMask = await reactTrigger(react, 0)
      .locator('i')
      .evaluate(element => element.style.mask)
    expect(litName).toBe('angle-down')
    expect(reactMask).toContain(`/${litName}.svg`)

    // 열린 항목의 아이콘은 180도 돌아 있고, 닫힌 항목은 그대로다.
    const litTransform = (index: number) =>
      litTrigger(lit, index)
        .locator('fff-expand-indicator')
        .evaluate(
          element => getComputedStyle(element.shadowRoot!.querySelector('fff-icon')!).transform,
        )
    const reactTransform = (index: number) =>
      reactTrigger(react, index)
        .locator('i')
        .evaluate(element => getComputedStyle(element.parentElement!).transform)
    expect(await reactTransform(0)).toBe(await litTransform(0))
    expect(await reactTransform(1)).toBe(await litTransform(1))
    expect(await litTransform(1)).not.toBe(await litTransform(0))
  })

  test('좁은 폭에서 질문이 줄바꿈돼도 아이콘과의 간격이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    await lit.locator(`#${HOST_ID}`).evaluate(host => (host.style.width = '180px'))
    await react.locator('main').evaluate(main => (main.style.width = '180px'))
    await expectSame(lit, react)
  })
})
