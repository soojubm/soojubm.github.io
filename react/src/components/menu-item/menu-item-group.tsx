import { useRef, type HTMLAttributes, type ReactNode } from 'react'

import { useDomRovingFocus } from '../../hooks/use-dom-roving-focus'
import { cx } from '../../styles/cx'
import {
  menuItemGroupHeadingStyles,
  menuItemGroupItemsStyles,
  menuItemGroupLargeItemsStyles,
  menuItemGroupStyles,
  menuItemGroupTightItemsStyles,
} from './menu-item.css'
import { MenuItemGroupContext, type MenuItemGroupRole } from './menu-item-group-context'

export type MenuItemGroupSize = 'medium' | 'large'
/** 행 사이 간격은 기본(size가 정함) 외에 space 1만 고를 수 있다. */
export type MenuItemGroupGap = '1'

export interface MenuItemGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, 'role'> {
  role?: MenuItemGroupRole
  size?: MenuItemGroupSize
  heading?: string
  gap?: MenuItemGroupGap
  children: ReactNode
}

// 각 행이 렌더하는 포커스 대상. 행 조립 규칙은 menu-item 계열이 소유한다.
const ITEM_SELECTOR = '[role^="menuitem"], [role="radio"]'

export function MenuItemGroup({
  role = 'menu',
  size = 'medium',
  heading,
  gap,
  className,
  children,
  'aria-label': ariaLabel,
  ...rest
}: MenuItemGroupProps) {
  const ref = useRef<HTMLDivElement>(null)
  // radiogroup은 방향키로 포커스를 옮기면 그 항목이 곧 선택된다. 선택은 행의 활성화 경로를 그대로 탄다.
  const roving = useDomRovingFocus(ref, {
    itemSelector: ITEM_SELECTOR,
    wrap: role === 'radiogroup',
    onFocusMove: item => {
      if (role === 'radiogroup') item.click()
    },
  })

  return (
    <div
      ref={ref}
      role={role}
      aria-label={heading || ariaLabel}
      className={cx(menuItemGroupStyles, className)}
      {...rest}
      {...roving}
    >
      {heading && (
        <h5 aria-hidden="true" className={menuItemGroupHeadingStyles}>
          {heading}
        </h5>
      )}
      <div
        className={cx(
          menuItemGroupItemsStyles,
          size === 'large' && menuItemGroupLargeItemsStyles,
          gap === '1' && menuItemGroupTightItemsStyles,
        )}
      >
        <MenuItemGroupContext value={{ role }}>{children}</MenuItemGroupContext>
      </div>
    </div>
  )
}
