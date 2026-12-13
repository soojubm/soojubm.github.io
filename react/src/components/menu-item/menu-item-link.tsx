import type { AnchorHTMLAttributes, ReactNode } from 'react'

import { ICON_NAMES } from '../../../../src/components/common/icon/icon-names'
import { cx } from '../../styles/cx'
import { Icon } from '../icon/icon'
import { menuItemNativeResetStyles, menuItemNewTabNoteStyles } from './menu-item.css'
import { MenuItemContent, menuItemRowClassName, type MenuItemPresentation } from './menu-item-row'

export interface MenuItemLinkProps
  extends MenuItemPresentation,
    Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children'> {
  disabled?: boolean
  /** 행 끝에 놓는 콘텐츠. 없으면 새 창 여부에 맞는 아이콘을 둔다. */
  trailing?: ReactNode
}

export function MenuItemLink({
  size,
  destructive,
  label,
  description,
  icon,
  emoji,
  avatar,
  disabled = false,
  href = '',
  target = '_blank',
  trailing,
  className,
  ...rest
}: MenuItemLinkProps) {
  const presentation = { size, destructive, label, description, icon, emoji, avatar }
  const opensNewTab = target === '_blank'

  return (
    <a
      href={disabled ? undefined : href}
      role="menuitem"
      aria-disabled={disabled ? true : undefined}
      target={target || undefined}
      rel={opensNewTab ? 'noopener noreferrer' : undefined}
      className={cx(menuItemNativeResetStyles, menuItemRowClassName(presentation), className)}
      {...rest}
    >
      <MenuItemContent
        {...presentation}
        trailing={
          trailing ?? (
            <Icon name={opensNewTab ? ICON_NAMES.EXTERNAL_LINK : ICON_NAMES.FORWARD} size="small" />
          )
        }
      />
      {/* 새 창으로 열린다는 사실이 아이콘(시각)으로만 전달되지 않도록 링크 이름에 덧붙인다. */}
      {opensNewTab && <span className={menuItemNewTabNoteStyles}>새 창에서 열림</span>}
    </a>
  )
}
