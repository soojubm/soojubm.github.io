import { style, styleVariants } from '@vanilla-extract/css'

// 컴포넌트 토큰은 Lit과 같은 이름(--avatar-*)을 그대로 쓴다.
const tokens = {
  width: '--avatar-width',
  height: '--avatar-height',
  backgroundColor: '--avatar-background-color',
  iconColor: '--avatar-icon-color',
  border: '--avatar-border',
  borderRadius: '--avatar-border-radius',
  fontSize: '--avatar-font-size',
} as const

const token = (name: (typeof tokens)[keyof typeof tokens]) => `var(${name})`

export const avatarBaseStyles = style({
  vars: {
    [tokens.width]: 'var(--size-40)',
    [tokens.height]: 'var(--size-40)',
    [tokens.backgroundColor]: 'var(--background-subtle-color)',
    [tokens.iconColor]: 'var(--foreground-base-color)',
    [tokens.border]: 'var(--border-transparent)',
    [tokens.borderRadius]: 'var(--border-radius)',
    [tokens.fontSize]: 'var(--font-size-18)',
  },
  display: 'inline-flex',
  flexShrink: 0,
  alignItems: 'center',
  justifyContent: 'center',
  width: token(tokens.width),
  height: token(tokens.height),
  maxHeight: token(tokens.height),
  fontSize: token(tokens.fontSize),
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'center',
  backgroundColor: token(tokens.backgroundColor),
  border: token(tokens.border),
  borderRadius: token(tokens.borderRadius),
  boxSizing: 'border-box',
  position: 'relative',
  color: token(tokens.iconColor),
})

export const avatarSizeStyles = styleVariants({
  '80': {
    vars: {
      [tokens.width]: 'var(--size-80)',
      [tokens.height]: 'var(--size-80)',
      [tokens.fontSize]: 'var(--font-size-32)',
    },
  },
  '48': {
    vars: {
      [tokens.width]: 'var(--size-48)',
      [tokens.height]: 'var(--size-48)',
      [tokens.fontSize]: 'var(--font-size-24)',
    },
  },
  '40': {},
  '32': {
    vars: {
      [tokens.width]: 'var(--size-32)',
      [tokens.height]: 'var(--size-32)',
      [tokens.fontSize]: 'var(--font-size-12)',
    },
  },
})

export const avatarShapeStyles = styleVariants({
  square: {},
  circle: { vars: { [tokens.borderRadius]: 'var(--border-radius-full)' } },
})

export const avatarVariantStyles = styleVariants({
  primary: { border: token(tokens.border) },
  secondary: {
    vars: {
      [tokens.backgroundColor]: 'var(--background-base-color)',
      [tokens.border]: 'var(--border)',
    },
  },
  tertiary: {
    vars: { [tokens.backgroundColor]: 'transparent', [tokens.border]: 'none' },
    boxShadow: 'none',
  },
})

export const avatarImageStyles = style({
  width: '100%',
  height: '100%',
  borderRadius: token(tokens.borderRadius),
  objectFit: 'cover',
})
