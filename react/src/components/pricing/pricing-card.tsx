import type { AriaRole, ReactNode } from 'react'

import { Text, TextList } from '../text'
import { pricingCardBadgeStyles, pricingCardStyles } from './pricing.css'

/** 주기가 없는 카드도 가격 블록 높이를 같게 유지해 버튼 줄이 맞도록 비운 줄을 채운다. */
const NO_BREAK_SPACE = ' '

export interface PricingCardProps {
  plan: string
  description?: string
  price: string
  period?: string
  features?: string[]
  /** 카드 아래에 놓는 동작. Lit의 `slot="action"`이다. */
  action?: ReactNode
  /** 우측 상단 배지. Lit의 `slot="badge"`이다. */
  badge?: ReactNode
  /** 그룹(`PricingCardGroup`)이 `listitem`으로 채운다. */
  role?: AriaRole
}

export function PricingCard({
  plan,
  description,
  price,
  period,
  features = [],
  action,
  badge,
  role,
}: PricingCardProps) {
  return (
    <div className={pricingCardStyles} role={role}>
      <div>
        <Text as="h2" size="18" weight="bold">
          {plan}
        </Text>
        <Text as="p" size="14">
          {description}
        </Text>
      </div>
      <div>
        <Text size="24" weight="bold">
          {price}
        </Text>
        <Text size="12" color="light">
          {period || NO_BREAK_SPACE}
        </Text>
      </div>
      {action}
      {features.length > 0 && <TextList texts={features} />}
      {badge && <div className={pricingCardBadgeStyles}>{badge}</div>}
    </div>
  )
}
