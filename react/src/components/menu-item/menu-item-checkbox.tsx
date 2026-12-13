import { useState } from 'react'

import { menuItemCheckboxIndicatorStyles } from './menu-item.css'
import { MenuItemCheckedRow, useInMenu, type MenuItemPresentation } from './menu-item-row'

export interface MenuItemCheckboxProps extends MenuItemPresentation {
  /** 제어할 때 쓴다. 정하지 않으면 행이 스스로 켜짐을 갖는다. */
  checked?: boolean
  defaultChecked?: boolean
  disabled?: boolean
  value?: string
  onChange?: (detail: { checked: boolean }) => void
}

export function MenuItemCheckbox({
  checked,
  defaultChecked = false,
  disabled = false,
  value: _value,
  onChange,
  ...presentation
}: MenuItemCheckboxProps) {
  const inMenu = useInMenu()
  const [innerChecked, setInnerChecked] = useState(defaultChecked)
  const current = checked ?? innerChecked

  const activate = () => {
    if (disabled) return

    setInnerChecked(!current)
    onChange?.({ checked: !current })
  }

  return (
    <MenuItemCheckedRow
      {...presentation}
      role={inMenu ? 'menuitemcheckbox' : 'checkbox'}
      disabled={disabled}
      checked={current}
      indicatorClassName={menuItemCheckboxIndicatorStyles}
      onActivate={activate}
    />
  )
}
