import { useContext, type KeyboardEvent, type ReactNode } from 'react'

import { cx } from '../../styles/cx'
import {
  hasLeading,
  listItemFillStyles,
  ListItem,
  type ListItemAvatar,
  type ListItemProps,
} from '../list-item'
import {
  menuItemDestructiveStyles,
  menuItemRowStyles,
  menuItemRowWithoutLeadingStyles,
} from './menu-item.css'
import { MenuItemGroupContext } from './menu-item-group-context'

/** 메뉴 항목은 명령을 고르는 행이라, 아바타로 개체를 대표하는 large는 갖지 않는다. */
export type MenuItemSize = Exclude<NonNullable<ListItemProps['size']>, 'large'>

export interface MenuItemPresentation {
  size?: MenuItemSize
  destructive?: boolean
  label?: string
  description?: string
  icon?: string
  emoji?: string
  avatar?: ListItemAvatar
}

type RowRole = 'menuitem' | 'menuitemcheckbox' | 'checkbox' | 'radio' | 'switch'

// 행이 눌리는 요소가 되는 방식(button·a·div)만 다르고, 안쪽 콘텐츠와 스킨은 같다.
export const menuItemRowClassName = (presentation: MenuItemPresentation) =>
  cx(
    menuItemRowStyles,
    !hasLeading(presentation) && menuItemRowWithoutLeadingStyles,
    presentation.destructive && menuItemDestructiveStyles,
  )

export function MenuItemContent({
  size = 'small',
  label,
  description,
  icon,
  emoji,
  avatar,
  trailing,
}: MenuItemPresentation & { trailing?: ReactNode }) {
  return (
    <ListItem
      className={listItemFillStyles}
      size={size}
      label={label}
      description={description}
      icon={icon}
      emoji={emoji}
      avatar={{ variant: 'tertiary', ...avatar }}
      trailing={trailing}
    />
  )
}

interface CheckedRowProps extends MenuItemPresentation {
  role: RowRole
  disabled: boolean
  checked: boolean
  indicatorClassName: string
  onActivate: () => void
}

/**
 * checked 상태를 가진 행(checkbox·radio·switch)을 그린다.
 * 행이 role·checked·키보드 활성화를 소유하고, 트레일링 표시는 같은 상태를 모양으로만 보여 준다.
 */
export function MenuItemCheckedRow({
  role,
  disabled,
  checked,
  indicatorClassName,
  onActivate,
  ...presentation
}: CheckedRowProps) {
  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'Enter' && event.key !== ' ') return

    event.preventDefault()
    onActivate()
  }

  return (
    <div
      role={role}
      tabIndex={disabled ? -1 : 0}
      aria-checked={checked}
      aria-disabled={disabled ? true : undefined}
      className={menuItemRowClassName(presentation)}
      onClick={onActivate}
      onKeyDown={handleKeyDown}
    >
      <MenuItemContent {...presentation} trailing={<span className={indicatorClassName} />} />
    </div>
  )
}

// 행의 role은 소속된 그룹이 정한다. menu 안에서는 menuitem 계열이다.
export function useInMenu() {
  return useContext(MenuItemGroupContext)?.role === 'menu'
}
