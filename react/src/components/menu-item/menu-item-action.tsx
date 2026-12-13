import type { ButtonHTMLAttributes, ReactNode } from 'react'

import { Icon } from '../icon/icon'
import { menuItemNativeResetStyles } from './menu-item.css'
import { cx } from '../../styles/cx'
import { MenuItemContent, menuItemRowClassName, type MenuItemPresentation } from './menu-item-row'

export interface MenuItemActionProps
  extends MenuItemPresentation,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  trailingIcon?: string
  /** 행 끝에 놓는 콘텐츠. Lit의 `slot="trailing"`이다. */
  trailing?: ReactNode
}

export function MenuItemAction({
  size,
  destructive,
  label,
  description,
  icon,
  emoji,
  avatar,
  trailingIcon,
  trailing,
  className,
  ...rest
}: MenuItemActionProps) {
  const presentation = { size, destructive, label, description, icon, emoji, avatar }

  return (
    <button
      type="button"
      role="menuitem"
      className={cx(menuItemNativeResetStyles, menuItemRowClassName(presentation), className)}
      {...rest}
    >
      <MenuItemContent
        {...presentation}
        trailing={trailingIcon ? <Icon name={trailingIcon} /> : trailing}
      />
    </button>
  )
}
