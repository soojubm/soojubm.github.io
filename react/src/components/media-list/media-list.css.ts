import { style } from '@vanilla-extract/css'

export const mediaFilterStyles = style({
  display: 'flex',
  alignItems: 'baseline',
  gap: 'var(--space-3)',
})

export const mediaFilterLabelStyles = style({ minWidth: 'var(--size-32)' })

export const mediaFilterGroupStyles = style({ flex: 1 })

export const mediaListStyles = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--space-4)',
})

export const mediaListFiltersStyles = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--space-2)',
})

export const mediaListCardsStyles = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: 'var(--space-3)',
})

export const showMoreStyles = style({
  display: 'flex',
  justifyContent: 'center',
})
