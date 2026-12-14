import type { AriaAttributes, ReactNode } from 'react'

import { cx } from '../../styles/cx'
import { Text } from '../text'
import {
  stepContentStyles,
  stepItemStyles,
  stepItemVerticalStyles,
  stepLabelStyles,
  stepMarkerStyles,
  stepOrientationVariantStyles,
  stepStyles,
  stepVerticalLineStyles,
  type StepOrientation,
} from './step.css'

export interface StepItemData {
  label: string
  active?: boolean
  'aria-current'?: AriaAttributes['aria-current']
  /** 단계 아래에 펼쳐 보일 내용 */
  content?: ReactNode
}

export interface StepProps {
  orientation?: StepOrientation
  items: StepItemData[]
}

export function Step({ orientation = 'horizontal', items }: StepProps) {
  const vertical = orientation === 'vertical'

  return (
    <div
      role="list"
      className={cx(
        stepStyles,
        stepOrientationVariantStyles[orientation],
        vertical && stepVerticalLineStyles,
      )}
    >
      {items.map((item, index) => (
        <div
          key={item.label}
          role="listitem"
          aria-current={item['aria-current']}
          data-active={item.active ? '' : undefined}
          className={cx(stepItemStyles, vertical && stepItemVerticalStyles)}
        >
          {/* 번호는 목록 안에서의 순서를 되풀이하므로 보조기술에는 라벨만 남긴다. */}
          <span aria-hidden="true" className={stepMarkerStyles}>
            {index + 1}
          </span>
          <span className={stepLabelStyles}>
            <Text>{item.label}</Text>
          </span>
          {item.content && <div className={stepContentStyles}>{item.content}</div>}
        </div>
      ))}
    </div>
  )
}
