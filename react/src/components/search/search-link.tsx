import type { ReactNode } from 'react'

import { ICON_NAMES } from '../../../../src/components/common/icon/icon-names'
import { Icon } from '../icon/icon'
import { inputControlStyles, inputRootStyles } from '../input/input.css'
import { searchLinkTextStyles } from './search.css'

export interface SearchLinkProps {
  href?: string
  children?: ReactNode
}

export function SearchLink({ href = '', children }: SearchLinkProps) {
  return (
    <div className={inputRootStyles}>
      <a className={inputControlStyles} href={href} style={{ color: 'inherit' }}>
        <Icon name={ICON_NAMES.SEARCH} />
        <span className={searchLinkTextStyles}>{children}</span>
      </a>
    </div>
  )
}
