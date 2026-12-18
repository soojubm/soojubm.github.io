import type { LitElement } from 'lit'

import variablesCss from '@/stylesheets/shared/variables.css?raw'

/**
 * 문서가 소개하는 토큰 목록을 variables.css의 :root 선언에서 읽는다.
 * 값은 읽지 않는다. 테마가 같은 이름을 다시 선언하므로 실제 값은 문서 요소가 계산된 스타일로 읽는다.
 */
const rootBlock = () => {
  const start = variablesCss.indexOf(':root')
  if (start < 0) return ''

  const end = variablesCss.indexOf('\n}', start)
  return variablesCss.slice(start, end < 0 ? undefined : end)
}

// 주석 처리한 선언은 아직 살아 있는 토큰이 아니므로 목록에서 뺀다.
const rootDeclarations = rootBlock().replace(/\/\*[\s\S]*?\*\//g, '')

/** :root 선언 순서 그대로의 토큰 이름. 문서 섹션이 나열하는 순서가 된다. */
export const rootTokenNames = [...rootDeclarations.matchAll(/--([\w-]+):/g)].map(match => match[1])

// `--x: var(--y)` 꼴 선언에서 한 단계 참조만 뽑는다. 값이 그 토큰 하나로만 이루어져야 하므로
// `--border: var(--border-width) solid var(--border-base-color);`처럼 여러 값을 합성하는 선언은 걸리지 않는다.
const directReferences = new Map(
  [...rootDeclarations.matchAll(/--([\w-]+):\s*var\(--([\w-]+)\)\s*;/g)].map(([, name, source]) => [
    name,
    source,
  ]),
)

// 한 단계 참조를 뒤집어, 어떤 토큰을 그대로 물려받는 이름을 모아 둔다.
const aliasNames = [...directReferences].reduce(
  (aliases, [alias, source]) => aliases.set(source, [...(aliases.get(source) ?? []), alias]),
  new Map<string, string[]>(),
)

/** 이 토큰을 그대로 참조하는 상위 단계 토큰 이름. 원시 색이 어떤 역할로 쓰이는지 드러낸다. */
export const tokenAliases = (name: string) => aliasNames.get(name) ?? []

/**
 * 이 토큰이 (여러 단계를 거쳐서라도) 그대로 물려받는 원시 토큰 이름.
 * 이미 원시 토큰이거나 값을 합성해 만드는 토큰이면 undefined를 반환한다.
 */
export function primitiveTokenName(name: string) {
  let current = name

  for (let hop = 0; hop < directReferences.size; hop += 1) {
    const next = directReferences.get(current)
    if (!next) return current === name ? undefined : current

    current = next
  }

  return undefined
}

const rootValues = new Map(
  [...rootDeclarations.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value]),
)

// 테마 블록(`:root [data-theme='x']`)이 다시 선언한 값. 테마가 값을 덮은 토큰도 참조 이름으로 보여주려고 읽는다.
const themeValues = new Map(
  [...variablesCss.matchAll(/\[data-theme='([\w-]+)'\]\s*\{([^}]*)\}/g)].map(([, theme, body]) => [
    theme,
    new Map(
      [...body.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/--([\w-]+):\s*([^;]+);/g)].map(
        ([, name, value]) => [name, value],
      ),
    ),
  ]),
)

/**
 * 현재 테마에서 이 토큰이 선언된 모양. 다른 토큰을 참조하면 `var(--x)`의 var를 벗겨 참조 이름으로 쓰고,
 * 참조가 없는 값이면 계산된 값을 그대로 쓴다.
 */
export function displayTokenValue(name: string, element: Element) {
  const theme = element.closest('[data-theme]')?.getAttribute('data-theme') ?? ''
  const declared = themeValues.get(theme)?.get(name) ?? rootValues.get(name) ?? ''
  if (!/var\(--/.test(declared)) return computedTokenValue(name, element)

  return referenceName(declared)
}

// `var(--x)`의 var를 벗겨 참조 이름으로 쓴다.
const referenceName = (declared: string) =>
  declared
    .replace(/\s+/g, ' ')
    .replace(/\( /g, '(')
    .replace(/ \)/g, ')')
    .replace(/var\(--([\w-]+)\)/g, '$1')
    .trim()

const elementSheetsOf = (tagName: string) => {
  const element = customElements.get(tagName) as typeof LitElement | undefined
  return (element?.elementStyles ?? []).map(style =>
    style instanceof CSSStyleSheet ? style : style.styleSheet,
  )
}

// 컴포넌트가 :host에 기본값을 선언한 커스텀 프로퍼티가 곧 공개 토큰이다.
// :host([size]) 같은 상태 selector는 같은 토큰에 값을 재할당할 뿐이라 모으지 않는다.
export function hostTokenNames(tagName: string) {
  const sheets = elementSheetsOf(tagName)
  const names = [...new Set(sheets.flatMap(sheet => hostCustomProperties(sheet?.cssRules)))]
  const parts = [...new Set(names.map(tokenPart))]
  return names.sort(
    (a, b) =>
      parts.indexOf(tokenPart(a)) - parts.indexOf(tokenPart(b)) || tokenOrder(a) - tokenOrder(b),
  )
}

// 속성 접미사를 뗀 나머지가 부위(breadcrumb-divider, switch-thumb)다. 부위는 처음 선언된 차례로 놓는다.
const tokenPropertyPattern =
  /-((min|max)-)?(width|height|size|hit-size|font-size|leading|padding(-block|-inline)?|margin|gap|offset|border(-radius|-width|-color)?|background-color|text-color|icon-color|shadow|filter|focus-outline)$/

const tokenPart = (name: string) => name.replace(tokenPropertyPattern, '')

// 부위 안에서는 스타일 선언 순서(크기, 간격, 테두리, 모서리)를 따르고, 같은 단계는 선언 순서를 유지한다.
const tokenOrderPatterns = [
  /(width|height)$/,
  /(padding|margin|gap|offset)(-|$)/,
  /border(?!-radius)/,
  /radius/,
]

function tokenOrder(name: string) {
  const order = tokenOrderPatterns.findIndex(pattern => pattern.test(name))
  return order === -1 ? tokenOrderPatterns.length : order
}

// @media나 중첩 규칙 안의 :host 선언도 찾도록 하위 규칙까지 내려간다.
function hostCustomProperties(rules?: CSSRuleList): string[] {
  return [...(rules ?? [])].flatMap(rule => {
    const nested = 'cssRules' in rule ? hostCustomProperties(rule.cssRules as CSSRuleList) : []
    if (!(rule instanceof CSSStyleRule) || rule.selectorText !== ':host') return nested

    const declared = [...rule.style].filter(property => property.startsWith('--'))
    return [...declared.map(property => property.slice(2)), ...nested]
  })
}

/**
 * 컴포넌트가 선언한 토큰 값을, 참조하는 토큰 이름으로 보여준다.
 * 컴포넌트 토큰은 전역에 선언이 없어서 컴포넌트 스타일에서 직접 읽는다.
 * `state`로 variant·size 같은 속성 값을 주면 `:host([size='48'])` 규칙이 덮은 값을 보여준다.
 */
export function componentTokenValue(
  tagName: string,
  name: string,
  state: Record<string, string> = {},
) {
  const declared = elementSheetsOf(tagName).flatMap(sheet =>
    hostDeclarations(sheet?.cssRules, `--${name}`, state),
  )

  return declared.length ? referenceName(declared[declared.length - 1]) : ''
}

// 선언 순서대로 모은다. 뒤에 오는 규칙이 앞의 값을 덮으므로 마지막이 실제 값이다.
function hostDeclarations(
  rules: CSSRuleList | undefined,
  property: string,
  state: Record<string, string>,
): string[] {
  return [...(rules ?? [])].flatMap(rule => {
    const nested =
      'cssRules' in rule ? hostDeclarations(rule.cssRules as CSSRuleList, property, state) : []
    if (!(rule instanceof CSSStyleRule) || !matchesHost(rule.selectorText, state)) return nested

    const value = rule.style.getPropertyValue(property).trim()
    return value ? [value, ...nested] : nested
  })
}

// `:host`는 늘, `:host([attr='value'])`(브라우저는 따옴표를 "로 바꿔 읽는다)는 state가 그 속성 값을 골랐을 때만 맞는다.
function matchesHost(selector: string, state: Record<string, string>) {
  if (selector === ':host') return true

  const match = selector.match(/^:host\(\[([\w-]+)=["']([^"']*)["']\]\)$/)
  return match ? state[match[1]] === match[2] : false
}

/** 값이 다른 토큰을 참조해 만들어지는지. 원시값이 아니라 컴포넌트·시맨틱 단계의 토큰이다. */
export const referencesOtherTokens = (name: string) => /var\(--/.test(rootValues.get(name) ?? '')

/** 해당 요소 자리에서 실제로 먹은 토큰 값. 조상의 data-theme이 반영된다. */
export const computedTokenValue = (name: string, element: Element) =>
  getComputedStyle(element).getPropertyValue(`--${name}`).trim()

/** 값의 종류를 나타내는 접미사를 뗀 역할 이름. `primary-color` → `primary` */
export const tokenDisplayName = (name: string) => name.replace(/-color$/, '')
