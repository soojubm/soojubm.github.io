import { style } from '@vanilla-extract/css'

export const pricingCardStyles = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--space-4)',
  position: 'relative',
})

// 배지는 흐름에서 빼 카드 우측 상단에 둔다. 배지 유무와 관계없이 카드끼리 제목 줄이 맞는다.
export const pricingCardBadgeStyles = style({
  display: 'flex',
  position: 'absolute',
  top: 0,
  right: 0,
})

export const pricingCardGroupStyles = style({
  display: 'grid',
  width: '100%',
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 14rem), 1fr))',
  gap: 'var(--space-8)',
})
