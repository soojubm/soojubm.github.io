import { style, styleVariants } from '@vanilla-extract/css'

export const metaItemStyles = style({
  display: 'flex',
  justifyContent: 'space-between',
})

export const metaItemLayoutStyles = styleVariants({
  horizontal: {},
  stacked: { flexDirection: 'column', gap: 0 },
  inline: { justifyContent: 'flex-start', gap: 'var(--space-2)' },
})

export const metaItemCenterStyles = style({ alignItems: 'center' })

export const metaItemGroupStyles = style({
  display: 'flex',
  flexDirection: 'row',
  gap: 'var(--space-2)',
})

export const metaItemGroupLayoutStyles = styleVariants({
  horizontal: { gap: 'var(--space-1)' },
  stacked: {},
  inline: {},
})

export const metaItemGroupDirectionStyles = styleVariants({
  row: { flexDirection: 'row' },
  column: { flexDirection: 'column' },
})

export const metaItemGroupCenterStyles = style({
  justifyContent: 'center',
  gap: 'var(--space-8)',
})
