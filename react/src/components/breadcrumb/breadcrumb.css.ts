import { style } from '@vanilla-extract/css'

// 컴포넌트 토큰은 Lit과 같은 이름(--breadcrumb-*)을 그대로 쓴다.
export const breadcrumbStyles = style({
  vars: {
    '--breadcrumb-item-text-color': 'var(--foreground-base-color)',
    '--breadcrumb-item-current-text-color': 'var(--primary-color)',
    '--breadcrumb-divider-text-color': 'var(--border-base-color)',
    '--breadcrumb-divider-margin': 'var(--space-3)',
  },
  display: 'flex',
  alignItems: 'center',
  width: '100%',
  // 가로만 잘라 긴 경로를 truncate하고, focus 링이 위아래로 잘리지 않게 세로는 연다.
  overflowX: 'clip',
  overflowY: 'visible',
})

export const breadcrumbDividerStyles = style({
  margin: '0 var(--breadcrumb-divider-margin)',
  color: 'var(--breadcrumb-divider-text-color)',
})

export const breadcrumbItemStyles = style({
  borderRadius: 'var(--border-radius)',
  color: 'var(--breadcrumb-item-text-color)',
  whiteSpace: 'nowrap',
  selectors: {
    '&[aria-current="page"]': { color: 'var(--breadcrumb-item-current-text-color)' },
    '&:focus-visible': {
      outline: 'var(--interaction-focus-outline)',
      outlineOffset: 2,
    },
  },
})

export const breadcrumbCurrentIndicatorStyles = style({
  display: 'inline-flex',
  flexShrink: 0,
})

// 툴팁은 트리거 위에서 열리므로, 점이 아니라 24 영역 전체를 트리거로 잡고 점은 가운데 둔다.
export const breadcrumbCurrentIndicatorTriggerStyles = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 'var(--size-24)',
  height: 'var(--size-24)',
})
