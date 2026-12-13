import { keyframes, style, styleVariants } from '@vanilla-extract/css'

import { visuallyHiddenStyles } from '../../styles/visually-hidden.css'

// 컴포넌트 토큰은 Lit과 같은 이름(--checkbox-*)을 그대로 쓴다.
const tokens = {
  width: '--checkbox-width',
  height: '--checkbox-height',
  border: '--checkbox-border',
  borderRadius: '--checkbox-border-radius',
  backgroundColor: '--checkbox-background-color',
} as const

const token = (name: (typeof tokens)[keyof typeof tokens]) => `var(${name})`

export const checkboxRootStyles = style({
  vars: {
    [tokens.width]: 'var(--size-16)',
    [tokens.height]: 'var(--size-16)',
    [tokens.border]: 'var(--border)',
    [tokens.borderRadius]: 'var(--border-radius)',
    [tokens.backgroundColor]: 'var(--background-base-color)',
  },
})

export const checkboxSizeStyles = styleVariants({
  medium: {},
  large: {
    vars: {
      [tokens.width]: 'var(--size-24)',
      [tokens.height]: 'var(--size-24)',
    },
  },
})

export const checkboxInputStyles = style([
  visuallyHiddenStyles,
  {
    cursor: 'pointer',
    appearance: 'none',
  },
])

const checkmark = keyframes({
  from: { transform: 'rotate(-50deg) scale(0)' },
})

// 입력의 상태를 형제 선택자로 읽는다. 상태는 네이티브 :checked·:indeterminate가 소유한다.
const checked = `${checkboxInputStyles}:checked:not(:indeterminate)`
const indeterminate = `${checkboxInputStyles}:indeterminate`

export const checkboxIndicatorStyles = style({
  display: 'inline-flex',
  alignItems: 'center',
  position: 'relative',
  width: token(tokens.width),
  height: token(tokens.height),
  border: token(tokens.border),
  boxSizing: 'border-box',
  borderRadius: token(tokens.borderRadius),
  background: token(tokens.backgroundColor),
  cursor: 'pointer',
  userSelect: 'none',
  selectors: {
    '&::after': {
      content: '""',
      display: 'block',
      width: `calc(${token(tokens.width)} * 0.375)`,
      height: `calc(${token(tokens.height)} / 8)`,
      borderLeft: 'var(--border-width) solid',
      borderBottom: 'var(--border-width) solid',
      borderColor: 'var(--interaction-selected-border-color)',
      position: 'absolute',
      left: `calc(${token(tokens.width)} / 4)`,
      top: `calc(${token(tokens.height)} * 0.3125)`,
      transform: 'rotate(-50deg) scale(0)',
    },
    // 부분 선택의 막대는 체크 표시가 아니므로 선택 모양과 체크 애니메이션에서 뺀다.
    [`${checked} + label > &`]: {
      vars: { [tokens.border]: 'var(--border-selected)' },
    },
    [`${checked} + label > &::after`]: {
      transform: 'rotate(-50deg) scale(1)',
      animation: `${checkmark} var(--transition-duration) ease-out`,
    },
    [`${checkboxInputStyles}:focus-visible + label > &`]: {
      outline: 'var(--interaction-focus-outline)',
      outlineOffset: '2px',
    },
    [`${indeterminate} + label > &`]: {
      vars: {
        [tokens.border]: 'var(--border-selected)',
        [tokens.backgroundColor]: 'var(--interaction-selected-background-color)',
      },
    },
    [`${indeterminate} + label > &::after`]: {
      display: 'block',
      width: `calc(${token(tokens.width)} / 2)`,
      background: 'var(--interaction-selected-background-color)',
      border: 'none',
      left: `calc(${token(tokens.width)} / 4)`,
      top: '48%',
      transform: 'rotate(0deg)',
    },
  },
})

export const checkboxLabelStyles = style({
  display: 'flex',
  alignItems: 'center',
  height: token(tokens.height),
  gap: 'var(--space-2)',
  selectors: {
    [`${checkboxInputStyles}:disabled + &`]: {
      opacity: 'var(--interaction-disabled-opacity)',
      cursor: 'not-allowed',
    },
  },
})

// fff-paragraph(medium)와 같은 글자 모양.
export const checkboxTextStyles = style({
  display: 'block',
  maxWidth: 'var(--layout-width-small)',
  fontWeight: 'var(--font-weight-normal)',
  fontSize: 'var(--font-size-14)',
  lineHeight: 'var(--font-line-height-24)',
  color: 'inherit',
})

export const checkboxGroupStyles = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--space-2)',
  minWidth: 0,
})

export const checkboxLegendStyles = style({
  marginBlockEnd: 'var(--space-1)',
  lineHeight: 'var(--size-24)',
})
