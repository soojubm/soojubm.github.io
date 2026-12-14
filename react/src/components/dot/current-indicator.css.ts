import { style } from '@vanilla-extract/css'

export const currentIndicatorStyles = style({
  display: 'inline-flex',
  flexShrink: 0,
})

// 툴팁은 트리거 위에서 열리므로, 점이 아니라 24 영역 전체를 트리거로 잡고 점은 가운데 둔다.
export const currentIndicatorTriggerStyles = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 'var(--size-24)',
  height: 'var(--size-24)',
})
