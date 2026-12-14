import { style } from '@vanilla-extract/css'

// 컴포넌트 토큰은 Lit과 같은 이름(--bottom-bar-*)을 그대로 쓴다.
export const bottomBarStyles = style({
  vars: {
    '--bottom-bar-margin': 'var(--space-2)',
    '--bottom-bar-border-radius': 'var(--border-radius-large)',
    '--bottom-bar-item-min-width': 'var(--size-48)',
  },
  display: 'block',
})

export const bottomBarNavStyles = style({
  display: 'flex',
  justifyContent: 'space-around',
  margin: 'var(--bottom-bar-margin)',
  border: 'var(--material-chrome-border)',
  borderRadius: 'var(--bottom-bar-border-radius)',
  background: 'var(--material-chrome-background-color)',
  boxShadow: 'var(--material-chrome-shadow)',
  backdropFilter: 'var(--material-chrome-backdrop-filter)',
  WebkitBackdropFilter: 'var(--material-chrome-backdrop-filter)',
  position: 'relative',
})

export const bottomBarItemStyles = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  flex: 1,
  minWidth: 'var(--bottom-bar-item-min-width)',
  paddingBottom: 'var(--space-1)',
  borderRadius: 'var(--border-radius)',
  color: 'var(--foreground-base-color)',
  position: 'relative',
  zIndex: 'var(--material-zindex-elevated)',
  selectors: {
    '&:focus-visible': {
      outline: 'var(--interaction-focus-outline)',
      outlineOffset: 2,
    },
    '&[aria-current="page"]': { color: 'var(--interaction-selected-foreground-color)' },
  },
})

// 아바타 토큰은 아바타 자신의 클래스가 정하므로, 현재 항목에서는 그보다 구체적인 선택자로 덮는다.
export const bottomBarAvatarStyles = style({
  selectors: {
    '[aria-current="page"] > &': {
      vars: { '--avatar-icon-color': 'var(--interaction-selected-foreground-color)' },
    },
  },
})

// 캡션도 연한 글자색 대신 항목 글자색을 쓴다.
export const bottomBarCaptionStyles = style({
  vars: { '--foreground-subtle-color': 'var(--foreground-base-color)' },
})

// 막대 안에는 캡션 아래 자리가 없어, 가운데 놓인 아바타의 오른쪽 위 모서리에 얹는다.
export const bottomBarCurrentIndicatorStyles = style({
  position: 'absolute',
  top: 'var(--space-1)',
  left: 'calc(50% + var(--size-32) / 2)',
  translate: '-50% -50%',
})

export const bottomBarIndicatorStyles = style({
  width: 0,
  borderRadius: 'var(--bottom-bar-border-radius)',
  background: 'var(--interaction-selected-background-color)',
  position: 'absolute',
  top: 0,
  bottom: 0,
  left: 0,
  transform: 'translateX(0)',
  transition: 'transform var(--transition-duration) var(--transition-easing)',
  pointerEvents: 'none',
})
