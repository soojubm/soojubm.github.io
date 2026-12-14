import { style, styleVariants } from '@vanilla-extract/css'

export type ContentSectionHeadingLevel = 1 | 2 | 3 | 4

// 작은 제목에 넓은 간격을 두면 본문이 제목과 떨어져 보인다.
export const contentSectionStyles = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--space-6)',
})

export const contentSectionSmallHeadingStyles = style({ gap: 'var(--space-3)' })

export const contentSectionTitleStyles = style({
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  gap: 'var(--space-4)',
})

export const contentSectionIntroStyles = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--space-2)',
})

// 제목과 설명 사이 간격은 단계가 클수록 넓다.
export const contentSectionHeaderStyles = styleVariants({
  1: { gap: 'var(--space-3)' },
  2: { gap: 'var(--space-2)' },
  3: { gap: 'var(--space-2)' },
  4: { gap: 'var(--space-1)' },
})

export const contentSectionHeaderBaseStyles = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
})

export const contentSectionDescriptionStyles = style({ maxWidth: 'var(--layout-width-small)' })

export const contentSectionListStyles = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--space-section)',
})

export const contentSectionListSmallStyles = style({ gap: 'var(--space-subsection)' })
