import { style, styleVariants } from '@vanilla-extract/css'

export const formStyles = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--space-4)',
})

export const formActionStyles = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: 'var(--space-2)',
})

export const formFieldsetStyles = style({
  display: 'flex',
  flexDirection: 'column',
})

export const formFieldsetGapStyles = styleVariants({
  '3': { gap: 'var(--space-3)' },
  '6': { gap: 'var(--space-6)' },
})

export const formFieldStyles = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--space-1)',
})
