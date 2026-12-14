import { style, styleVariants } from '@vanilla-extract/css'

export const textBlockStyles = style({
  vars: { '--text-block-header-gap': 'var(--space-2)' },
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
})

export const textBlockLevelStyles = styleVariants({
  '1': { vars: { '--text-block-header-gap': 'var(--space-3)' } },
  '2': {},
  '3': {},
  '4': { vars: { '--text-block-header-gap': 'var(--space-1)' } },
})

export const textBlockCenteredStyles = style({ alignItems: 'center' })

export const textBlockHeaderStyles = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'inherit',
  gap: 'var(--text-block-header-gap)',
})

// level 1 설명은 문단 크기가 너비를 정하므로, 그 외 레벨의 설명만 좁은 레이아웃 폭으로 제한한다.
export const textBlockDescriptionStyles = style({ maxWidth: 'var(--layout-width-small)' })
export const textBlockLargeDescriptionStyles = style({ maxWidth: 800 })
