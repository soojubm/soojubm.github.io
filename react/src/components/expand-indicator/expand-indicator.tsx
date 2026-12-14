import { cx } from '../../styles/cx'
import { Icon } from '../icon'
import {
  expandIndicatorExpandedStyles,
  expandIndicatorIconStyles,
  expandIndicatorStyles,
} from './expand-indicator.css'

export interface ExpandIndicatorProps {
  expanded?: boolean
}

export function ExpandIndicator({ expanded = false }: ExpandIndicatorProps) {
  return (
    <span className={expandIndicatorStyles} aria-hidden="true">
      <span className={cx(expandIndicatorIconStyles, expanded && expandIndicatorExpandedStyles)}>
        <Icon name="angle-down" />
      </span>
    </span>
  )
}
