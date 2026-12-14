import { style } from '@vanilla-extract/css'

// 컴포넌트 토큰은 Lit과 같은 이름(--top-bar-*)을 그대로 쓴다.
export const topBarStyles = style({
  vars: {
    '--top-bar-min-height': 'var(--size-48)',
    '--top-bar-gap': 'var(--space-2)',
  },
  display: 'block',
  background: 'inherit',
})

// 페이지 단위 상단 바라 높이를 스스로 갖고 배경은 부모를 따른다. 고정 위치는 fixed-top이 맡는다.
// 재질은 ::before 형제 레이어가 소유한다. 조상에 backdrop-filter가 걸리면 action 안 popover의 blur가 죽기 때문이다.
export const topBarHeaderStyles = style({
  display: 'flex',
  alignItems: 'center',
  width: '100%',
  minHeight: 'var(--top-bar-min-height)',
  gap: 'var(--top-bar-gap)',
  boxSizing: 'border-box',
  background: 'inherit',
  position: 'relative',
  isolation: 'isolate',
  '::before': {
    background: 'inherit',
    backdropFilter: 'var(--material-chrome-backdrop-filter)',
    WebkitBackdropFilter: 'var(--material-chrome-backdrop-filter)',
    content: '""',
    position: 'absolute',
    inset: 0,
    zIndex: -1,
  },
})

export const topBarTrailingStyles = style({
  display: 'flex',
  gap: 'var(--top-bar-gap)',
  margin: '0 0 0 auto',
})
