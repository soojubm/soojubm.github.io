import { createElement, type AriaRole, type ReactNode } from 'react'

import { cx } from '../../styles/cx'
import {
  textCenteredStyles,
  textColorStyles,
  textMaxLinesStyles,
  textSizeStyles,
  textStyles,
  textWeightStyles,
  type TextColor,
  type TextMaxLines,
  type TextSize,
  type TextWeight,
} from './text.css'

export type TextAs = 'span' | 'p' | 'strong' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'

export interface TextProps {
  as?: TextAs
  size?: TextSize
  weight?: TextWeight
  color?: TextColor
  centered?: boolean
  maxLines?: TextMaxLines
  id?: string
  role?: AriaRole
  className?: string
  children?: ReactNode
}

// Lit은 호스트가 모양을 갖고 안쪽에 시맨틱 태그를 렌더하지만, React는 그 태그 하나에 모양을 입힌다.
export function Text({
  as = 'span',
  size = '14',
  weight = 'medium',
  color = 'inherit',
  centered = false,
  maxLines = '',
  id,
  role,
  className,
  children,
}: TextProps) {
  return createElement(
    as,
    {
      id,
      role,
      className: cx(
        textStyles,
        textColorStyles[color],
        textSizeStyles[size],
        textWeightStyles[weight],
        centered && textCenteredStyles,
        textMaxLinesStyles[maxLines],
        className,
      ),
    },
    children,
  )
}
