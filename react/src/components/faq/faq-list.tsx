import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react'

import { faqListStyles } from './faq.css'
import type { FaqItemProps } from './faq-item'

export interface FaqListProps {
  children?: ReactNode
}

export function FaqList({ children }: FaqListProps) {
  return (
    <div role="list" className={faqListStyles}>
      {Children.map(children, child =>
        isValidElement(child)
          ? cloneElement(child as ReactElement<FaqItemProps>, { role: 'listitem' })
          : child,
      )}
    </div>
  )
}
