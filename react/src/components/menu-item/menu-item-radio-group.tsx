import { useState } from 'react'

import { MenuItemGroup, type MenuItemGroupGap, type MenuItemGroupSize } from './menu-item-group'
import type { MenuOption } from './menu-item-checkbox-group'
import { MenuItemRadio } from './menu-item-radio'

export interface MenuItemRadioGroupProps {
  options: MenuOption[]
  /** 제어할 때 쓴다. 정하지 않으면 그룹이 스스로 선택을 갖는다. */
  value?: string
  defaultValue?: string
  name?: string
  size?: MenuItemGroupSize
  gap?: MenuItemGroupGap
  'aria-label'?: string
  onChange?: (detail: { value: string }) => void
}

export function MenuItemRadioGroup({
  options,
  value,
  defaultValue = '',
  size = 'medium',
  gap,
  'aria-label': ariaLabel,
  onChange,
}: MenuItemRadioGroupProps) {
  const [innerValue, setInnerValue] = useState(defaultValue)
  const current = value ?? innerValue

  const handleChange = (option: MenuOption) => {
    setInnerValue(option.value)
    onChange?.({ value: option.value })
  }

  return (
    <MenuItemGroup role="radiogroup" size={size} gap={gap} aria-label={ariaLabel}>
      {options.map(option => (
        <MenuItemRadio
          key={option.value}
          // 보조 설명이 붙은 행은 두 줄을 담아야 하므로 medium으로 그린다.
          size={option.description ? 'medium' : 'small'}
          value={option.value}
          label={option.label}
          description={option.description}
          icon={option.icon}
          emoji={option.emoji}
          disabled={option.disabled}
          checked={option.value === current}
          onChange={() => handleChange(option)}
        />
      ))}
    </MenuItemGroup>
  )
}
