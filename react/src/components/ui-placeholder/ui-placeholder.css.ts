import { style, styleVariants } from '@vanilla-extract/css'

// 컴포넌트 토큰은 Lit과 같은 이름(--ui-placeholder-*)을 그대로 쓴다.
export const uiPlaceholderStyles = style({
  vars: {
    '--ui-placeholder-width': '100%',
    '--ui-placeholder-height': 'var(--size-80)',
    '--ui-placeholder-background-color': 'var(--primary-subtle-color)',
    '--ui-placeholder-border': 'var(--border-transparent)',
    '--ui-placeholder-border-radius': 'var(--border-radius-large)',
  },
  display: 'block',
  width: 'var(--ui-placeholder-width)',
})

export const uiPlaceholderVariantStyles = styleVariants({
  avatar: {
    vars: {
      '--ui-placeholder-width': 'var(--size-48)',
      '--ui-placeholder-height': 'var(--size-48)',
      '--ui-placeholder-border-radius': 'var(--border-radius-full)',
    },
  },
  heading: {
    vars: { '--ui-placeholder-width': '50%', '--ui-placeholder-height': 'var(--size-24)' },
  },
  text: {
    vars: { '--ui-placeholder-width': '70%', '--ui-placeholder-height': 'var(--size-16)' },
  },
  slot: {
    vars: {
      '--ui-placeholder-border': 'var(--border-width) dashed var(--foreground-subtle-color)',
      '--ui-placeholder-background-color': 'transparent',
      '--ui-placeholder-border-radius': 'var(--border-radius)',
    },
  },
})

const spaces = {
  '0': '0px',
  '1': 'var(--space-1)',
  '2': 'var(--space-2)',
  '3': 'var(--space-3)',
  '4': 'var(--space-4)',
  '6': 'var(--space-6)',
  '8': 'var(--space-8)',
  '12': 'var(--space-12)',
  '16': 'var(--space-16)',
  '24': 'var(--space-24)',
  subsection: 'var(--space-subsection)',
  section: 'var(--space-section)',
  'section-large': 'var(--space-section-large)',
}

export type UiPlaceholderSpace = keyof typeof spaces
export type UiPlaceholderVariant = keyof typeof uiPlaceholderVariantStyles

export const uiPlaceholderSpaceStyles = styleVariants(spaces, value => ({
  vars: { '--ui-placeholder-height': value },
}))

export const uiPlaceholderBoxStyles = style({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  width: '100%',
  height: 'var(--ui-placeholder-height)',
  boxSizing: 'border-box',
  border: 'var(--ui-placeholder-border)',
  borderRadius: 'var(--ui-placeholder-border-radius)',
  background: 'var(--ui-placeholder-background-color)',
})

// 간격 단계를 보여 줄 때는 면을 지우고 왼쪽 세로줄로 높이만 드러낸다.
export const uiPlaceholderSpaceBoxStyles = style({
  gap: 'var(--space-2)',
  background: 'transparent',
  selectors: {
    '&::before': {
      content: '""',
      alignSelf: 'stretch',
      width: 'var(--space-1)',
      background: 'var(--primary-color)',
    },
  },
})
