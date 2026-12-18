import { globalStyle, style } from '@vanilla-extract/css'

export const portfolioItemStyles = style({
  display: 'flex',
  width: '100%',
  cursor: 'pointer',
})

export const portfolioItemArticleStyles = style({
  vars: {
    '--hover-surface-background-color': 'transparent',
    '--hover-surface-inset': 'var(--space-3)',
  },
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  gap: 'var(--space-2)',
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
    '&[role="button"]:focus-visible': {
      outline: 'var(--interaction-focus-outline)',
      outlineOffset: '2px',
    },
  },
})

export const portfolioItemListStyles = style({ flexDirection: 'row' })

globalStyle(`${portfolioItemListStyles} > figure`, { width: '156px', flex: 'none' })

export const portfolioItemBadgeStyles = style({
  position: 'absolute',
  zIndex: 'var(--material-zindex-elevated)',
  top: 'calc(var(--space-1) * -1)',
  left: 'calc(var(--space-1) * -1)',
})

export const portfolioItemActionStyles = style({
  position: 'absolute',
  zIndex: 'var(--material-zindex-elevated)',
  top: 'var(--space-2)',
  right: 'var(--space-2)',
})

export const portfolioItemContentStyles = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--space-1)',
})

export const portfolioItemKeywordsStyles = style({ marginTop: 'var(--space-2)' })
