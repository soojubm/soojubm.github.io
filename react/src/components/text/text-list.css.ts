import { style } from '@vanilla-extract/css'

// 컴포넌트 토큰은 Lit과 같은 이름(--list-marker-*, --marker-*)을 그대로 쓴다.
export const textListStyles = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--space-1)',
  maxWidth: 'var(--layout-width-small)',
  margin: 0,
  padding: 0,
})

// 들여쓰기는 padding 없이 마커와 gap으로 만든다.
export const textListItemStyles = style({
  display: 'flex',
  alignItems: 'flex-start',
  gap: 'var(--space-2)',
  listStyle: 'none',
})

export const listMarkerStyles = style({
  vars: {
    '--marker-width': 'var(--size-16)',
    '--marker-height': 'var(--size-16)',
    '--list-marker-background-color': 'var(--background-strong-color)',
    '--list-marker-text-color': 'var(--foreground-on-strong-color)',
  },
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
  width: 'var(--marker-width)',
  height: 'var(--marker-height)',
  borderRadius: '50%',
  fontSize: '10px',
  background: 'var(--list-marker-background-color)',
  color: 'var(--list-marker-text-color)',
  // 마커는 항목 첫 줄의 글자 가운데에 맞춘다.
  marginTop: 'var(--space-1)',
})

// 체크는 배경 없이 기호만 두므로 글자색을 일반 전경색으로 맞춘다.
export const listMarkerCheckStyles = style({
  vars: {
    '--list-marker-background-color': 'transparent',
    '--list-marker-text-color': 'var(--foreground-base-color)',
  },
})

export const listMarkerCheckIconStyles = style({ width: '0.5rem', height: '0.5rem' })
