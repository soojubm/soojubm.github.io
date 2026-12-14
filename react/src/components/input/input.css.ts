import { style, styleVariants } from '@vanilla-extract/css'

import { visuallyHiddenStyles } from '../../styles/visually-hidden.css'

// 컴포넌트 토큰은 Lit과 같은 이름(--input-*)을 그대로 쓴다.
const tokens = {
  height: '--input-height',
  paddingBlock: '--input-padding-block',
  paddingInline: '--input-padding-inline',
  backgroundColor: '--input-background-color',
  borderRadius: '--input-border-radius',
  border: '--input-border',
  focusOutline: '--input-focus-outline',
} as const

const token = (name: (typeof tokens)[keyof typeof tokens]) => `var(${name})`

export const inputRootStyles = style({
  vars: {
    [tokens.height]: 'var(--size-48)',
    [tokens.paddingBlock]: 'var(--space-3)',
    [tokens.paddingInline]: 'var(--space-3)',
    [tokens.backgroundColor]: 'var(--background-subtle-color)',
    [tokens.borderRadius]: 'var(--border-radius)',
    [tokens.border]: 'var(--border-transparent)',
    [tokens.focusOutline]: 'var(--interaction-focus-outline)',
  },
  display: 'block',
  position: 'relative',
  selectors: {
    '&:hover:not([data-disabled])': {
      vars: { [tokens.border]: 'var(--border)' },
    },
  },
})

export const inputSizeStyles = styleVariants({
  medium: {},
  small: {
    vars: {
      [tokens.height]: 'var(--size-32)',
      [tokens.paddingBlock]: '0',
    },
  },
})

export const inputControlStyles = style({
  display: 'flex',
  alignItems: 'center',
  width: '100%',
  minHeight: token(tokens.height),
  gap: 'var(--space-2)',
  paddingInline: token(tokens.paddingInline),
  border: token(tokens.border),
  borderRadius: token(tokens.borderRadius),
  boxSizing: 'border-box',
  background: token(tokens.backgroundColor),
  selectors: {
    '&:focus-within': { outline: token(tokens.focusOutline) },
    '&[aria-invalid="true"]': {
      vars: { [tokens.border]: 'var(--border-danger)' },
    },
  },
})

const fieldElementStyles = {
  minWidth: 0,
  outline: 'none',
  color: 'var(--foreground-base-color)',
} as const

export const inputElementStyles = style({
  ...fieldElementStyles,
  flex: '1 1 auto',
  selectors: {
    '&:focus-visible': { outline: 0 },
    '&::placeholder': { color: 'var(--foreground-subtle-color)' },
    '&:read-only': { color: 'var(--foreground-subtle-color)', cursor: 'default' },
    '&:disabled': {
      opacity: 'var(--interaction-disabled-opacity)',
      cursor: 'not-allowed',
    },
    '&[type="date"]': { display: 'block', maxHeight: 'var(--size-48)' },
    // 기본 달력 버튼은 숨기고 입력 전체를 눌러 달력을 연다.
    '&[type="date"]::-webkit-calendar-picker-indicator': {
      width: '100%',
      opacity: 0,
      position: 'absolute',
      left: 0,
      bottom: 0,
    },
  },
})

export const textareaElementStyles = style({
  ...fieldElementStyles,
  width: '100%',
  height: 'auto',
  minHeight: token(tokens.height),
  padding: `${token(tokens.paddingBlock)} 0`,
  boxSizing: 'border-box',
  resize: 'none',
  selectors: {
    '&:focus-visible': { outline: 0 },
    '&::placeholder': { color: 'var(--foreground-subtle-color)' },
    '&:disabled': {
      opacity: 'var(--interaction-disabled-opacity)',
      cursor: 'not-allowed',
    },
  },
})

export const textareaControlStyles = style({
  flexDirection: 'column',
  alignItems: 'stretch',
  gap: 0,
})

// leading·trailing 슬롯: 입력 위·아래에 오른쪽 정렬로 놓이는 동작 자리.
export const textareaActionsStyles = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  gap: 'var(--space-2)',
})

export const textareaLeadingStyles = style({ paddingBlockStart: 'var(--input-padding-block)' })

export const textareaTrailingStyles = style({ paddingBlockEnd: 'var(--input-padding-block)' })

export const textareaFooterStyles = style({
  display: 'flex',
  marginBlockStart: 'var(--space-1)',
  alignItems: 'flex-start',
  gap: 'var(--space-2)',
})

export const textareaCountStyles = style({
  marginInlineStart: 'auto',
  whiteSpace: 'nowrap',
})

export const inputLabelStyles = style({
  display: 'flex',
  alignItems: 'baseline',
  gap: 'var(--space-1)',
  lineHeight: 'var(--size-24)',
})

export const inputLabelHiddenStyles = visuallyHiddenStyles

// fff-caption과 같은 글자 모양.
export const captionStyles = style({
  fontSize: 'var(--font-size-12)',
  lineHeight: 'var(--font-line-height-16)',
  color: 'var(--foreground-subtle-color)',
})

// fff-paragraph(medium)와 같은 글자 모양. 색은 호출하는 쪽이 정한다.
export const fieldTextStyles = style({
  display: 'block',
  maxWidth: 'var(--layout-width-small)',
  fontWeight: 'var(--font-weight-normal)',
  fontSize: 'var(--font-size-14)',
  lineHeight: 'var(--font-line-height-24)',
})

export const fieldDescriptionStyles = style({ color: 'var(--foreground-subtle-color)' })
export const fieldValidationStyles = style({ color: 'var(--foreground-danger-color)' })
