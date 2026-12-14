import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react'

import { pricingCardGroupStyles } from './pricing.css'
import type { PricingCardProps } from './pricing-card'

export interface PricingCardGroupProps {
  children?: ReactNode
}

export function PricingCardGroup({ children }: PricingCardGroupProps) {
  return (
    <div role="list" className={pricingCardGroupStyles}>
      {Children.map(children, child =>
        isValidElement(child)
          ? cloneElement(child as ReactElement<PricingCardProps>, { role: 'listitem' })
          : child,
      )}
    </div>
  )
}
