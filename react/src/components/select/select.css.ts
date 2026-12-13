import { style, styleVariants } from '@vanilla-extract/css'

// 컴포넌트 토큰은 Lit과 같은 이름(--menu-item-padding-inline)을 그대로 쓴다.
const optionTokens = {
  paddingInline: '--menu-item-padding-inline',
  backgroundColor: '--list-item-interactive-background-color',
} as const

// 트리거 콘텐츠 폭을 따른다. 패널은 트리거 폭에 맞춰 늘어나므로, 부모를 채우면 놓인 자리마다 목록 폭이 달라진다
export const selectStyles = style({
  display: 'inline-flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
})

export const selectVariantStyles = styleVariants({
  secondary: {},
  tertiary: {},
})

// 시각보정: indicator는 아이콘보다 큰 박스라 트리거 끝 여백이 padding보다 넓어 보인다. 그 차이만큼 바깥으로 당긴다
export const selectExpandIndicatorStyles = style({
  marginInlineEnd: 'calc(-1 * var(--space-1))',
})

export const selectDescriptionStyles = style({ margin: 'var(--space-1) 0 0' })

// fff-expand-indicator·fff-selected-indicator와 같은 24px 박스
export const indicatorBoxStyles = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 'var(--size-24)',
  height: 'var(--size-24)',
})

export const expandIconStyles = style({
  display: 'inline-flex',
  transition: 'transform var(--transition-duration) var(--transition-easing)',
  selectors: {
    '[aria-expanded="true"] &': { transform: 'rotate(180deg)' },
  },
})

export const selectListboxStyles = style({
  display: 'flex',
  flexDirection: 'column',
})

// 눌리는 명령 행의 스킨과 small list-item 행. 포커스는 행 자신이 받으므로 포커스 링도 행에 건다.
export const selectOptionStyles = style({
  vars: {
    [optionTokens.paddingInline]: 'var(--space-2)',
    [optionTokens.backgroundColor]: 'transparent',
  },
  display: 'flex',
  alignItems: 'center',
  width: '100%',
  minHeight: 'var(--size-32)',
  gap: 'var(--space-2)',
  paddingInline: `var(${optionTokens.paddingInline})`,
  borderRadius: 'var(--border-radius)',
  color: 'inherit',
  boxSizing: 'border-box',
  cursor: 'pointer',
  position: 'relative',
  isolation: 'isolate',
  selectors: {
    '&::before': {
      content: '""',
      position: 'absolute',
      inset: 0,
      zIndex: -1,
      borderRadius: 'var(--border-radius)',
      backgroundColor: `var(${optionTokens.backgroundColor})`,
    },
    '&:hover': {
      vars: { [optionTokens.backgroundColor]: 'var(--interaction-hover-background-color)' },
    },
    '&:focus-visible': {
      outline: 'var(--interaction-focus-outline)',
      outlineOffset: 'calc(var(--border-width) * -1)',
    },
    '&[aria-selected="true"]': {
      vars: { [optionTokens.backgroundColor]: 'var(--interaction-selected-background-color)' },
      color: 'var(--interaction-selected-foreground-color)',
    },
    '&[aria-selected="true"]::before': { border: 'var(--border-selected)' },
    '&[aria-disabled="true"]': {
      opacity: 'var(--interaction-disabled-opacity)',
      cursor: 'not-allowed',
    },
    '&[aria-disabled="true"]:hover': {
      vars: { [optionTokens.backgroundColor]: 'transparent' },
    },
  },
})

// fff-list-item의 content와 fff-text(14)
export const selectOptionContentStyles = style({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  flex: 1,
  minWidth: 0,
  minHeight: 'var(--size-32)',
  fontSize: 'var(--font-size-14)',
  lineHeight: 'var(--font-line-height-24)',
})

export const selectedIndicatorStyles = style({
  visibility: 'hidden',
  display: 'inline-flex',
  selectors: {
    '[aria-selected="true"] &': { visibility: 'visible' },
  },
})
