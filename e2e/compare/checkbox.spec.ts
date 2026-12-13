import { expect, test, type Locator, type Page } from '@playwright/test'

import { expectSamePixels, focusByKeyboard, openBoth, pickStyles } from './support'

// 입력은 화면에서 숨겨져 있어, 역할과 이름으로 찾은 입력 바로 뒤의 라벨을 그 컨트롤의 표면으로 본다.
const inputOf = (page: Page, label: string, index = 0): Locator =>
  page.getByRole('checkbox', { name: label, exact: true }).nth(index)

const labelOf = (page: Page, label: string, index = 0): Locator =>
  inputOf(page, label, index).locator('xpath=following-sibling::label[1]')

const indicatorOf = (page: Page, label: string, index = 0): Locator =>
  labelOf(page, label, index).locator('span').first()

const LABEL_PROPERTIES = [
  'display',
  'alignItems',
  'height',
  'gap',
  'opacity',
  'cursor',
  'fontSize',
  'fontWeight',
  'lineHeight',
  'color',
] as const

const INDICATOR_PROPERTIES = [
  'display',
  'width',
  'height',
  'boxSizing',
  'borderTopWidth',
  'borderTopStyle',
  'borderTopColor',
  'borderTopLeftRadius',
  'backgroundColor',
  'cursor',
  'userSelect',
  'outlineStyle',
  'outlineColor',
  'outlineOffset',
] as const

// ::after는 체크 표시와 부분 선택 막대를 그린다.
const pickAfter = (locator: Locator) =>
  locator.evaluate(element => {
    const style = getComputedStyle(element, '::after')
    return Object.fromEntries(
      [
        'width',
        'height',
        'left',
        'top',
        'transform',
        'backgroundColor',
        'borderLeftWidth',
        'borderBottomWidth',
        'borderLeftColor',
        'display',
      ].map(name => [name, style[name as keyof CSSStyleDeclaration]]),
    )
  })

// 문서 페이지의 예제 라벨(이름, 같은 이름 중 몇 번째인지).
const CASES: [string, number][] = [
  ['기본 크기', 0],
  ['기본 크기', 1],
  ['large 크기', 0],
  ['로그인 상태 유지', 0],
  ['Unchecked', 0],
  ['Checked', 0],
  ['Disabled', 0],
  ['Disabled checked', 0],
  ['Indeterminate', 0],
]

test.describe('Checkbox: Lit과 React가 같다', () => {
  for (const [label, index] of CASES) {
    test(`${label} #${index}: 접근성 상태·스타일·화면이 같다`, async ({ page: lit, context }) => {
      const react = await context.newPage()
      await openBoth(lit, react, { id: 'checkbox', reducedMotion: true })

      const [litInput, reactInput] = [lit, react].map(page => inputOf(page, label, index))
      await expect(litInput).toHaveCount(1)
      await expect(reactInput).toHaveCount(1)

      const state = (input: Locator) =>
        input.evaluate((element: HTMLInputElement) => ({
          checked: element.checked,
          indeterminate: element.indeterminate,
          disabled: element.disabled,
        }))
      expect(await state(reactInput)).toEqual(await state(litInput))

      expect(await pickStyles(labelOf(react, label, index), LABEL_PROPERTIES)).toEqual(
        await pickStyles(labelOf(lit, label, index), LABEL_PROPERTIES),
      )
      expect(await pickStyles(indicatorOf(react, label, index), INDICATOR_PROPERTIES)).toEqual(
        await pickStyles(indicatorOf(lit, label, index), INDICATOR_PROPERTIES),
      )
      expect(await pickAfter(indicatorOf(react, label, index))).toEqual(
        await pickAfter(indicatorOf(lit, label, index)),
      )

      // 라벨은 컨테이너 폭만큼 늘어나므로, 상자와 글자가 들어가는 폭만 찍는다.
      await expectSamePixels(
        { page: lit, locator: labelOf(lit, label, index) },
        { page: react, locator: labelOf(react, label, index) },
        { width: 160 },
      )
    })
  }
})

test.describe('Checkbox 상호작용: Lit과 React가 같다', () => {
  test('누르면 선택되고 change가 {checked}를 싣는다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await openBoth(lit, react, { id: 'checkbox', reducedMotion: true })

    await lit.evaluate(() => {
      const events: unknown[] = []
      document
        .querySelector('fff-checkbox[name="remember"]')
        ?.addEventListener('change', event => events.push((event as CustomEvent).detail))
      Object.assign(window, { recorded: events })
    })

    for (const page of [lit, react]) {
      await labelOf(page, '로그인 상태 유지').click()
      await expect(inputOf(page, '로그인 상태 유지')).toBeChecked()
    }

    const recorded = (page: Page) =>
      page.evaluate(() => (window as unknown as { recorded: unknown[] }).recorded)
    expect(await recorded(react)).toEqual([{ checked: true }])
    expect(await recorded(lit)).toEqual([{ checked: true }])

    expect(await pickStyles(indicatorOf(react, '로그인 상태 유지'), ['borderTopColor'])).toEqual(
      await pickStyles(indicatorOf(lit, '로그인 상태 유지'), ['borderTopColor']),
    )
    expect(await pickAfter(indicatorOf(react, '로그인 상태 유지'))).toEqual(
      await pickAfter(indicatorOf(lit, '로그인 상태 유지')),
    )
    await expectSamePixels(
      { page: lit, locator: labelOf(lit, '로그인 상태 유지') },
      { page: react, locator: labelOf(react, '로그인 상태 유지') },
      { width: 160 },
    )
  })

  test('Space로 켜고 끄며 키보드 포커스에서 포커스 링이 보인다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await openBoth(lit, react, { id: 'checkbox', reducedMotion: true })

    for (const page of [lit, react]) {
      await focusByKeyboard(page, inputOf(page, '로그인 상태 유지'))
      await page.keyboard.press('Space')
      await expect(inputOf(page, '로그인 상태 유지')).toBeChecked()
    }

    const litStyle = await pickStyles(indicatorOf(lit, '로그인 상태 유지'), INDICATOR_PROPERTIES)
    expect(litStyle.outlineStyle).not.toBe('none')
    expect(await pickStyles(indicatorOf(react, '로그인 상태 유지'), INDICATOR_PROPERTIES)).toEqual(
      litStyle,
    )

    for (const page of [lit, react]) {
      await page.keyboard.press('Space')
      await expect(inputOf(page, '로그인 상태 유지')).not.toBeChecked()
    }
  })

  test('그룹은 누를 때마다 선택을 쌓고 change가 {values}를 싣는다', async ({
    page: lit,
    context,
  }) => {
    const react = await context.newPage()
    await openBoth(lit, react, { id: 'checkbox', reducedMotion: true })

    await lit.evaluate(() => {
      const events: unknown[] = []
      document
        .querySelector('fff-checkbox-group')
        ?.addEventListener('change', event => events.push((event as CustomEvent).detail))
      Object.assign(window, { recorded: events })
    })

    // 같은 이름의 두 옵션을 차례로 켜고, 처음 것을 다시 꺼서 선택 순서를 본다.
    for (const page of [lit, react]) {
      await labelOf(page, '기본 크기', 0).click()
      await labelOf(page, '기본 크기', 1).click()
      await labelOf(page, '기본 크기', 0).click()
    }

    const recorded = (page: Page) =>
      page.evaluate(() => (window as unknown as { recorded: unknown[] }).recorded)
    const litEvents = await recorded(lit)
    expect(litEvents).toEqual([{ values: ['a'] }, { values: ['a', 'b'] }, { values: ['b'] }])
    expect(await recorded(react)).toEqual(litEvents)
  })

  test('부분 선택은 눌리면 풀리고 선택된다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await openBoth(lit, react, { id: 'checkbox', reducedMotion: true })

    for (const page of [lit, react]) {
      await expect(inputOf(page, 'Indeterminate')).toHaveJSProperty('indeterminate', true)
      await labelOf(page, 'Indeterminate').click()
      await expect(inputOf(page, 'Indeterminate')).toHaveJSProperty('indeterminate', false)
      await expect(inputOf(page, 'Indeterminate')).toBeChecked()
    }

    expect(await pickAfter(indicatorOf(react, 'Indeterminate'))).toEqual(
      await pickAfter(indicatorOf(lit, 'Indeterminate')),
    )
  })

  test('disabled는 눌러도 바뀌지 않는다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await openBoth(lit, react, { id: 'checkbox', reducedMotion: true })

    for (const page of [lit, react]) {
      await labelOf(page, 'Disabled').click({ force: true })
      await expect(inputOf(page, 'Disabled')).not.toBeChecked()
      await labelOf(page, 'Disabled checked').click({ force: true })
      await expect(inputOf(page, 'Disabled checked')).toBeChecked()
    }
  })

  test('필수인데 비어 있으면 validate()가 오류를 알리고, 고치면 거둔다', async ({
    page: lit,
    context,
  }) => {
    const react = await context.newPage()
    await openBoth(lit, react, { id: 'checkbox', reducedMotion: true })

    // Lit 문서 페이지의 예제는 필수가 아니므로 같은 조건으로 맞춘다.
    await lit.evaluate(() => {
      const host = document.querySelector('fff-checkbox[name="remember"]') as HTMLElement & {
        required: boolean
        validate(): boolean
      }
      const events: unknown[] = []
      host.required = true
      host.addEventListener('validation-change', event =>
        events.push((event as CustomEvent).detail),
      )
      Object.assign(window, { validations: events, validate: () => host.validate() })
    })

    const results: unknown[][] = []
    for (const page of [lit, react]) {
      const first = await page.evaluate(() =>
        (window as unknown as { validate: () => boolean }).validate(),
      )
      // 같은 상태로 다시 검증해도 문구가 같으면 또 알리지 않는다.
      const again = await page.evaluate(() =>
        (window as unknown as { validate: () => boolean }).validate(),
      )
      await labelOf(page, '로그인 상태 유지').click()
      const events = await page.evaluate(
        () => (window as unknown as { validations: unknown[] }).validations,
      )
      results.push([first, again, events])
    }

    expect(results[0]).toEqual([
      false,
      false,
      [
        { valid: false, validationText: '필수 선택 항목입니다.' },
        { valid: true, validationText: '' },
      ],
    ])
    expect(results[1]).toEqual(results[0])
  })
})
