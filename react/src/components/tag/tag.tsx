import type { ReactNode } from 'react'

import { cx } from '../../styles/cx'
import { Icon } from '../icon'
import { tagStyles, tagToneVariantStyles, type TagTone } from './tag.css'

export interface TagProps {
  tone?: TagTone
  /** 이름 앞에 붙는 아이콘. */
  icon?: string
  children?: ReactNode
}

export function Tag({ tone = 'default', icon, children }: TagProps) {
  return (
    <span className={cx(tagStyles, tagToneVariantStyles[tone])}>
      {icon && <Icon name={icon} />}
      {children}
    </span>
  )
}
