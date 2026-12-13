import { style } from '@vanilla-extract/css'

// 컴포넌트 토큰은 Lit과 같은 이름(--toast-*)을 그대로 쓴다.
const tokens = {
  minWidth: '--toast-min-width',
  minHeight: '--toast-min-height',
  gap: '--toast-gap',
  backgroundColor: '--toast-background-color',
  textColor: '--toast-text-color',
  borderRadius: '--toast-border-radius',
  paddingBlock: '--toast-padding-block',
  paddingInline: '--toast-padding-inline',
  offset: '--toast-offset',
} as const

const token = (name: (typeof tokens)[keyof typeof tokens]) => `var(${name})`

export const toastStyles = style({
  vars: {
    [tokens.minWidth]: '25vw',
    [tokens.minHeight]: 'var(--size-48)',
    [tokens.gap]: 'var(--space-2)',
    [tokens.backgroundColor]: 'var(--background-strong-color)',
    [tokens.textColor]: 'var(--foreground-on-strong-color)',
    [tokens.borderRadius]: 'var(--border-radius-large)',
    [tokens.paddingBlock]: 'var(--space-2)',
    [tokens.paddingInline]: 'var(--space-4)',
    [tokens.offset]: 'var(--space-4)',
  },
  display: 'flex',
  minWidth: token(tokens.minWidth),
  alignItems: 'center',
  minHeight: token(tokens.minHeight),
  gap: token(tokens.gap),
  padding: `${token(tokens.paddingBlock)} ${token(tokens.paddingInline)}`,
  borderRadius: token(tokens.borderRadius),
  background: token(tokens.backgroundColor),
  color: token(tokens.textColor),
  boxSizing: 'border-box',
  fontFamily: 'var(--font-family)',
  fontSize: 'var(--font-size-14)',
  lineHeight: 'var(--font-line-height-24)',

  position: 'fixed',
  bottom: token(tokens.offset),
  left: '50%',
  zIndex: 'var(--material-zindex-toast)',

  // 컴포넌트가 표면 자체라 여기서 뜨고 진다. 닫힐 때만 visibility를 지연시킨다.
  opacity: 0,
  visibility: 'hidden',
  pointerEvents: 'none',
  transform: `translateX(-50%) translateY(calc(100% + ${token(tokens.offset)}))`,
  transition:
    'opacity var(--transition-duration) var(--transition-easing), transform var(--transition-duration) var(--transition-easing), visibility 0s linear var(--transition-duration)',
  selectors: {
    '&[data-open="true"]': {
      opacity: 1,
      visibility: 'visible',
      pointerEvents: 'auto',
      transform: 'translateX(-50%) translateY(0)',
      transition:
        'opacity var(--transition-duration) var(--transition-easing-open), transform var(--transition-duration) var(--transition-easing-open), visibility 0s',
    },
  },
})
