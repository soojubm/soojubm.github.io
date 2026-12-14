import { style } from '@vanilla-extract/css'

export const mediaCardStyles = style({ display: 'flex' })

export const mediaCardHeaderStyles = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 'var(--space-2)',
  marginBottom: 'var(--space-1)',
})

export const mediaCardDirectorStyles = style({ marginTop: 'var(--space-2)' })
