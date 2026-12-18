import type { ReactNode } from 'react'

import { cx } from '../../styles/cx'
import {
  uiPlaceholderBoxStyles,
  uiPlaceholderSpaceBoxStyles,
  uiPlaceholderSpaceStyles,
  uiPlaceholderStyles,
  uiPlaceholderVariantStyles,
  type UiPlaceholderSpace,
  type UiPlaceholderVariant,
} from './ui-placeholder.css'

export interface UiPlaceholderProps {
  /** 박스 모양. 아바타 원, 제목 줄, 본문 줄, 내용을 넣는 자리(점선) 중 하나이며 없으면 기본 박스다. */
  variant?: UiPlaceholderVariant
  /** 박스 대신 그릴 간격 단계. 레이아웃 컴포넌트의 gap과 같은 단계를 쓴다. */
  space?: UiPlaceholderSpace
  children?: ReactNode
}

export function UiPlaceholder({ variant, space, children }: UiPlaceholderProps) {
  return (
    <div
      className={cx(
        uiPlaceholderStyles,
        variant && uiPlaceholderVariantStyles[variant],
        space && uiPlaceholderSpaceStyles[space],
      )}
    >
      <div
        aria-hidden="true"
        className={cx(uiPlaceholderBoxStyles, space && uiPlaceholderSpaceBoxStyles)}
      >
        {children}
      </div>
    </div>
  )
}
