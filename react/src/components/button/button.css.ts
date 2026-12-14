import { style, styleVariants } from '@vanilla-extract/css'

// 컴포넌트 토큰은 Lit과 같은 이름(--button-*)을 그대로 쓴다. 바깥에서 재정의하는 계약이 같아야 하기 때문이다.
const tokens = {
  height: '--button-height',
  minWidth: '--button-min-width',
  border: '--button-border',
  paddingInline: '--button-padding-inline',
  borderRadius: '--button-border-radius',
  backgroundColor: '--button-background-color',
  fontSize: '--button-font-size',
  fontWeight: '--button-font-weight',
  textColor: '--button-text-color',
} as const

const token = (name: (typeof tokens)[keyof typeof tokens]) => `var(${name})`

/** 기반 스타일. 기본 스킨 토큰을 선언하고 그 토큰을 소비한다. */
export const buttonBaseStyles = style({
  vars: {
    [tokens.height]: 'var(--size-32)',
    [tokens.minWidth]: 'var(--size-32)',
    [tokens.border]: 'var(--border-transparent)',
    [tokens.paddingInline]: 'var(--space-3)',
    [tokens.borderRadius]: 'var(--border-radius)',
    [tokens.backgroundColor]: 'var(--background-subtle-color)',
    [tokens.fontSize]: 'inherit',
    [tokens.fontWeight]: 'var(--font-weight-normal)',
    [tokens.textColor]: 'var(--foreground-base-color)',
  },
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  // max-content for trailing icons
  width: 'max-content',
  minWidth: token(tokens.minWidth),
  gap: 'var(--space-1)',
  height: token(tokens.height),
  padding: `0 ${token(tokens.paddingInline)}`,
  border: token(tokens.border),
  borderRadius: token(tokens.borderRadius),
  background: token(tokens.backgroundColor),
  boxShadow: 'var(--material-control-shadow)',
  boxSizing: 'border-box',
  fontFamily: 'var(--font-family)',
  fontSize: token(tokens.fontSize),
  fontWeight: token(tokens.fontWeight),
  color: token(tokens.textColor),
  textTransform: 'capitalize',
  whiteSpace: 'nowrap',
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

/** 누름 상태는 표준 aria-pressed로 표현하므로, 스킨도 해당 attribute selector를 단일 기준으로 둔다. */
export const buttonSelectedStyles = style({
  selectors: {
    '&[aria-pressed="true"]': {
      vars: {
        [tokens.backgroundColor]: 'var(--interaction-selected-background-color)',
        [tokens.textColor]: 'var(--interaction-selected-foreground-color)',
        [tokens.border]: 'var(--border-selected)',
      },
    },
  },
})

export const buttonVariantStyles = styleVariants({
  primary: {
    vars: {
      [tokens.backgroundColor]: 'var(--primary-color)',
      [tokens.textColor]: 'var(--foreground-on-primary-color)',
    },
  },
  secondary: {
    vars: {
      [tokens.textColor]: 'var(--foreground-base-color)',
    },
  },
  tertiary: {
    vars: {
      [tokens.backgroundColor]: 'transparent',
      [tokens.textColor]: 'var(--primary-color)',
    },
  },
})

export const buttonSizeStyles = styleVariants({
  medium: {},
  large: {
    vars: {
      [tokens.height]: 'var(--size-48)',
    },
  },
})

/** 파괴적 행동임을 알리는 의도. variant에 따라 바꾸는 토큰이 다르다. */
export const buttonDestructiveStyles = style({
  selectors: {
    [`${buttonVariantStyles.primary}&`]: {
      vars: {
        [tokens.backgroundColor]: 'var(--background-danger-color)',
        [tokens.textColor]: 'var(--foreground-on-danger-color)',
      },
    },
    [`${buttonVariantStyles.secondary}&, ${buttonVariantStyles.tertiary}&`]: {
      vars: {
        [tokens.textColor]: 'var(--foreground-danger-color)',
      },
    },
  },
})

export const buttonFullWidthStyles = style({
  width: '100%',
})
