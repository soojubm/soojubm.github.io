import type { ReactNode } from 'react'

import { cx } from '../../styles/cx'
import { MetaItem, type MetaItemData, type MetaItemLayout } from './meta-item'
import {
  metaItemGroupCenterStyles,
  metaItemGroupDirectionStyles,
  metaItemGroupLayoutStyles,
  metaItemGroupStyles,
} from './meta-item.css'

export interface MetaItemGroupProps {
  items?: MetaItemData[]
  layout?: MetaItemLayout
  direction?: keyof typeof metaItemGroupDirectionStyles
  align?: 'start' | 'center'
  children?: ReactNode
}

export function MetaItemGroup({
  items = [],
  layout = 'horizontal',
  direction = 'row',
  align = 'start',
  children,
}: MetaItemGroupProps) {
  return (
    <div
      role="group"
      className={cx(
        metaItemGroupStyles,
        metaItemGroupDirectionStyles[direction],
        metaItemGroupLayoutStyles[layout],
        layout === 'stacked' && align === 'center' && metaItemGroupCenterStyles,
      )}
    >
      {items.map(item => (
        <MetaItem key={item.label} layout={layout} align={align} {...item} />
      ))}
      {children}
    </div>
  )
}
