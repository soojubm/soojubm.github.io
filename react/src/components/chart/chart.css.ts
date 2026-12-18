import { style } from '@vanilla-extract/css'

export const progressRingStyles = style({
  display: 'grid',
  flexShrink: 0,
  placeItems: 'center',
  width: 'var(--size-80)',
  height: 'var(--size-80)',
})

export const progressRingLayerStyles = style({ gridArea: '1 / 1' })

export const progressRingSvgStyles = style([
  progressRingLayerStyles,
  { width: '100%', height: '100%' },
])

export const progressRingCircleStyles = style({
  fill: 'none',
  strokeWidth: 3,
  transform: 'rotate(-90deg)',
  transformOrigin: 'center',
})

export const progressRingTrackStyles = style({ stroke: 'var(--background-subtle-color)' })

// r을 100/2π로 잡아 둘레가 100이므로 offset에 퍼센트를 그대로 뺀다.
export const progressRingValueStyles = style({
  stroke: 'var(--primary-color)',
  strokeLinecap: 'round',
  strokeDasharray: 100,
})

export const stackedBarStyles = style({
  vars: { '--chart-stacked-bar-height': 'var(--size-16)' },
  display: 'flex',
  gap: 'var(--space-1)',
  padding: 'var(--space-1)',
  borderRadius: 'var(--border-radius)',
  background: 'var(--background-subtle-color)',
})

export const stackedBarSegmentStyles = style({
  height: 'var(--chart-stacked-bar-height)',
  borderRadius: 'var(--border-radius)',
})

export const legendStyles = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--space-2)',
})

export const legendItemStyles = style({
  display: 'flex',
  alignItems: 'center',
  gap: 'var(--space-2)',
})

export const legendValueStyles = style({ marginLeft: 'auto' })

// 열 너비는 기본적으로 컨테이너를 고르게 나눠 갖고, --chart-column-width를 줄이면 그 폭으로 모여 가운데에 놓인다.
export const columnChartStyles = style({
  vars: {
    '--chart-column-height': 'var(--size-80)',
    '--chart-column-width': '100%',
    '--chart-column-color': 'var(--background-strong-color)',
  },
  display: 'flex',
  justifyContent: 'center',
  gap: 'var(--space-2)',
})

export const columnStyles = style({
  display: 'flex',
  flex: '0 1 var(--chart-column-width)',
  minWidth: 0,
})

export const columnContentStyles = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 'var(--space-1)',
  width: '100%',
})

export const columnButtonStyles = style({
  padding: 0,
  border: 0,
  background: 'none',
  font: 'inherit',
  color: 'inherit',
  cursor: 'pointer',
})

// 선택할 수 있는 열의 트랙은 부모 버튼의 hover·눌림 상태를 따라 배경이 바뀐다.
export const columnTrackStyles = style({
  display: 'flex',
  alignItems: 'flex-end',
  width: 'var(--chart-column-width)',
  height: 'var(--chart-column-height)',
  borderRadius: 'var(--border-radius)',
  background: 'var(--background-subtle-color)',
  selectors: {
    [`${columnButtonStyles}:hover &`]: { background: 'var(--interaction-hover-background-color)' },
    [`${columnButtonStyles}[aria-pressed="true"] &`]: {
      background: 'var(--interaction-selected-background-color)',
    },
  },
})

export const columnBarStyles = style({
  width: '100%',
  borderRadius: 'var(--border-radius)',
  background: 'var(--chart-column-color)',
})
