import { expect, test, type Page } from '@playwright/test'

import { expectSamePixels, openBoth } from './support'

// 도메인 컴포넌트는 Lit 문서 페이지가 없어, 이 요소를 이미 쓰는 checkbox 페이지를 연 뒤 같은 구성을 직접 만들어 견준다.
const HOST_ID = 'litHost'
const WIDTH = 480

const options = [
  { value: 'terms', label: '이용약관 동의 (필수)', required: true },
  { value: 'privacy', label: '개인정보 수집/이용 동의' },
  { value: 'third', label: '개인정보 제3자 제공 동의' },
]

const open = async (lit: Page, react: Page) => {
  await openBoth(lit, react, {
    id: 'terms-agreement',
    litId: 'checkbox',
    reducedMotion: true,
    icons: 'box',
  })
  await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
  await lit.evaluate(
    ([id, width, termsOptions]) => {
      const host = document.createElement('main')
      host.id = id as string
      host.style.cssText = `position:absolute;top:0;left:0;width:${width}px;padding:32px;box-sizing:content-box;background:var(--background-base-color);z-index:9999;display:flex;flex-direction:column;gap:32px`
      host.innerHTML = `
        <div data-demo="terms">
          <fff-terms-agreement name="terms">모두 동의합니다 (선택동의 포함)</fff-terms-agreement>
          <fff-button id="litValidate">검증</fff-button>
        </div>
        <div data-demo="form">
          <fff-form aria-label="가입">
            <fff-terms-agreement name="agreed"></fff-terms-agreement>
            <fff-button type="submit">가입</fff-button>
          </fff-form>
        </div>`
      host
        .querySelectorAll<HTMLElement & { options: unknown }>('fff-terms-agreement')
        .forEach(element => {
          element.options = termsOptions
        })
      const events: unknown[] = []
      Object.assign(window, { events })
      const terms = host.querySelector('[data-demo="terms"] fff-terms-agreement') as HTMLElement & {
        validate(): boolean
      }
      for (const type of ['change', 'validation-change']) {
        terms.addEventListener(type, event =>
          events.push({ type, detail: (event as CustomEvent).detail }),
        )
      }
      host.querySelector('#litValidate')!.addEventListener('click', () => terms.validate())
      host
        .querySelector('fff-form')!
        .addEventListener('submit', event =>
          events.push({ type: 'submit', detail: (event as CustomEvent).detail }),
        )
      document.body.prepend(host)
    },
    [HOST_ID, WIDTH, options] as const,
  )
}

const litGroup = (page: Page, name: string) => page.locator(`#${HOST_ID} [data-demo="${name}"]`)
const reactGroup = (page: Page, name: string) => page.locator(`[data-demo="${name}"]`)
const group = (page: Page, side: 'lit' | 'react', name: string) =>
  side === 'lit' ? litGroup(page, name) : reactGroup(page, name)
// 입력은 시각적으로 숨겨져 있어, 누를 때는 곁의 라벨을 누른다.
const checkbox = (page: Page, side: 'lit' | 'react', name: string, label: string) =>
  group(page, side, name)
    .getByRole('checkbox', { name: label })
    .locator('xpath=following-sibling::label[1]')
const events = (page: Page) =>
  page.evaluate(() => (window as unknown as { events: unknown[] }).events)

const expectSame = async (lit: Page, react: Page, name: string) => {
  expect(await reactGroup(react, name).ariaSnapshot()).toBe(
    await litGroup(lit, name).ariaSnapshot(),
  )
  await react.locator('main').evaluate(main => (main.style.visibility = 'hidden'))
  await reactGroup(react, name).evaluate(element => (element.style.visibility = 'visible'))
  await expectSamePixels(
    { page: lit, locator: litGroup(lit, name) },
    { page: react, locator: reactGroup(react, name) },
    { padding: 0 },
  )
  await react.locator('main').evaluate(main => (main.style.visibility = ''))
}

test.describe('TermsAgreement: Lit과 React가 같다', () => {
  test('처음 모습의 접근성 트리와 화면이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    await expectSame(lit, react, 'terms')
  })

  test('모두 동의를 누르면 전부 선택되고, 하나만 풀면 모두 동의가 부분 선택이 된다', async ({
    page: lit,
    context,
  }) => {
    const react = await context.newPage()
    await open(lit, react)

    await Promise.all(
      (
        [
          [lit, 'lit'],
          [react, 'react'],
        ] as const
      ).map(([page, side]) =>
        checkbox(page, side, 'terms', '모두 동의합니다 (선택동의 포함)').click(),
      ),
    )

    await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
    await expectSame(lit, react, 'terms')

    await Promise.all(
      (
        [
          [lit, 'lit'],
          [react, 'react'],
        ] as const
      ).map(([page, side]) => checkbox(page, side, 'terms', '개인정보 수집/이용 동의').click()),
    )

    await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
    await expectSame(lit, react, 'terms')

    const expected = [
      { type: 'change', detail: { values: ['terms', 'privacy', 'third'] } },
      { type: 'change', detail: { values: ['terms', 'third'] } },
    ]
    expect(await events(lit)).toEqual(expected)
    expect(await events(react)).toEqual(expected)
  })

  test('필수 약관에 동의하지 않고 검증하면 오류를 알리고, 동의하면 거둔다', async ({
    page: lit,
    context,
  }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const [page, side] of [
      [lit, 'lit'],
      [react, 'react'],
    ] as const) {
      await checkbox(page, side, 'terms', '개인정보 수집/이용 동의').click()
      await group(page, side, 'terms').getByRole('button', { name: '검증' }).click()
    }
    await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
    await expect(litGroup(lit, 'terms')).toContainText('필수 약관에 모두 동의해 주세요.')
    await expect(reactGroup(react, 'terms')).toContainText('필수 약관에 모두 동의해 주세요.')
    await expectSame(lit, react, 'terms')

    await Promise.all(
      (
        [
          [lit, 'lit'],
          [react, 'react'],
        ] as const
      ).map(([page, side]) => checkbox(page, side, 'terms', '이용약관 동의 (필수)').click()),
    )

    await expect(litGroup(lit, 'terms')).not.toContainText('필수 약관에 모두 동의해 주세요.')
    await expect(reactGroup(react, 'terms')).not.toContainText('필수 약관에 모두 동의해 주세요.')

    const validations = (page: Page) =>
      events(page).then(list =>
        (list as { type: string; detail: unknown }[]).filter(
          item => item.type === 'validation-change',
        ),
      )
    const expected = [
      {
        type: 'validation-change',
        detail: { valid: false, validationText: '필수 약관에 모두 동의해 주세요.' },
      },
      { type: 'validation-change', detail: { valid: true, validationText: '' } },
    ]
    expect(await validations(lit)).toEqual(expected)
    expect(await validations(react)).toEqual(expected)
  })

  test('폼 안에서는 필수 약관에 동의해야 제출되고 값은 name으로 모인다', async ({
    page: lit,
    context,
  }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const [page, side] of [
      [lit, 'lit'],
      [react, 'react'],
    ] as const) {
      const submit = group(page, side, 'form').getByRole('button', { name: '가입' })
      await checkbox(page, side, 'form', '개인정보 수집/이용 동의').click()
      await submit.click()
      await expect(group(page, side, 'form')).toContainText('필수 약관에 모두 동의해 주세요.')
      await checkbox(page, side, 'form', '이용약관 동의 (필수)').click()
      await submit.click()
    }
    const submitted = (page: Page) =>
      events(page).then(list => (list as { type: string }[]).filter(item => item.type === 'submit'))
    const expected = [{ type: 'submit', detail: { values: { agreed: ['privacy', 'terms'] } } }]
    expect(await submitted(lit)).toEqual(expected)
    expect(await submitted(react)).toEqual(expected)
  })
  test('폼 안의 처음 모습과 기본 문구, 입력의 name이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    await expectSame(lit, react, 'form')
    await expect(checkbox(react, 'react', 'form', '모두 동의합니다.')).toHaveCount(1)

    const names = (page: Page, side: 'lit' | 'react') =>
      group(page, side, 'form')
        .locator('input[type="checkbox"]')
        .evaluateAll(inputs => inputs.map(input => (input as HTMLInputElement).name))
    expect(await names(react, 'react')).toEqual(await names(lit, 'lit'))
    expect(await names(lit, 'lit')).toContain('agreed')
  })

  test('폼에는 약관 전체가 하나로 등록되어 값이 중복되지 않는다', async ({
    page: lit,
    context,
  }) => {
    const react = await context.newPage()
    await open(lit, react)

    for (const [page, side] of [
      [lit, 'lit'],
      [react, 'react'],
    ] as const) {
      await checkbox(page, side, 'form', '모두 동의합니다.').click()
      await group(page, side, 'form').getByRole('button', { name: '가입' }).click()
    }
    const submitted = (page: Page) =>
      events(page).then(list => (list as { type: string }[]).filter(item => item.type === 'submit'))
    const expected = [
      { type: 'submit', detail: { values: { agreed: ['terms', 'privacy', 'third'] } } },
    ]
    expect(await submitted(lit)).toEqual(expected)
    expect(await submitted(react)).toEqual(expected)
  })
})
