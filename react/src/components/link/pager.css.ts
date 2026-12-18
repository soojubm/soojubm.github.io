import { globalStyle, style } from '@vanilla-extract/css'

import { surfaceStyles } from '../surface/surface.css'

// 좁은 화면 기준은 Lit의 MEDIA.compact(480px)와 같다.
const COMPACT = '(max-width: 480px)'

export const pagerStyles = style({
  display: 'flex',
  justifyContent: 'space-between',
  gap: 'var(--space-4)',
  '@media': { [COMPACT]: { flexDirection: 'column-reverse' } },
})

export const pagerLinkStyles = style([
  surfaceStyles,
  {
    vars: {
      '--surface-shadow': 'var(--material-elevated-shadow)',
      '--surface-border-radius': 'var(--border-radius-large)',
      '--pager-transform': 'none',
    },
    flex: 1,
    gap: 'var(--space-3)',
    transform: 'var(--pager-transform)',
    transition:
      'box-shadow var(--transition-duration) var(--transition-easing), transform var(--transition-duration) var(--transition-easing)',
    selectors: {
      '&:hover': { vars: { '--pager-transform': 'var(--interaction-hover-transform)' } },
      '&[rel="next"]': { alignItems: 'flex-end', textAlign: 'right' },
    },
  },
])

globalStyle(`${pagerLinkStyles}[rel="next"] > div`, { alignItems: 'flex-end' })
