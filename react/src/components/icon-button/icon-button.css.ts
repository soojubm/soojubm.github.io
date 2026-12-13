import { style, styleVariants } from '@vanilla-extract/css'

// 컴포넌트 토큰은 Lit과 같은 이름(--icon-button-*)을 그대로 쓴다.
const tokens = {
  width: '--icon-button-width',
  height: '--icon-button-height',
  backgroundColor: '--icon-button-background-color',
  borderRadius: '--icon-button-border-radius',
  border: '--icon-button-border',
  textColor: '--icon-button-text-color',
  shadow: '--icon-button-shadow',
} as const

const token = (name: (typeof tokens)[keyof typeof tokens]) => `var(${name})`

export const iconButtonBaseStyles = style({
  vars: {
    [tokens.width]: 'var(--size-32)',
    [tokens.height]: 'var(--size-32)',
    [tokens.backgroundColor]: 'var(--background-subtle-color)',
    [tokens.borderRadius]: 'var(--border-radius)',
    [tokens.border]: 'var(--border-transparent)',
    [tokens.textColor]: 'var(--foreground-base-color)',
    [tokens.shadow]: 'none',
  },
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: token(tokens.width),
  height: token(tokens.height),
  border: token(tokens.border),
  borderRadius: token(tokens.borderRadius),
  background: token(tokens.backgroundColor),
  boxShadow: token(tokens.shadow),
  color: token(tokens.textColor),
  fontFamily: 'var(--font-family)',
  selectors: {
    // 눌림 상태는 자기 테두리 색을 지키므로 hover가 덮지 않는다.
    '&:hover:not(:disabled, [aria-pressed="true"])': {
      borderColor: 'var(--border-base-color)',
    },
    '&:focus-visible': {
      outline: 'var(--interaction-focus-outline)',
      outlineOffset: '2px',
    },
    '&:disabled': {
      opacity: 'var(--interaction-disabled-opacity)',
      cursor: 'not-allowed',
    },
  },
})

// 눌림 표시는 범용 IconButton만 갖는다. 같은 기반을 쓰는 RevealButton은 눌려도 모양이 그대로다.
// 선택돼도 아이콘이 그대로라 색만으로는 약해 면도 함께 채운다.
export const iconButtonPressedStyles = style({
  selectors: {
    '&[aria-pressed="true"]': {
      vars: {
        [tokens.backgroundColor]: 'var(--interaction-selected-background-color)',
        [tokens.textColor]: 'var(--interaction-selected-foreground-color)',
      },
    },
  },
})

export const iconButtonVariantStyles = styleVariants({
  primary: {
    vars: {
      [tokens.backgroundColor]: 'var(--primary-color)',
      [tokens.textColor]: 'var(--foreground-on-primary-color)',
    },
  },
  secondary: {},
  tertiary: {
    vars: { [tokens.backgroundColor]: 'transparent' },
  },
  elevated: {
    vars: {
      [tokens.borderRadius]: 'var(--border-radius-full)',
      [tokens.border]: 'var(--border)',
      [tokens.backgroundColor]: 'var(--background-base-color)',
      [tokens.shadow]: 'var(--material-elevated-shadow)',
    },
    selectors: {
      // 테두리가 이미 hover 테두리 색이라 테두리로는 hover가 보이지 않는다. 면 색을 바꿔 알린다.
      '&:hover:not(:disabled, [aria-pressed="true"])': {
        vars: { [tokens.backgroundColor]: 'var(--interaction-hover-background-color)' },
      },
    },
  },
})

export const iconButtonSizeStyles = styleVariants({
  medium: {},
  small: {
    vars: {
      [tokens.width]: 'var(--size-24)',
      [tokens.height]: 'var(--size-24)',
    },
  },
})

export const iconButtonDestructiveStyles = style({
  selectors: {
    [`${iconButtonVariantStyles.primary}&`]: {
      vars: {
        [tokens.backgroundColor]: 'var(--background-danger-color)',
        [tokens.textColor]: 'var(--foreground-on-danger-color)',
      },
    },
    [[
      `${iconButtonVariantStyles.secondary}&`,
      `${iconButtonVariantStyles.tertiary}&`,
      `${iconButtonVariantStyles.elevated}&`,
    ].join(', ')]: {
      vars: { [tokens.textColor]: 'var(--foreground-danger-color)' },
    },
  },
})

// 현재 위치는 아래 점 대신 색으로 알린다. 아이콘 버튼은 세로로도 쌓여, 점이 다음 버튼과 겹친다.
// primary는 면 색이 선택 글자색과 같거나 비슷해 아이콘이 묻히므로 뺀다.
export const iconButtonCurrentStyles = style({
  selectors: {
    [`:not(${iconButtonVariantStyles.primary})&[aria-current]:not([aria-current="false"])`]: {
      vars: { [tokens.textColor]: 'var(--interaction-selected-foreground-color)' },
    },
  },
})
