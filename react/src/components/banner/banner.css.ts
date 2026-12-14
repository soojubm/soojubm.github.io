import { style } from '@vanilla-extract/css'

import { surfaceStyles } from '../surface/surface.css'

// 면의 filled 값을 기본으로 두고, variant가 토큰만 다시 정한다.
export const bannerStyles = style([
  surfaceStyles,
  {
    vars: {
      '--surface-padding': 'var(--space-16) var(--space-6)',
      '--surface-border-radius': 'var(--border-radius-large)',
      '--surface-border': 'var(--border-transparent)',
      '--surface-background-color': 'var(--background-subtle-color)',
    },
    justifyContent: 'center',
    alignItems: 'center',
    gap: 'var(--space-6)',
  },
])

export const bannerPrimaryStyles = style({
  vars: { '--surface-background-color': 'var(--primary-subtle-color)' },
})

export const bannerGhostStyles = style({
  vars: {
    '--surface-border': 'var(--border-transparent)',
    '--surface-background-color': 'none',
  },
})
