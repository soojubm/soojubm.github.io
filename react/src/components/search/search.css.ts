import { style } from '@vanilla-extract/css'

import { listItemInteractiveStyles } from '../list-item/list-item.css'
import { scrollbarSelectors } from '../../styles/scroll.css'

export const searchGroupStyles = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--space-1)',
})

export const searchBlockStyles = style({ display: 'block' })

export const searchRowStyles = style({
  display: 'flex',
  alignItems: 'center',
  gap: 'var(--space-2)',
})

// 눌리는 행의 button·a 리셋과 스킨.
export const searchInteractiveStyles = style([
  listItemInteractiveStyles,
  {
    font: 'inherit',
    textAlign: 'start',
    textDecoration: 'none',
    padding: 0,
    border: 0,
    background: 'none',
  },
])

export const searchResultDescriptionStyles = style({ color: 'var(--foreground-base-color)' })

export const searchSuggestionGroupStyles = style({
  display: 'flex',
  gap: 'var(--space-2)',
  minWidth: 0,
  maxWidth: '100%',
  overflowX: 'auto',
  scrollbarWidth: 'none',
  selectors: {
    ...scrollbarSelectors,
    '&::-webkit-scrollbar': { display: 'none' },
  },
})

export const searchSuggestionStyles = style({ flexShrink: 0, display: 'inline-flex' })

export const searchLinkTextStyles = style({ color: 'var(--foreground-subtle-color)' })
