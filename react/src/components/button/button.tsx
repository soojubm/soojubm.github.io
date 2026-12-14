import type { ButtonHTMLAttributes } from 'react'

import { Icon } from '../icon'
import {
  buttonBaseStyles,
  buttonDestructiveStyles,
  buttonFullWidthStyles,
  buttonSizeStyles,
  buttonVariantStyles,
} from './button.css'

export type ButtonVariant = keyof typeof buttonVariantStyles
export type ButtonSize = keyof typeof buttonSizeStyles

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  destructive?: boolean
  fullWidth?: boolean
  /** 라벨 옆에 붙는 아이콘 이름. */
  icon?: string
  iconPosition?: 'leading' | 'trailing'
}

export function Button({
  variant = 'secondary',
  size = 'medium',
  destructive = false,
  fullWidth = false,
  icon,
  iconPosition = 'leading',
  type = 'button',
  className,
  children,
  ...rest
}: ButtonProps) {
  const classNames = [
    buttonBaseStyles,
    buttonVariantStyles[variant],
    buttonSizeStyles[size],
    destructive ? buttonDestructiveStyles : '',
    fullWidth ? buttonFullWidthStyles : '',
    className ?? '',
  ]

  return (
    <button type={type} className={classNames.filter(Boolean).join(' ')} {...rest}>
      {icon && iconPosition === 'leading' && <Icon name={icon} />}
      {children}
      {icon && iconPosition === 'trailing' && <Icon name={icon} />}
    </button>
  )
}
