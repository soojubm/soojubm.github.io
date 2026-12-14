import { style } from '@vanilla-extract/css'

// shared.styles의 scrollbarStyles와 같은 스크롤바 모양.
export const scrollbarSelectors = {
  '&::-webkit-scrollbar': { width: '0.5rem', height: '0.5rem', padding: '0.125rem', opacity: 0 },
  '&::-webkit-scrollbar-track': { background: 'inherit' },
  '&::-webkit-scrollbar-thumb': {
    margin: '0.125rem',
    background: 'var(--border-base-color)',
    borderRadius: 'var(--border-radius)',
  },
  '&::-webkit-scrollbar-button': { display: 'none', backgroundColor: 'inherit' },
  '&::-webkit-scrollbar-corner': { backgroundColor: 'inherit' },
  '&:hover::-webkit-scrollbar-thumb': { background: 'var(--background-strong-color)' },
} as const

// fff-scroll(column)과 같은 스크롤 영역. 안쪽 여백과 늘어남은 쓰는 쪽이 정한다.
export const scrollColumnStyles = style({
  display: 'flex',
  flexDirection: 'column',
  minWidth: 0,
  minHeight: 0,
  maxWidth: '100%',
  maxHeight: '100%',
  boxSizing: 'border-box',
  overflowX: 'hidden',
  overflowY: 'auto',
  selectors: scrollbarSelectors,
})
