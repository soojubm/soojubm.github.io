import type { ReactNode } from 'react'

import { cx } from '../../styles/cx'
import { TextBlock } from '../text'
import { bannerGhostStyles, bannerPrimaryStyles, bannerStyles } from './banner.css'

export type BannerVariant = 'primary' | 'ghost'

export interface BannerProps {
  variant?: BannerVariant
  heading: string
  description?: string
  /** 제목 아래에 놓는 동작. Lit의 `slot="action"`이다. */
  action?: ReactNode
}

export function Banner({ variant, heading, description, action }: BannerProps) {
  return (
    <div
      className={cx(
        bannerStyles,
        variant === 'primary' && bannerPrimaryStyles,
        variant === 'ghost' && bannerGhostStyles,
      )}
    >
      <TextBlock level="2" centered heading={heading} description={description} />
      {action}
    </div>
  )
}
