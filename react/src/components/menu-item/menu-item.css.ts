import { keyframes, style } from '@vanilla-extract/css'

import { listItemInteractiveStyles } from '../list-item/list-item.css'

// 컴포넌트 토큰은 Lit과 같은 이름(--menu-item-*)을 그대로 쓴다.
const tokens = { paddingInline: '--menu-item-padding-inline' } as const

/** 눌리는 명령 행의 스킨. */
export const menuItemRowStyles = style([
  listItemInteractiveStyles,
  { vars: { [tokens.paddingInline]: 'var(--space-2)' } },
])

// leading이 없으면 텍스트가 hover 배경 가장자리에 붙으므로 가로 여백을 준다.
export const menuItemRowWithoutLeadingStyles = style({
  paddingInline: `var(${tokens.paddingInline})`,
})

// destructive: color를 행에 지정하면 list-item 내부 텍스트·아이콘이 상속받는다
export const menuItemDestructiveStyles = style({ color: 'var(--foreground-danger-color)' })

// button·a의 기본 모양을 지운 행
export const menuItemNativeResetStyles = style({
  margin: 0,
  border: 0,
  background: 'none',
  font: 'inherit',
  textAlign: 'start',
  textDecoration: 'none',
})

export const menuItemNewTabNoteStyles = style({
  position: 'absolute',
  width: '1px',
  height: '1px',
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  clipPath: 'inset(50%)',
  whiteSpace: 'nowrap',
})

const checkmark = keyframes({ from: { transform: 'rotate(-50deg) scale(0)' } })
const radiomark = keyframes({ from: { boxShadow: '0 0 0 0 var(--background-base-color) inset' } })

// 체크 표시·스위치·라디오 원은 각 컨트롤의 토큰과 모양을 그대로 쓰고, 상태는 행의 aria-checked가 정한다.
const checkboxTokens = {
  width: '--checkbox-width',
  height: '--checkbox-height',
  border: '--checkbox-border',
  borderRadius: '--checkbox-border-radius',
  backgroundColor: '--checkbox-background-color',
} as const

const checkboxToken = (name: (typeof checkboxTokens)[keyof typeof checkboxTokens]) => `var(${name})`

export const menuItemCheckboxIndicatorStyles = style({
  vars: {
    [checkboxTokens.width]: 'var(--size-16)',
    [checkboxTokens.height]: 'var(--size-16)',
    [checkboxTokens.border]: 'var(--border)',
    [checkboxTokens.borderRadius]: 'var(--border-radius)',
    [checkboxTokens.backgroundColor]: 'var(--background-base-color)',
  },
  display: 'inline-flex',
  alignItems: 'center',
  position: 'relative',
  width: checkboxToken(checkboxTokens.width),
  height: checkboxToken(checkboxTokens.height),
  border: checkboxToken(checkboxTokens.border),
  boxSizing: 'border-box',
  borderRadius: checkboxToken(checkboxTokens.borderRadius),
  background: checkboxToken(checkboxTokens.backgroundColor),
  selectors: {
    '&::after': {
      content: '""',
      display: 'block',
      width: `calc(${checkboxToken(checkboxTokens.width)} * 0.375)`,
      height: `calc(${checkboxToken(checkboxTokens.height)} / 8)`,
      borderLeft: 'var(--border-width) solid',
      borderBottom: 'var(--border-width) solid',
      borderColor: 'var(--interaction-selected-border-color)',
      position: 'absolute',
      left: `calc(${checkboxToken(checkboxTokens.width)} / 4)`,
      top: `calc(${checkboxToken(checkboxTokens.height)} * 0.3125)`,
      transform: 'rotate(-50deg) scale(0)',
    },
    '[aria-checked="true"] &': {
      vars: { [checkboxTokens.border]: 'var(--border-selected)' },
    },
    '[aria-checked="true"] &::after': {
      transform: 'rotate(-50deg) scale(1)',
      animation: `${checkmark} var(--transition-duration) ease-out`,
    },
  },
})

const radioTokens = {
  width: '--radio-width',
  height: '--radio-height',
  border: '--radio-border',
  borderRadius: '--radio-border-radius',
  backgroundColor: '--radio-background-color',
} as const

const radioToken = (name: (typeof radioTokens)[keyof typeof radioTokens]) => `var(${name})`

export const menuItemRadioIndicatorStyles = style({
  vars: {
    [radioTokens.width]: 'var(--size-16)',
    [radioTokens.height]: 'var(--size-16)',
    [radioTokens.border]: 'var(--border)',
    [radioTokens.borderRadius]: 'var(--border-radius-full)',
    [radioTokens.backgroundColor]: 'var(--background-base-color)',
  },
  display: 'inline-flex',
  alignItems: 'center',
  position: 'relative',
  width: radioToken(radioTokens.width),
  height: radioToken(radioTokens.height),
  border: radioToken(radioTokens.border),
  boxSizing: 'border-box',
  borderRadius: radioToken(radioTokens.borderRadius),
  background: radioToken(radioTokens.backgroundColor),
  selectors: {
    '[aria-checked="true"] &': {
      vars: {
        [radioTokens.backgroundColor]: 'var(--interaction-selected-foreground-color)',
        [radioTokens.border]: 'var(--border-selected)',
      },
      animation: `${radiomark} var(--transition-duration) ease-out`,
      boxShadow: `0 0 0 calc(${radioToken(
        radioTokens.width,
      )} / 4) var(--background-base-color) inset`,
    },
  },
})

const switchTokens = {
  width: '--switch-width',
  height: '--switch-height',
  borderRadius: '--switch-border-radius',
  backgroundColor: '--switch-background-color',
  thumbSize: '--switch-thumb-size',
  thumbBorder: '--switch-thumb-border',
  thumbBackgroundColor: '--switch-thumb-background-color',
} as const

const switchToken = (name: (typeof switchTokens)[keyof typeof switchTokens]) => `var(${name})`

export const menuItemSwitchIndicatorStyles = style({
  vars: {
    [switchTokens.width]: 'var(--size-32)',
    [switchTokens.height]: 'var(--size-16)',
    [switchTokens.borderRadius]: 'var(--border-radius)',
    [switchTokens.backgroundColor]: 'var(--background-subtle-color)',
    [switchTokens.thumbSize]: `var(${switchTokens.height})`,
    [switchTokens.thumbBorder]: 'var(--border)',
    [switchTokens.thumbBackgroundColor]: 'var(--background-base-color)',
  },
  position: 'relative',
  display: 'block',
  width: switchToken(switchTokens.width),
  height: switchToken(switchTokens.height),
  borderRadius: switchToken(switchTokens.borderRadius),
  boxSizing: 'border-box',
  background: switchToken(switchTokens.backgroundColor),
  transition: 'all var(--transition-duration) var(--transition-easing)',
  selectors: {
    '&::after': {
      content: '""',
      display: 'block',
      width: switchToken(switchTokens.thumbSize),
      height: switchToken(switchTokens.thumbSize),
      border: switchToken(switchTokens.thumbBorder),
      borderRadius: switchToken(switchTokens.borderRadius),
      boxSizing: 'border-box',
      background: switchToken(switchTokens.thumbBackgroundColor),
      position: 'absolute',
      left: 0,
      top: 0,
      transition: 'transform var(--transition-duration) var(--transition-easing)',
    },
    '[aria-checked="true"] &': {
      vars: { [switchTokens.backgroundColor]: 'var(--interaction-selected-foreground-color)' },
    },
    '[aria-checked="true"] &::after': {
      // 이동 거리는 트랙 너비에서 썸 크기를 뺀 값이다.
      transform: `translateX(calc(${switchToken(switchTokens.width)} - ${switchToken(
        switchTokens.thumbSize,
      )}))`,
    },
  },
})

export const menuItemGroupStyles = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--space-1)',
})

export const menuItemGroupItemsStyles = style({
  display: 'flex',
  flexDirection: 'column',
})

export const menuItemGroupLargeItemsStyles = style({ gap: 'var(--space-2)' })
export const menuItemGroupTightItemsStyles = style({ gap: 'var(--space-1)' })

// fff-heading level 5: fff-text(12, bold)에 그룹 라벨이라 한 단계 물러난 색
export const menuItemGroupHeadingStyles = style({
  margin: 0,
  fontSize: 'var(--font-size-12)',
  lineHeight: 'var(--font-line-height-16)',
  fontWeight: 'var(--font-weight-bold)',
  color: 'var(--foreground-subtle-color)',
})
