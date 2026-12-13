import { style, styleVariants } from '@vanilla-extract/css'

import { scrollColumnStyles } from '../../styles/scroll.css'

// 컴포넌트 토큰은 Lit과 같은 이름(--overlay-panel-*, --backdrop-*)을 그대로 쓴다.
const tokens = {
  minWidth: '--overlay-panel-min-width',
  maxWidth: '--overlay-panel-max-width',
  height: '--overlay-panel-height',
  maxHeight: '--overlay-panel-max-height',
  gap: '--overlay-panel-gap',
  padding: '--overlay-panel-padding',
  borderRadius: '--overlay-panel-border-radius',
} as const

const token = (name: (typeof tokens)[keyof typeof tokens]) => `var(${name})`

// 화면 전체를 덮는 고정 컨테이너. backdrop과 패널을 한 번에 띄우고 내린다.
// 닫힐 때만 visibility를 지연시켜 fade-out이 끝난 뒤에 접근성 트리와 히트 테스트에서 빠지게 한다.
export const sheetStyles = style({
  vars: {
    [tokens.minWidth]: 'auto',
    [tokens.maxWidth]: 'var(--layout-width-small)',
    [tokens.height]: 'auto',
    [tokens.maxHeight]: '90vh',
    [tokens.gap]: 'var(--space-4)',
    [tokens.padding]: 'var(--space-4)',
    [tokens.borderRadius]: 'var(--border-radius-large)',
    '--backdrop-background-color': 'transparent',
    '--backdrop-filter': 'blur(0px)',
  },
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',

  position: 'fixed',
  inset: 0,
  zIndex: 'var(--material-zindex-sheet)',

  opacity: 0,
  visibility: 'hidden',
  pointerEvents: 'none',
  transition:
    'opacity var(--transition-duration-close) var(--transition-easing), visibility 0s linear var(--transition-duration-close)',
  selectors: {
    // 열릴 때 포커스를 받는 표면 자체는 화면 전체를 덮으므로 포커스 링을 그리지 않는다
    '&:focus': { outline: 'none' },
    '&[data-open="true"]': {
      opacity: 1,
      visibility: 'visible',
      pointerEvents: 'auto',
      transition:
        'opacity var(--transition-duration-open) var(--transition-easing-open), visibility 0s',
    },
  },
})

export const sheetWidthStyles = styleVariants({
  // small은 패널의 기본 폭 상한이라 따로 선언하지 않는다.
  small: {},
  large: { vars: { [tokens.maxWidth]: 'var(--layout-width-large)' } },
})

// full-width는 placement와 상관없이 폭 제한을 푼다. width와 함께 쓰면 이쪽이 이기도록 뒤에 둔다.
export const sheetFullWidthStyles = style({
  vars: { [tokens.maxWidth]: '100%' },
})

export const sheetBackdropStyles = style({
  display: 'block',
  background: 'var(--backdrop-background-color)',
  backdropFilter: 'var(--backdrop-filter)',
  WebkitBackdropFilter: 'var(--backdrop-filter)',

  position: 'fixed',
  inset: 0,
  zIndex: 'var(--material-zindex-backdrop)',
})

export const sheetPanelStyles = style({
  display: 'flex',
  flexDirection: 'column',
  // 패널이 콘텐츠 폭으로 줄지 않고 max-width를 채운다
  width: '100%',
  minWidth: token(tokens.minWidth),
  maxWidth: token(tokens.maxWidth),
  height: token(tokens.height),
  maxHeight: token(tokens.maxHeight),
  gap: token(tokens.gap),
  padding: token(tokens.padding),

  border: 'var(--material-overlay-border)',
  borderRadius: token(tokens.borderRadius),
  boxShadow: 'var(--material-overlay-shadow)',
  background: 'var(--background-base-color)',
  boxSizing: 'border-box',
  overflow: 'hidden',

  // ::before 레이어와 드래그 핸들의 기준 박스
  position: 'relative',
  isolation: 'isolate',
  // backdrop이 자기 층위를 명시하므로, 같은 stacking context 안의 패널도 층위를 밝혀야 덮이지 않는다
  zIndex: 'var(--material-zindex-sheet)',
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
  },
})

// 닫힌 패널은 붙을 변 바깥으로 밀려 있다. 화면 아래 변에 닿는 배치는 홈 인디케이터 영역만큼 여백을 더 둔다.
export const sheetPlacementStyles = styleVariants({
  top: {
    marginBottom: 'auto',
    paddingTop: `calc(${token(tokens.padding)} + env(safe-area-inset-top))`,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    transform: 'translateY(-100%)',
  },
  bottom: {
    marginTop: 'auto',
    paddingBottom: `calc(${token(tokens.padding)} + env(safe-area-inset-bottom))`,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    transform: 'translateY(100%)',
  },
  left: {
    height: '100%',
    maxHeight: '100vh',
    marginRight: 'auto',
    paddingBottom: `calc(${token(tokens.padding)} + env(safe-area-inset-bottom))`,
    borderTopLeftRadius: 0,
    borderBottomLeftRadius: 0,
    transform: 'translateX(-100%)',
  },
  right: {
    height: '100%',
    maxHeight: '100vh',
    marginLeft: 'auto',
    paddingBottom: `calc(${token(tokens.padding)} + env(safe-area-inset-bottom))`,
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0,
    transform: 'translateX(100%)',
  },
})

// 닫힘 상태의 placement 규칙과 선택자 무게가 같으므로, 정의 순서로 열림 규칙이 이기게 한다
export const sheetPanelOpenStyles = style({
  transform: 'none',
  transition: 'transform var(--transition-duration-open) var(--transition-easing-open)',
})

// sheet-header의 padding-block 안에 겹쳐, 아래로 끌어 닫는 제스처의 진입점 역할만 한다
export const sheetDragHandleStyles = style({
  width: 'var(--size-48)',
  height: 4,
  cursor: 'grab',
  touchAction: 'none',

  position: 'absolute',
  top: 0,
  left: '50%',
  zIndex: 'var(--material-zindex-elevated)',
  transform: 'translateX(-50%)',
  selectors: {
    '&:active': { cursor: 'grabbing' },
    '&::after': {
      content: '""',
      width: 'var(--size-32)',
      height: 'var(--space-1)',
      borderRadius: 'var(--border-radius)',
      background: 'var(--background-subtle-color)',

      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
    },
  },
})

export const sheetHeaderStyles = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  width: '100%',
  boxSizing: 'border-box',
})

// fff-heading level 3: fff-text(18, bold)
export const sheetHeadingStyles = style({
  margin: 0,
  fontSize: 'var(--font-size-18)',
  lineHeight: 'var(--font-line-height-28)',
  fontWeight: 'var(--font-weight-bold)',
})

export const sheetBodyStyles = style({
  display: 'flex',
  flex: '1 1 auto',
  minHeight: 0,
})

// 스크롤 영역이 바깥을 자르므로, 안쪽에 포커스 링이 들어갈 여백을 두고 같은 만큼 바깥으로 물려 내용 위치는 그대로 둔다
export const sheetScrollStyles = style([
  scrollColumnStyles,
  {
    width: 'calc(100% + var(--space-2))',
    margin: 'calc(var(--space-1) * -1)',
    padding: 'var(--space-1)',
  },
])

// fff-button-group(stretch): 행을 나눠 채운다
export const sheetFooterStyles = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: 'var(--space-2)',
})

export const sheetFooterButtonStyles = style({
  flex: 1,
})
