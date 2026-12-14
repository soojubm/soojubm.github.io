import { style, styleVariants } from '@vanilla-extract/css'

export type TextSize = '32' | '24' | '18' | '14' | '12'
export type TextWeight = 'medium' | 'bold'
export type TextColor = 'inherit' | 'light' | 'danger'
export type TextMaxLines = '' | '1' | '2' | '3'

export const textStyles = style({
  display: 'block',
  color: 'inherit',
})

export const textCenteredStyles = style({ textAlign: 'center' })

export const textColorStyles = styleVariants({
  inherit: {},
  light: { color: 'var(--foreground-subtle-color)' },
  danger: { color: 'var(--foreground-danger-color)' },
})

export const textSizeStyles = styleVariants({
  '12': { fontSize: 'var(--font-size-12)', lineHeight: 'var(--font-line-height-16)' },
  '14': { fontSize: 'var(--font-size-14)', lineHeight: 'var(--font-line-height-24)' },
  '18': { fontSize: 'var(--font-size-18)', lineHeight: 'var(--font-line-height-28)' },
  '24': { fontSize: 'var(--font-size-24)', lineHeight: 'var(--font-line-height-32)' },
  '32': { fontSize: 'var(--font-size-32)', lineHeight: 'var(--font-line-height-40)' },
})

export const textWeightStyles = styleVariants({
  medium: {},
  bold: { fontWeight: 'var(--font-weight-bold)' },
})

const clamp = {
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  display: '-webkit-box',
  WebkitBoxOrient: 'vertical',
} as const

export const textMaxLinesStyles = styleVariants({
  '': {},
  '1': { overflow: 'hidden', textOverflow: 'ellipsis', display: 'block', whiteSpace: 'nowrap' },
  '2': { ...clamp, WebkitLineClamp: '2' },
  '3': { ...clamp, WebkitLineClamp: '3' },
})

export const highlightStyles = style({
  display: 'inline',
  background: 'none',
  color: 'var(--foreground-base-color)',
  fontWeight: 'var(--font-weight-bold)',
})
