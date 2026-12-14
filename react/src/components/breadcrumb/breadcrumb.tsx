import { Fragment } from 'react'

import { Dot } from '../dot'
import { Text } from '../text'
import { Tooltip } from '../tooltip'
import {
  breadcrumbCurrentIndicatorStyles,
  breadcrumbCurrentIndicatorTriggerStyles,
  breadcrumbDividerStyles,
  breadcrumbItemStyles,
  breadcrumbStyles,
} from './breadcrumb.css'

export interface BreadcrumbItem {
  label: string
  href?: string
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[]
  'aria-label'?: string
  divider?: string
}

export function Breadcrumb({
  items,
  'aria-label': ariaLabel = '이동 경로',
  divider = '/',
}: BreadcrumbProps) {
  return (
    <nav className={breadcrumbStyles} aria-label={ariaLabel}>
      {items.map((item, index) => {
        const isLast = index === items.length - 1

        return (
          <Fragment key={item.label}>
            {renderItem(item, isLast)}
            {isLast && renderCurrentIndicator()}
            {!isLast && (
              <i className={breadcrumbDividerStyles} aria-hidden="true">
                {divider}
              </i>
            )}
          </Fragment>
        )
      })}
    </nav>
  )
}

function renderItem(item: BreadcrumbItem, isLast: boolean) {
  if (item.href && !isLast) {
    return (
      <a className={breadcrumbItemStyles} href={item.href}>
        {item.label}
      </a>
    )
  }

  return (
    <span className={breadcrumbItemStyles} aria-current={isLast ? 'page' : undefined}>
      <Text>{item.label}</Text>
    </span>
  )
}

function renderCurrentIndicator() {
  return (
    <span className={breadcrumbCurrentIndicatorStyles} aria-hidden="true">
      <Tooltip content="현재 위치" placement="bottom">
        <span className={breadcrumbCurrentIndicatorTriggerStyles}>
          <Dot tone="gray" />
        </span>
      </Tooltip>
    </span>
  )
}
