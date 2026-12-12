import type { ButtonHTMLAttributes } from 'react'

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
}

export function Button({
  variant = 'secondary',
  size = 'medium',
  destructive = false,
  fullWidth = false,
  type = 'button',
  className,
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

  return <button type={type} className={classNames.filter(Boolean).join(' ')} {...rest} />
}
