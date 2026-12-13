import { style } from '@vanilla-extract/css'

// 폭은 좁은 레이아웃 폭에 고정한다. 나머지 --overlay-panel-* 기본값은 sheet 컨테이너가 선언한다.
export const dialogStyles = style({
  vars: {
    '--overlay-panel-min-width': 'var(--layout-width-narrow)',
    '--overlay-panel-max-width': 'var(--layout-width-narrow)',
  },
})

// fff-status-message > fff-text-block(level 3, centered)
export const dialogMessageStyles = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 'var(--space-2)',
  width: '100%',
})

export const dialogHeadingStyles = style({
  margin: 0,
  fontSize: 'var(--font-size-18)',
  lineHeight: 'var(--font-line-height-28)',
  fontWeight: 'var(--font-weight-bold)',
  textAlign: 'center',
})

export const dialogDescriptionStyles = style({
  display: 'block',
  maxWidth: 'var(--layout-width-small)',
  fontSize: 'var(--font-size-14)',
  lineHeight: 'var(--font-line-height-24)',
  textAlign: 'center',
})
