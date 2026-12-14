import { keyframes, style, styleVariants } from '@vanilla-extract/css'

const spin = keyframes({ to: { transform: 'rotate(360deg)' } })

// 컴포넌트 토큰은 Lit과 같은 이름(--spinner-*)을 그대로 쓴다.
export const spinnerStyles = style({
  vars: {
    '--spinner-width': '1em',
    '--spinner-height': '1em',
    '--spinner-track-color': 'transparent',
    '--spinner-indicator-color': 'currentColor',
  },
  display: 'inline-flex',
  alignItems: 'center',
  gap: 'var(--space-2)',
  boxSizing: 'border-box',
  font: 'inherit',
  color: 'inherit',
})

export const spinnerVariantStyles = styleVariants({
  element: {},
  section: {
    vars: {
      '--spinner-width': 'var(--size-32)',
      '--spinner-height': 'var(--size-32)',
      '--spinner-track-color': 'var(--border-base-color)',
      '--spinner-indicator-color': 'var(--primary-color)',
    },
    flexDirection: 'column',
  },
})

export const spinnerIndicatorStyles = style({
  flexShrink: 0,
  width: 'var(--spinner-width)',
  height: 'var(--spinner-height)',
  border: 'calc(var(--border-width) * 2) solid var(--spinner-track-color)',
  borderTopColor: 'var(--spinner-indicator-color)',
  borderRadius: '50%',
  boxSizing: 'border-box',
  animation: `${spin} var(--transition-duration-loop) linear infinite`,
})

export const spinnerLabelStyles = style({
  fontSize: 'var(--font-size-14)',
  color: 'var(--foreground-subtle-color)',
})
