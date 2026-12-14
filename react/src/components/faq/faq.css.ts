import { style } from '@vanilla-extract/css'

import { surfaceStyles } from '../surface/surface.css'

// 면의 filled 값을 기본으로 둔다.
export const faqItemStyles = style([
  surfaceStyles,
  {
    vars: {
      '--surface-padding': 'var(--space-2) var(--space-4)',
      '--surface-border': 'var(--border-transparent)',
      '--surface-background-color': 'var(--background-subtle-color)',
    },
  },
])

export const faqQuestionStyles = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 'var(--space-2)',
  width: '100%',
})

// auto 높이를 애니메이션하려고 0fr → 1fr 트랙을 쓴다.
export const faqAnswerStyles = style({
  display: 'grid',
  gridTemplateRows: '0fr',
  overflow: 'hidden',
  transition: 'grid-template-rows var(--transition-duration-close) var(--transition-easing)',
})

export const faqAnswerContentStyles = style({
  minHeight: 0,
  transition: 'padding var(--transition-duration-close) var(--transition-easing)',
})

// 열릴 때만 open duration으로 펼친다.
export const faqAnswerOpenStyles = style({
  gridTemplateRows: '1fr',
  transitionDuration: 'var(--transition-duration-open)',
})

export const faqAnswerContentOpenStyles = style({
  paddingTop: 'var(--space-2)',
  paddingBottom: 'var(--space-2)',
  transitionDuration: 'var(--transition-duration-open)',
})

export const faqListStyles = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--space-1)',
})
