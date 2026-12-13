import { keyframes, style, styleVariants } from '@vanilla-extract/css'

import { visuallyHiddenStyles } from '../../styles/visually-hidden.css'

// 컴포넌트 토큰은 Lit과 같은 이름(--radio-*)을 그대로 쓴다.
const tokens = {
  width: '--radio-width',
  height: '--radio-height',
  border: '--radio-border',
  borderRadius: '--radio-border-radius',
  backgroundColor: '--radio-background-color',
} as const

const token = (name: (typeof tokens)[keyof typeof tokens]) => `var(${name})`

export const radioRootStyles = style({
  vars: {
    [tokens.width]: 'var(--size-16)',
    [tokens.height]: 'var(--size-16)',
    [tokens.border]: 'var(--border)',
    [tokens.borderRadius]: 'var(--border-radius-full)',
    [tokens.backgroundColor]: 'var(--background-base-color)',
  },
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--space-2)',
  minWidth: 0,
})

export const radioSizeStyles = styleVariants({
  medium: {},
  large: {
    vars: {
      [tokens.width]: 'var(--size-24)',
      [tokens.height]: 'var(--size-24)',
    },
  },
})

export const radioInputStyles = style([
  visuallyHiddenStyles,
  { cursor: 'pointer', appearance: 'none' },
])

const radiomark = keyframes({
  from: { boxShadow: '0 0 0 0 var(--background-base-color) inset' },
})

export const radioIndicatorStyles = style({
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
    [`${radioInputStyles}:checked + label > &`]: {
      vars: {
        [tokens.backgroundColor]: 'var(--interaction-selected-foreground-color)',
        [tokens.border]: 'var(--border-selected)',
      },
      animation: `${radiomark} var(--transition-duration) ease-out`,
      boxShadow: `0 0 0 calc(${token(tokens.width)} / 4) var(--background-base-color) inset`,
    },
    [`${radioInputStyles}:focus-visible + label > &`]: {
      outline: 'var(--interaction-focus-outline)',
      outlineOffset: '2px',
    },
  },
})

export const radioLabelStyles = style({
  display: 'flex',
  alignItems: 'center',
  gap: 'var(--space-2)',
  selectors: {
    [`${radioInputStyles}:disabled + &`]: {
      opacity: 'var(--interaction-disabled-opacity)',
      cursor: 'not-allowed',
    },
  },
})

export const radioTextStyles = style({
  display: 'block',
  maxWidth: 'var(--layout-width-small)',
  fontWeight: 'var(--font-weight-normal)',
  fontSize: 'var(--font-size-14)',
  lineHeight: 'var(--font-line-height-24)',
  color: 'inherit',
})

export const radioLegendStyles = style({
  marginBlockEnd: 'var(--space-1)',
  lineHeight: 'var(--size-24)',
})
