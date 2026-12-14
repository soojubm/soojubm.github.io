import { style } from '@vanilla-extract/css'

// 컴포넌트 토큰은 Lit과 같은 이름(--link-*)을 그대로 쓴다.
export const linkStyles = style({
  vars: {
    '--link-text-color': 'var(--primary-color)',
    '--link-gap': 'var(--space-1)',
  },
  display: 'inline-flex',
  alignItems: 'center',
  gap: 'var(--link-gap)',
  borderRadius: 'var(--border-radius)',
  textDecoration: 'underline',
  textDecorationSkipInk: 'auto',
  lineHeight: 'inherit',
  color: 'var(--link-text-color)',
  selectors: {
    '&:focus-visible': {
      outline: 'var(--interaction-focus-outline)',
      outlineOffset: 2,
    },
  },
})
