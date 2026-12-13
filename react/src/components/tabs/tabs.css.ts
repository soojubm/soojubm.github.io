import { style, styleVariants } from '@vanilla-extract/css'

// 컴포넌트 토큰은 Lit과 같은 이름(--tablist-*, --tab-*)을 그대로 쓴다.
export const tabListBaseStyles = style({
  vars: {
    '--tablist-indicator-background-color': 'var(--interaction-selected-foreground-color)',
    '--tablist-border-color': 'var(--border-base-color)',
    '--tablist-border-width': 'var(--border-width)',
    '--tablist-pill-indicator-background-color': 'var(--interaction-selected-background-color)',
    '--tablist-pill-indicator-border': 'var(--border-selected)',
  },
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  boxSizing: 'border-box',
  width: 'max-content',
  minWidth: 0,
  maxWidth: '100%',
  overflowX: 'auto',
  overflowY: 'hidden',
  scrollbarWidth: 'none',
  selectors: {
    '&::-webkit-scrollbar': { display: 'none' },
  },
})

// 인디케이터는 탭보다 먼저 렌더해 탭 뒤에 깔고 z-index를 주지 않는다.
export const tabIndicatorStyles = style({
  position: 'absolute',
  left: 0,
  boxSizing: 'border-box',
  transition:
    'transform var(--transition-duration) var(--transition-easing), width var(--transition-duration) var(--transition-easing)',
  willChange: 'transform, width',
})

export const tabListVariantStyles = styleVariants({
  line: {
    // 스크롤 컨테이너는 border 영역의 자식을 잘라내므로, 기준선을 안쪽 그림자로 그려 인디케이터와 같은 줄에 둔다.
    width: '100%',
    boxShadow: 'inset 0 calc(var(--tablist-border-width) * -1) 0 var(--tablist-border-color)',
  },
  pill: {},
  text: { gap: 'var(--space-4)' },
})

export const tabIndicatorVariantStyles = styleVariants({
  line: {
    bottom: 0,
    height: 'var(--tablist-border-width)',
    backgroundColor: 'var(--tablist-indicator-background-color)',
  },
  pill: {
    height: 'var(--size-32)',
    top: 0,
    backgroundColor: 'var(--tablist-pill-indicator-background-color)',
    border: 'var(--tablist-pill-indicator-border)',
    borderRadius: 'var(--border-radius)',
  },
  text: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    top: 'var(--space-1-minus)',
    height: 'var(--size-16)',
  },
})

// fff-dot(tone gray, size 6)
export const tabDotStyles = style({
  display: 'inline-block',
  flexShrink: 0,
  width: 6,
  height: 6,
  borderRadius: '50%',
  backgroundColor: 'var(--background-strong-color)',
})

export const tabStyles = style({
  vars: {
    '--tab-height': 'var(--size-32)',
    '--tab-padding-inline': 'var(--space-3)',
    '--tab-font-size': 'var(--font-size-14)',
    '--tab-text-color': 'var(--foreground-subtle-color)',
  },
  position: 'relative',
  display: 'inline-flex',
  flexShrink: 0,
  selectors: {
    '&[aria-selected="true"]': {
      vars: { '--tab-text-color': 'var(--interaction-selected-foreground-color)' },
    },
    '&:focus-visible': {
      outline: 'var(--interaction-focus-outline)',
      outlineOffset: 2,
    },
  },
})

// 글자 크기는 페이지 제목(heading level 1)과 같은 단계다. 탭 토큰은 탭 요소 자신에게 재할당한다.
export const tabTextVariantStyles = style({
  vars: {
    '--tab-height': 'var(--size-48)',
    '--tab-padding-inline': '0',
    '--tab-font-size': 'var(--font-size-24)',
  },
  fontWeight: 'var(--font-weight-bold)',
  selectors: {
    '&[aria-selected="true"]': {
      vars: { '--tab-text-color': 'var(--foreground-base-color)' },
    },
  },
})

export const tabContentStyles = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  height: 'var(--tab-height)',
  padding: '0 var(--tab-padding-inline)',
  whiteSpace: 'nowrap',
  fontSize: 'var(--tab-font-size)',
  color: 'var(--tab-text-color)',
  cursor: 'pointer',
  userSelect: 'none',
  transition:
    'color var(--transition-duration) var(--transition-easing), font-weight var(--transition-duration) var(--transition-easing)',
})
