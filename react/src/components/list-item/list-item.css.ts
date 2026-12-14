import { style, styleVariants } from '@vanilla-extract/css'

// 컴포넌트 토큰은 Lit과 같은 이름(--list-item-*)을 그대로 쓴다.
const tokens = {
  minHeight: '--list-item-min-height',
  gap: '--list-item-gap',
  labelLeading: '--list-item-label-leading',
  descriptionLeading: '--list-item-description-leading',
  interactiveBackgroundColor: '--list-item-interactive-background-color',
} as const

const token = (name: (typeof tokens)[keyof typeof tokens]) => `var(${name})`

export const listItemStyles = style({
  vars: {
    [tokens.minHeight]: 'var(--size-32)',
    [tokens.gap]: 'var(--space-2)',
    [tokens.labelLeading]: 'calc(var(--font-line-height-24) - var(--font-size-14))',
    [tokens.descriptionLeading]: 'calc(var(--font-line-height-16) - var(--font-size-12))',
  },
  display: 'flex',
  alignItems: 'center',
  minHeight: token(tokens.minHeight),
  gap: token(tokens.gap),
})

export const listItemSizeStyles = styleVariants({
  small: {},
  medium: {
    vars: {
      [tokens.minHeight]: 'var(--size-40)',
      [tokens.gap]: 'var(--space-2)',
      [tokens.labelLeading]: 'calc(var(--font-line-height-24) - var(--font-size-14))',
    },
  },
  large: {
    vars: {
      [tokens.minHeight]: 'var(--size-80)',
      [tokens.gap]: 'var(--space-3)',
      [tokens.labelLeading]: 'calc(var(--font-line-height-28) - var(--font-size-18))',
      [tokens.descriptionLeading]: 'calc(var(--font-line-height-24) - var(--font-size-14))',
    },
  },
})

export const listItemSlotStyles = style({
  flex: '0 0 auto',
  display: 'inline-flex',
  alignItems: 'center',
})

export const listItemContentStyles = style({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  minWidth: 0,
  minHeight: token(tokens.minHeight),
  flex: 1,
})

// label과 description의 행간이 다르면 글자 묶음이 넓은 쪽으로 치우친다.
// 각 행간의 절반이 글자 위아래에 실리므로, 차이의 절반만큼 되밀어 시각 중심을 맞춘다.
export const listItemContentWithDescriptionStyles = style({
  translate: `0 calc((${token(tokens.labelLeading)} - ${token(tokens.descriptionLeading)}) / -4)`,
})

export const listItemEmojiStyles = style({
  fontSize: 'var(--font-size-14)',
  lineHeight: 1,
})

export const listItemLargeEmojiStyles = style({ fontSize: 'var(--font-size-24)' })

// fff-text(14)·(18)·(12)의 글자 모양
export const listItemLabelStyles = styleVariants({
  small: {
    display: 'block',
    fontSize: 'var(--font-size-14)',
    lineHeight: 'var(--font-line-height-24)',
  },
  medium: {
    display: 'block',
    fontSize: 'var(--font-size-14)',
    lineHeight: 'var(--font-line-height-24)',
  },
  large: {
    display: 'block',
    fontSize: 'var(--font-size-18)',
    lineHeight: 'var(--font-line-height-28)',
  },
})

export const listItemDescriptionStyles = styleVariants({
  medium: {
    display: 'block',
    color: 'var(--foreground-subtle-color)',
    fontSize: 'var(--font-size-12)',
    lineHeight: 'var(--font-line-height-16)',
  },
  large: {
    display: 'block',
    color: 'var(--foreground-subtle-color)',
    fontSize: 'var(--font-size-14)',
    lineHeight: 'var(--font-line-height-24)',
  },
})

/**
 * list-item 행을 감싸 눌리는 요소에 얹는 hover·포커스·선택·비활성 스킨.
 * select의 옵션과 menu-item 행이 함께 쓴다.
 */
export const listItemInteractiveStyles = style({
  vars: { [tokens.interactiveBackgroundColor]: 'transparent' },
  display: 'flex',
  alignItems: 'center',
  width: '100%',
  paddingInline: 0,
  borderRadius: 'var(--border-radius)',
  color: 'inherit',
  boxSizing: 'border-box',
  cursor: 'pointer',
  position: 'relative',
  isolation: 'isolate',
  selectors: {
    '&::before': {
      content: '""',
      position: 'absolute',
      inset: 0,
      zIndex: -1,
      borderRadius: 'var(--border-radius)',
      backgroundColor: token(tokens.interactiveBackgroundColor),
    },
    '&:hover': {
      vars: { [tokens.interactiveBackgroundColor]: 'var(--interaction-hover-background-color)' },
    },
    '&:focus-visible': {
      outline: 'var(--interaction-focus-outline)',
      outlineOffset: 'calc(var(--border-width) * -1)',
    },
    '&[aria-current="page"]': {
      vars: {
        [tokens.interactiveBackgroundColor]: 'var(--interaction-selected-background-color)',
      },
    },
    '&[aria-selected="true"]': {
      vars: {
        [tokens.interactiveBackgroundColor]: 'var(--interaction-selected-background-color)',
      },
      color: 'var(--interaction-selected-foreground-color)',
    },
    // 보더는 배경 레이어에 그려 행의 레이아웃 박스를 밀지 않는다.
    '&[aria-selected="true"]::before': { border: 'var(--border-selected)' },
    '&[disabled], &[aria-disabled="true"]': {
      opacity: 'var(--interaction-disabled-opacity)',
      cursor: 'not-allowed',
    },
    '&[disabled]:hover, &[aria-disabled="true"]:hover': {
      vars: { [tokens.interactiveBackgroundColor]: 'transparent' },
    },
  },
})

export const listItemFillStyles = style({ flex: 1 })

export const listItemGroupStyles = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--space-3)',
})

export const listItemGroupGapStyles = styleVariants({
  '0': { gap: 0 },
  '2': { gap: 'var(--space-2)' },
  '3': {},
})
