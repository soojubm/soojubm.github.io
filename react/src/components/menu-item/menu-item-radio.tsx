import { useState } from 'react'

import { menuItemRadioIndicatorStyles } from './menu-item.css'
import { MenuItemCheckedRow, type MenuItemPresentation } from './menu-item-row'

export interface MenuItemRadioProps extends MenuItemPresentation {
  /** 제어할 때 쓴다. 정하지 않으면 행이 스스로 선택을 갖는다. */
  checked?: boolean
  defaultChecked?: boolean
  disabled?: boolean
  value?: string
  onChange?: (detail: { checked: boolean }) => void
}

// menu 밖(radiogroup)에서 쓰이므로 menuitemradio가 아니라 radio로 둔다.
export function MenuItemRadio({
  checked,
  defaultChecked = false,
  disabled = false,
  value: _value,
  onChange,
  ...presentation
}: MenuItemRadioProps) {
  const [innerChecked, setInnerChecked] = useState(defaultChecked)
  const current = checked ?? innerChecked

  const activate = () => {
    if (disabled || current) return

    setInnerChecked(true)
    onChange?.({ checked: true })
  }

  return (
    <MenuItemCheckedRow
      {...presentation}
      role="radio"
      disabled={disabled}
      checked={current}
      indicatorClassName={menuItemRadioIndicatorStyles}
      onActivate={activate}
    />
  )
}
