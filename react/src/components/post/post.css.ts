import { style } from '@vanilla-extract/css'

// 글 카드 전체가 하나의 링크가 되므로 색은 흐르는 값을 따른다.
export const postLinkStyles = style({
  vars: {
    '--hover-surface-background-color': 'transparent',
    '--hover-surface-inset': 'var(--space-3)',
  },
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--space-4)',
  position: 'relative',
  isolation: 'isolate',
  borderRadius: 'var(--border-radius)',
  color: 'inherit',
  selectors: {
    '&::before': {
      content: '""',
      position: 'absolute',
      inset: 'calc(var(--hover-surface-inset) * -1)',
      zIndex: -1,
      borderRadius: 'var(--border-radius)',
      backgroundColor: 'var(--hover-surface-background-color)',
    },
    'a&:hover': {
      vars: { '--hover-surface-background-color': 'var(--interaction-hover-background-color)' },
    },
    'a&:focus-visible': {
      outline: 'var(--interaction-focus-outline)',
      outlineOffset: 'calc(var(--border-width) * -1)',
    },
  },
})

export const postDetailStyles = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--space-2)',
})

export const postListStyles = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
  gap: 'var(--space-12) var(--space-8)',
  '@media': {
    '(max-width: 800px)': { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' },
  },
})

export const postPagerStyles = style({ paddingTop: 'var(--space-section)' })

// 본문 끝이 흐려지며 안내로 이어지도록 위쪽으로 그라데이션을 겹친다.
export const postPaywallStyles = style({
  position: 'relative',
  selectors: {
    '&::before': {
      content: '""',
      height: '20rem',
      background:
        'linear-gradient(to bottom, transparent, color-mix(in srgb, var(--background-base-color) 75%, transparent), var(--background-base-color))',
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: '100%',
    },
  },
})
