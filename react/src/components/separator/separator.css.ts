import { style, styleVariants } from '@vanilla-extract/css'

// 컴포넌트 토큰은 Lit과 같은 이름(--separator-*)을 그대로 쓴다.
export const separatorStyles = style({
  vars: {
    '--separator-margin': 'var(--space-3)',
    '--separator-border': 'var(--border)',
    '--separator-foreground-background-color': 'var(--background-base-color)',
  },
  position: 'relative',
})

export const separatorLevelStyles = styleVariants({
  element: {},
  section: { vars: { '--separator-margin': 'var(--space-8)' } },
})

export const separatorLineStyles = style({
  position: 'relative',
  zIndex: 'var(--material-zindex-base)',
  width: '100%',
  margin: 'var(--separator-margin) 0',
  borderTop: 'var(--separator-border)',
})

// 가운데 레이블 박스.
export const separatorLabelStyles = style({
  position: 'absolute',
  top: '50%',
  left: '50%',
  zIndex: 'var(--material-zindex-elevated)',
  display: 'block',
  padding: '0 var(--separator-margin)',
  background: 'var(--separator-foreground-background-color)',
  transform: 'translate(-50%, -50%)',
})
