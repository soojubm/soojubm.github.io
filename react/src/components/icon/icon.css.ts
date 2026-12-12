import { style, styleVariants } from '@vanilla-extract/css'

export const iconBaseStyles = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '1em',
  height: '1em',
  backgroundColor: 'currentColor',
  fontSize: '1rem',
})

export const iconSizeStyles = styleVariants({
  small: { fontSize: '0.875rem' },
  medium: {},
  large: { fontSize: '1.5rem' },
})
