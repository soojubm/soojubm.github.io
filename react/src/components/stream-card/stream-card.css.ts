import { style } from '@vanilla-extract/css'

export const streamCardStyles = style({
  vars: {
    '--hover-surface-background-color': 'transparent',
    '--hover-surface-inset': 'var(--space-3)',
  },
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--space-3)',
  position: 'relative',
  isolation: 'isolate',
  selectors: {
    '&::before': {
      content: '""',
      position: 'absolute',
      inset: 'calc(var(--hover-surface-inset) * -1)',
      zIndex: -1,
      borderRadius: 'var(--border-radius)',
      backgroundColor: 'var(--hover-surface-background-color)',
    },
    '&:hover': {
      vars: { '--hover-surface-background-color': 'var(--interaction-hover-background-color)' },
    },
  },
})

export const streamCardChannelStyles = style({
  display: 'flex',
  gap: 'var(--space-3)',
})

export const streamCardDetailStyles = style({
  display: 'flex',
  flexDirection: 'column',
  minWidth: 0,
})

export const streamCardKeywordsStyles = style({ marginTop: 'var(--space-1)' })
