import { style } from '@vanilla-extract/css'

// 컴포넌트 토큰은 Lit과 같은 이름(--switch-*)을 그대로 쓴다.
export const switchRootStyles = style({
  vars: {
    '--switch-width': 'var(--size-32)',
    '--switch-height': 'var(--size-16)',
    '--switch-border-radius': 'var(--border-radius)',
    '--switch-background-color': 'var(--background-subtle-color)',
    '--switch-thumb-size': 'var(--switch-height)',
    '--switch-thumb-border': 'var(--border)',
    '--switch-thumb-background-color': 'var(--background-base-color)',
  },
  display: 'block',
  position: 'relative',
  height: 'var(--switch-height)',
  boxSizing: 'border-box',
  font: 'inherit',
  color: 'inherit',
})

export const switchInputStyles = style({
  position: 'absolute',
  inset: 'calc(var(--space-2) * -1)',
  inlineSize: '100%',
  margin: 0,
  opacity: 0,
})

export const switchLabelStyles = style({
  display: 'flex',
  gap: 'var(--space-2)',
  lineHeight: 'var(--switch-height)',
  cursor: 'pointer',
  selectors: {
    '&::before': {
      content: "''",
      display: 'block',
      width: 'var(--switch-width)',
      height: 'var(--switch-height)',
      borderRadius: 'var(--switch-border-radius)',
      boxSizing: 'border-box',
      background: 'var(--switch-background-color)',
      transition: 'all var(--transition-duration) var(--transition-easing)',
    },
    // 썸은 기준 상자(root)의 왼쪽 위에 놓인다.
    '&::after': {
      content: "''",
      display: 'block',
      position: 'absolute',
      left: 0,
      top: 0,
      width: 'var(--switch-thumb-size)',
      height: 'var(--switch-thumb-size)',
      border: 'var(--switch-thumb-border)',
      borderRadius: 'var(--switch-border-radius)',
      boxSizing: 'border-box',
      background: 'var(--switch-thumb-background-color)',
      transition: 'transform var(--transition-duration) var(--transition-easing)',
    },
    [`${switchInputStyles}:focus-visible + &::before`]: {
      outline: 'var(--interaction-focus-outline)',
      outlineOffset: 2,
    },
    [`${switchInputStyles}:checked + &`]: {
      vars: { '--switch-background-color': 'var(--interaction-selected-foreground-color)' },
    },
    // 이동 거리는 트랙 너비에서 썸 크기를 뺀 값이다.
    [`${switchInputStyles}:checked + &::after`]: {
      transform: 'translateX(calc(var(--switch-width) - var(--switch-thumb-size)))',
    },
    [`${switchInputStyles}:disabled + &`]: {
      opacity: 'var(--interaction-disabled-opacity)',
      cursor: 'not-allowed',
    },
  },
})
