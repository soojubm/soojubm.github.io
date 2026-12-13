import { style } from '@vanilla-extract/css'

// 컴포넌트 토큰은 Lit과 같은 이름(--slider-*)을 그대로 쓴다.
export const sliderStyles = style({
  vars: {
    '--slider-track-height': 'var(--space-2)',
    '--slider-thumb-size': 'var(--size-16)',
    '--slider-thumb-hit-size': 'var(--size-32)',
    '--slider-track-background-color': 'var(--background-subtle-color)',
    '--slider-fill-background-color': 'var(--interaction-selected-foreground-color)',
    '--slider-thumb-background-color': 'var(--background-base-color)',
  },
  display: 'grid',
  gridTemplateColumns: '1fr auto',
  alignItems: 'center',
  boxSizing: 'border-box',
  font: 'inherit',
  color: 'inherit',
})

export const sliderLabelStyles = style({
  cursor: 'pointer',
})

// 손잡이는 선택 범위 크기의 상자로 두고, 보이는 원은 투명한 테두리로 줄여 안쪽에만 그린다.
// 윤곽선은 테두리가 투명이라 안쪽 inset 그림자로 그린다.
const thumbStyles = {
  width: 'var(--slider-thumb-hit-size)',
  height: 'var(--slider-thumb-hit-size)',
  border: 'calc((var(--slider-thumb-hit-size) - var(--slider-thumb-size)) / 2) solid transparent',
  borderRadius: 'var(--border-radius-full)',
  boxSizing: 'border-box',
  background: 'var(--slider-thumb-background-color)',
  backgroundClip: 'padding-box',
  boxShadow: 'inset 0 0 0 var(--border-width) var(--border-base-color)',
} as const

const trackStyles = {
  height: 'var(--slider-track-height)',
  borderRadius: 'var(--border-radius)',
} as const

export const sliderInputStyles = style({
  vars: {
    // 손잡이 중심은 양 끝에서 손잡이 상자 반 개만큼 안쪽이라 채움 길이도 그만큼 보정한다.
    '--slider-fill-end':
      'calc(var(--slider-thumb-hit-size) / 2 + (100% - var(--slider-thumb-hit-size)) * var(--slider-progress))',
  },
  appearance: 'none',
  gridColumn: '1 / -1',
  width: '100%',
  height: 'var(--slider-thumb-hit-size)',
  margin: 0,
  background: 'transparent',
  cursor: 'pointer',
  selectors: {
    '&:disabled': {
      opacity: 'var(--interaction-disabled-opacity)',
      cursor: 'not-allowed',
    },
    '&::-webkit-slider-thumb': {
      ...thumbStyles,
      appearance: 'none',
      marginTop: 'calc((var(--slider-track-height) - var(--slider-thumb-hit-size)) / 2)',
    },
    '&::-moz-range-thumb': thumbStyles,
    '&:focus-visible': { outline: 'none' },
    '&:focus-visible::-webkit-slider-thumb': {
      outline: 'var(--interaction-focus-outline)',
      outlineOffset: 2,
    },
    '&:focus-visible::-moz-range-thumb': {
      outline: 'var(--interaction-focus-outline)',
      outlineOffset: 2,
    },
    '&::-webkit-slider-runnable-track': {
      ...trackStyles,
      background:
        'linear-gradient(to right, var(--slider-fill-background-color) var(--slider-fill-end), var(--slider-track-background-color) var(--slider-fill-end))',
    },
    '&::-moz-range-track': {
      ...trackStyles,
      background: 'var(--slider-track-background-color)',
    },
    '&::-moz-range-progress': {
      ...trackStyles,
      background: 'var(--slider-fill-background-color)',
    },
  },
})
