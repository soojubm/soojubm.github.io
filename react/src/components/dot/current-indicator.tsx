import { cx } from '../../styles/cx'
import { Tooltip } from '../tooltip'
import { currentIndicatorStyles, currentIndicatorTriggerStyles } from './current-indicator.css'
import { Dot } from './dot'

export interface CurrentIndicatorProps {
  /** 놓일 자리(위치 지정)는 감싸는 쪽이 정한다. */
  className?: string
}

export function CurrentIndicator({ className }: CurrentIndicatorProps) {
  return (
    <span className={cx(currentIndicatorStyles, className)} aria-hidden="true">
      <Tooltip content="현재 위치" placement="bottom">
        <span className={currentIndicatorTriggerStyles}>
          <Dot tone="gray" />
        </span>
      </Tooltip>
    </span>
  )
}
