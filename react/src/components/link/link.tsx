import type { AnchorHTMLAttributes } from 'react'

import { Icon } from '../icon'
import { linkStyles } from './link.css'

export interface LinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'target' | 'rel' | 'className'> {
  /** 새 탭으로 열고 끝에 이동 아이콘을 붙인다. */
  external?: boolean
}

export function Link({ external = false, children, ...rest }: LinkProps) {
  return (
    <a
      {...rest}
      className={linkStyles}
      target={external ? '_blank' : '_self'}
      rel={external ? 'noopener noreferrer' : undefined}
    >
      {children}
      {external && <Icon name="arrow-up-right" />}
    </a>
  )
}
