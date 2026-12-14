import { style, styleVariants } from '@vanilla-extract/css'

import { surfaceStyles, surfaceVariantStyles } from '../surface/surface.css'

export const checkoutScreenStyles = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--space-6)',
})

export const checkoutSectionStyles = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--space-4)',
})

export const productPriceStyles = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'baseline',
  gap: '0 var(--space-2)',
  whiteSpace: 'nowrap',
})

export const productPriceOriginalStyles = style({ textDecoration: 'line-through' })

export const productPriceCurrentStyles = style({ textDecoration: 'none' })

export const productImageStyles = style([
  surfaceStyles,
  surfaceVariantStyles.filled,
  { vars: { '--surface-padding': '10%' } },
])

export const orderBlockStyles = style({ display: 'block' })

export const reviewItemBodyStyles = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--space-3)',
})

export const reviewItemStyles = style({ display: 'block', width: '100%' })

export const ratingStyles = style({
  display: 'flex',
  color: 'var(--accent-color)',
})

export const starsStyles = style({
  display: 'flex',
  gap: 'var(--space-1)',
  color: 'var(--accent-color)',
})

export const reviewSummaryStyles = style({
  display: 'flex',
  alignItems: 'center',
  gap: 'var(--space-2)',
})

export const reviewSummaryLayoutStyles = styleVariants({
  inline: { flexDirection: 'row' },
  stacked: { flexDirection: 'column' },
})

export const reviewScoreStyles = style({
  display: 'flex',
  alignItems: 'center',
  gap: 'var(--space-2)',
})

export const purchaseBarStyles = style({
  display: 'flex',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: 'var(--space-4)',
  padding: 'var(--space-3) var(--layout-padding-inline)',
  borderTop: 'var(--material-chrome-border)',
  background: 'var(--material-chrome-background-color)',
  boxShadow: 'var(--material-chrome-shadow)',
  backdropFilter: 'var(--material-chrome-backdrop-filter)',
})

// 상품 요약이 최소 폭을 지키며 남는 폭을 가져가, 담을 폭이 모자라면 가격과 구매 버튼이 아래 줄로 내려간다.
export const purchaseBarProductStyles = style({
  flex: '1 1 calc(var(--size-80) * 3)',
  minWidth: 0,
})

// 아래 줄로 내려가도 가격은 왼쪽에, 구매 버튼은 오른쪽에 둔다.
export const purchaseBarPriceStyles = style({ marginInlineEnd: 'auto' })
