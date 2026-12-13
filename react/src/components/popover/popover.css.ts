import { style, styleVariants } from '@vanilla-extract/css'

// 컴포넌트 토큰은 Lit과 같은 이름(--overlay-panel-*)을 그대로 쓴다. 바깥이 패널 크기를 정하는 계약이 같아야 한다.
const tokens = {
  minWidth: '--overlay-panel-min-width',
  maxWidth: '--overlay-panel-max-width',
  height: '--overlay-panel-height',
  maxHeight: '--overlay-panel-max-height',
  gap: '--overlay-panel-gap',
  padding: '--overlay-panel-padding',
  borderRadius: '--overlay-panel-border-radius',
} as const

// 트리거 좌표. 열릴 때 재서 인라인 custom property로 싣는다.
export const anchorVariables = {
  left: '--popover-anchor-left',
  top: '--popover-anchor-top',
  width: '--popover-anchor-width',
  height: '--popover-anchor-height',
} as const

const token = (name: (typeof tokens)[keyof typeof tokens]) => `var(${name})`

// 트리거와 같은 자리·크기의 투명한 박스. 패널이 이 박스를 기준으로 놓인다.
export const popoverStyles = style({
  vars: {
    // 트리거가 아이콘 버튼처럼 좁아도 패널이 그 폭으로 눌리지 않게 하는 바닥값
    [tokens.minWidth]: '240px',
    [tokens.maxWidth]: 'none',
    [tokens.height]: 'auto',
    // 길어진 목록은 패널을 키우지 않고 안쪽 스크롤 영역이 스크롤한다
    [tokens.maxHeight]: 'min(400px, 50vh)',
    [tokens.gap]: 'var(--space-2)',
    [tokens.padding]: 'var(--space-2)',
    [tokens.borderRadius]: 'var(--border-radius)',
    '--popover-offset': 'var(--space-1)',
  },
  display: 'block',
  width: `var(${anchorVariables.width})`,
  height: `var(${anchorVariables.height})`,
  // 박스가 트리거 위를 덮어 클릭을 가로채지 않도록, 눌리는 것은 열린 패널뿐이다
  pointerEvents: 'none',

  position: 'fixed',
  top: `var(${anchorVariables.top})`,
  left: `var(${anchorVariables.left})`,
  zIndex: 'var(--material-zindex-popover)',
  selectors: {
    // 열릴 때 포커스를 받는 표면은 트리거 크기의 투명 박스라 윤곽선을 그리지 않는다
    '&:focus': { outline: 'none' },
  },
})

export const popoverPanelStyles = style({
  vars: {
    // 트리거에 붙은 모서리에서 자라나도록, placement가 원점을 축별로 뒤집는다
    '--popover-origin-block': 'top',
    '--popover-origin-inline': 'left',
  },
  display: 'flex',
  flexDirection: 'column',
  minWidth: token(tokens.minWidth),
  maxWidth: token(tokens.maxWidth),
  height: token(tokens.height),
  maxHeight: token(tokens.maxHeight),
  gap: token(tokens.gap),
  // 스크롤바가 패널 가장자리에 붙도록 패널 padding은 스크롤 영역 안쪽으로 옮긴다
  padding: 0,
  border: 'var(--material-overlay-border)',
  borderRadius: token(tokens.borderRadius),
  boxShadow: 'var(--material-overlay-shadow)',
  background: 'var(--background-base-color)',
  boxSizing: 'border-box',
  overflow: 'hidden',

  position: 'absolute',
  top: 'calc(100% + var(--popover-offset))',
  left: 0,
  right: 0,
  isolation: 'isolate',

  // 컴포넌트는 늘 떠 있는 빈 박스다. 뜨고 지는 것은 패널만의 상태다.
  opacity: 0,
  visibility: 'hidden',
  pointerEvents: 'none',
  transform: 'scale(0.96)',
  transformOrigin: 'var(--popover-origin-block) var(--popover-origin-inline)',
  transition:
    'opacity var(--transition-duration-close) var(--transition-easing), transform var(--transition-duration-close) var(--transition-easing), visibility 0s linear var(--transition-duration-close)',
  selectors: {
    // 재질은 ::before 레이어가 소유한다. 조상 backdrop-filter가 자손 blur를 죽이기 때문이다.
    '&::before': {
      content: '""',
      position: 'absolute',
      inset: 0,
      zIndex: -1,
      borderRadius: 'inherit',
      background: 'var(--material-overlay-background-color)',
      backdropFilter: 'var(--material-overlay-backdrop-filter)',
      WebkitBackdropFilter: 'var(--material-overlay-backdrop-filter)',
    },
    '&[data-open="true"]': {
      opacity: 1,
      visibility: 'visible',
      pointerEvents: 'auto',
      transform: 'scale(1)',
      transition:
        'opacity var(--transition-duration-open) var(--transition-easing-open), transform var(--transition-duration-open) var(--transition-easing-open), visibility 0s',
    },
  },
})

export const popoverPlacementStyles = styleVariants({
  'bottom-start': {},
  'bottom-end': {
    vars: { '--popover-origin-inline': 'right' },
    left: 'auto',
    right: 0,
  },
  'top-start': {
    vars: { '--popover-origin-block': 'bottom' },
    top: 'auto',
    bottom: 'calc(100% + var(--popover-offset))',
  },
  'top-end': {
    vars: { '--popover-origin-block': 'bottom', '--popover-origin-inline': 'right' },
    top: 'auto',
    bottom: 'calc(100% + var(--popover-offset))',
    left: 'auto',
    right: 0,
  },
})

// fff-scroll(column)과 같은 스크롤 영역
export const popoverScrollStyles = style({
  display: 'flex',
  flexDirection: 'column',
  flex: '1 1 auto',
  minWidth: 0,
  minHeight: 0,
  maxWidth: '100%',
  maxHeight: '100%',
  padding: token(tokens.padding),
  boxSizing: 'border-box',
  overflowX: 'hidden',
  overflowY: 'auto',
  selectors: {
    '&::-webkit-scrollbar': { width: '0.5rem', height: '0.5rem', padding: '0.125rem', opacity: 0 },
    '&::-webkit-scrollbar-track': { background: 'inherit' },
    '&::-webkit-scrollbar-thumb': {
      margin: '0.125rem',
      background: 'var(--border-base-color)',
      borderRadius: 'var(--border-radius)',
    },
    '&::-webkit-scrollbar-button': { display: 'none', backgroundColor: 'inherit' },
    '&::-webkit-scrollbar-corner': { backgroundColor: 'inherit' },
    '&:hover::-webkit-scrollbar-thumb': { background: 'var(--background-strong-color)' },
  },
})
