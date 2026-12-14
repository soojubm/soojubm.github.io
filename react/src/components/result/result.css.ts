import { style } from '@vanilla-extract/css'

export const resultStyles = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  width: '100%',
  maxWidth: 'var(--layout-width-narrow)',
  gap: 'var(--space-4)',
  margin: '0 auto',
  boxSizing: 'border-box',
})

export const resultMessageStyles = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 'var(--space-2)',
  width: '100%',
})

export const resultDescriptionStyles = style({ maxWidth: 'var(--layout-width-small)' })

export const resultContentStyles = style({ width: '100%' })

export const resultActionsStyles = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: 'var(--space-2)',
})

export const resultActionStyles = style({ flex: 1 })
