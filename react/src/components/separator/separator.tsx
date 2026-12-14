import type { ReactNode } from 'react'

import { cx } from '../../styles/cx'
import { Text } from '../text'
import {
  separatorLabelStyles,
  separatorLevelStyles,
  separatorLineStyles,
  separatorStyles,
} from './separator.css'

export interface SeparatorProps {
  level?: 'element' | 'section'
  /** 선 가운데에 놓는 레이블. */
  children?: ReactNode
}

export function Separator({ level = 'element', children }: SeparatorProps) {
  return (
    <div className={cx(separatorStyles, separatorLevelStyles[level])}>
      <hr className={separatorLineStyles} />
      <span className={separatorLabelStyles}>
        <Text size="12" weight="medium" color="light">
          {children}
        </Text>
      </span>
    </div>
  )
}
