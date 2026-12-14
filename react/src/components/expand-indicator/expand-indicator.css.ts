import { style } from '@vanilla-extract/css'

export const expandIndicatorStyles = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 'var(--size-24)',
  height: 'var(--size-24)',
})

export const expandIndicatorIconStyles = style({
  display: 'inline-flex',
  transition: 'transform var(--transition-duration) var(--transition-easing)',
})

export const expandIndicatorExpandedStyles = style({ transform: 'rotate(180deg)' })
