import type { ButtonHTMLAttributes, Ref } from 'react'

import { Icon } from '../icon/icon'
import { Tooltip, type TooltipPlacement } from '../tooltip/tooltip'
import {
  iconButtonBaseStyles,
  iconButtonCurrentStyles,
  iconButtonDestructiveStyles,
  iconButtonPressedStyles,
  iconButtonSizeStyles,
  iconButtonVariantStyles,
} from './icon-button.css'

export type IconButtonVariant = keyof typeof iconButtonVariantStyles
export type IconButtonSize = keyof typeof iconButtonSizeStyles

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: string
  /** 아이콘만으로는 의미를 알 수 없으므로 필수다. 같은 이름을 tooltip으로 항상 보여준다. */
  'aria-label': string
  variant?: IconButtonVariant
  size?: IconButtonSize
  destructive?: boolean
  tooltipPlacement?: TooltipPlacement
  ref?: Ref<HTMLButtonElement>
}

export function IconButton({
  icon,
  variant = 'secondary',
  size = 'medium',
  destructive = false,
  tooltipPlacement = 'bottom-start',
  type = 'button',
  className,
  ref,
  ...rest
}: IconButtonProps) {
  const classNames = [
    iconButtonBaseStyles,
    iconButtonVariantStyles[variant],
    iconButtonSizeStyles[size],
    destructive ? iconButtonDestructiveStyles : '',
    iconButtonPressedStyles,
    iconButtonCurrentStyles,
    className ?? '',
  ]

  return (
    <Tooltip content={rest['aria-label']} placement={tooltipPlacement}>
      <button ref={ref} type={type} className={classNames.filter(Boolean).join(' ')} {...rest}>
        <Icon name={icon} />
      </button>
    </Tooltip>
  )
}
