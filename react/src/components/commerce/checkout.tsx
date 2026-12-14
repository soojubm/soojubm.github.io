import type { ReactNode } from 'react'

import { TextBlock } from '../text'
import { checkoutScreenStyles, checkoutSectionStyles } from './commerce.css'

export function CheckoutScreen({ children }: { children?: ReactNode }) {
  return (
    <div role="region" className={checkoutScreenStyles}>
      {children}
    </div>
  )
}

export function CheckoutSection({
  heading = '',
  children,
}: {
  heading?: string
  children?: ReactNode
}) {
  return (
    <div className={checkoutSectionStyles}>
      <TextBlock level="3" heading={heading} />
      {children}
    </div>
  )
}
