import { style, styleVariants } from '@vanilla-extract/css'

// 마커 지름은 Lit과 같은 이름(--marker-*)을 그대로 쓴다.
const stepOrientationStyles = {
  horizontal: {},
  vertical: { flexDirection: 'column', gap: 'var(--space-3)' },
} as const

export const stepStyles = style({
  vars: {
    '--marker-width': 'var(--size-16)',
    '--marker-height': 'var(--size-16)',
  },
  display: 'flex',
  justifyContent: 'space-around',
  width: '100%',
  position: 'relative',
  isolation: 'isolate',
  // 단계를 잇는 선은 마커 가운데를 지나며, 마커가 그 위에 얹힌다.
  '::before': {
    content: '""',
    width: '100%',
    height: 'var(--border-width)',
    background: 'var(--border-base-color)',
    position: 'absolute',
    top: 'calc(var(--marker-height) / 2)',
    left: 0,
  },
})

export const stepOrientationVariantStyles = styleVariants(stepOrientationStyles, o => [o])

export const stepVerticalLineStyles = style({
  '::before': {
    width: 'var(--border-width)',
    height: '100%',
    top: 0,
    left: 'calc(var(--marker-width) / 2)',
  },
})

export const stepItemStyles = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  flex: 1,
  gap: 'var(--space-1)',
  position: 'relative',
  textAlign: 'center',
})

// 세로 단계는 마커 옆에 라벨을 두고, 딸린 내용은 라벨 아래 같은 열에서 이어진다.
export const stepItemVerticalStyles = style({
  display: 'grid',
  gridTemplateColumns: 'auto 1fr',
  alignItems: 'center',
  gap: 'var(--space-2)',
  textAlign: 'left',
})

export const stepMarkerStyles = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
  width: 'var(--marker-width)',
  height: 'var(--marker-height)',
  borderRadius: '50%',
  fontSize: '10px',
  background: 'var(--background-subtle-color)',
  selectors: {
    '[data-active] > &': {
      background: 'var(--background-strong-color)',
      color: 'var(--foreground-on-strong-color)',
    },
  },
})

export const stepLabelStyles = style({
  color: 'var(--foreground-subtle-color)',
  selectors: { '[data-active] > &': { color: 'var(--foreground-base-color)' } },
})

export const stepContentStyles = style({ gridColumn: 2 })

export type StepOrientation = keyof typeof stepOrientationStyles
