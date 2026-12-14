import { style, styleVariants } from '@vanilla-extract/css'

export type SurfaceVariant = 'ghost' | 'paper' | 'outlined' | 'filled' | 'elevated'
export type SurfaceRadius = 'default' | 'large'
export type SurfaceBleed = 'narrow' | 'full'

// 좁은 화면 기준은 Lit의 MEDIA.narrow(800px)와 같다.
const NARROW = '(max-width: 800px)'

// 컴포넌트 토큰은 Lit과 같은 이름(--surface-*)을 그대로 쓴다.
export const surfaceStyles = style({
  vars: {
    '--surface-height': 'auto',
    '--surface-padding': 'var(--space-4)',
    '--surface-border': 'var(--border)',
    '--surface-border-radius': 'var(--border-radius)',
    '--surface-background-color': 'var(--background-base-color)',
    '--surface-text-color': 'inherit',
    '--surface-shadow': 'none',
  },
  display: 'flex',
  flexDirection: 'column',
  position: 'relative',
  width: '100%',
  height: 'var(--surface-height)',
  padding: 'var(--surface-padding)',
  border: 'var(--surface-border)',
  borderRadius: 'var(--surface-border-radius)',
  boxSizing: 'border-box',
  background: 'var(--surface-background-color)',
  color: 'var(--surface-text-color)',
  boxShadow: 'var(--surface-shadow)',
  transition: 'box-shadow var(--transition-duration) var(--transition-easing)',
})

export const surfaceRadiusStyles = styleVariants({
  default: { vars: { '--surface-border-radius': 'var(--border-radius)' } },
  large: { vars: { '--surface-border-radius': 'var(--border-radius-large)' } },
})

export const surfaceVariantStyles = styleVariants({
  ghost: {
    vars: {
      '--surface-border': 'var(--border-transparent)',
      '--surface-background-color': 'none',
    },
  },
  paper: {
    vars: {
      '--surface-border': 'var(--border-transparent)',
      '--surface-background-color': 'var(--background-base-color)',
    },
  },
  outlined: {},
  filled: {
    vars: {
      '--surface-border': 'var(--border-transparent)',
      '--surface-background-color': 'var(--background-subtle-color)',
    },
  },
  elevated: { vars: { '--surface-shadow': 'var(--material-elevated-shadow)' } },
})

// 면을 페이지 좌우 여백 밖 화면 가장자리까지 넓히고 좌우 테두리·radius를 걷는다. 페이지 본문이 --layout-padding-inline만큼 좌우 여백을 가진 맥락을 전제한다.
export const surfaceBleedStyles = styleVariants({
  narrow: {
    '@media': {
      [NARROW]: {
        vars: { '--surface-border-radius': '0' },
        width: 'calc(100% + var(--layout-padding-inline) * 2)',
        marginInline: 'calc(var(--layout-padding-inline) * -1)',
        borderInlineWidth: 0,
        paddingInline: 'var(--layout-padding-inline)',
      },
    },
  },
  // 너비를 늘리지 않고 그림자와 clip-path로 면만 번지게 하므로 가로 스크롤이 생기지 않는다.
  full: {
    vars: {
      '--surface-padding': 'var(--space-section) 0',
      '--surface-border': 'var(--border-transparent)',
      '--surface-border-radius': '0',
    },
    boxShadow: '0 0 0 100vmax var(--surface-background-color)',
    clipPath: 'inset(0 -100vmax)',
  },
})
