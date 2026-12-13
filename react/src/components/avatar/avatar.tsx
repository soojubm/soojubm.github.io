import type { HTMLAttributes, ReactNode } from 'react'

import { ICON_NAMES } from '../../../../src/components/common/icon/icon-names'
import { cx } from '../../styles/cx'
import { Icon } from '../icon/icon'
import {
  avatarBaseStyles,
  avatarImageStyles,
  avatarShapeStyles,
  avatarSizeStyles,
  avatarVariantStyles,
} from './avatar.css'

export type AvatarVariant = keyof typeof avatarVariantStyles
export type AvatarSize = keyof typeof avatarSizeStyles
export type AvatarShape = keyof typeof avatarShapeStyles

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: AvatarVariant
  size?: AvatarSize
  shape?: AvatarShape
  src?: string
  icon?: string
  /** 이미지·아이콘이 없을 때 대신 그린다. 없으면 기본 프로필 아이콘을 그린다. */
  children?: ReactNode
}

export function Avatar({
  variant = 'primary',
  size = '40',
  shape = 'square',
  src,
  icon,
  className,
  children,
  'aria-label': ariaLabel,
  ...rest
}: AvatarProps) {
  const iconSize = size === '48' || size === '80' ? 'large' : 'medium'

  return (
    <span
      role={ariaLabel ? 'img' : undefined}
      aria-label={ariaLabel}
      className={cx(
        avatarBaseStyles,
        avatarSizeStyles[size],
        avatarShapeStyles[shape],
        avatarVariantStyles[variant],
        className,
      )}
      {...rest}
    >
      {src && <img src={src} alt="" className={avatarImageStyles} />}
      {!src && icon && <Icon name={icon} size={iconSize} />}
      {!src && !icon && (children ?? <Icon name={ICON_NAMES.PROFILE} size={iconSize} />)}
    </span>
  )
}
