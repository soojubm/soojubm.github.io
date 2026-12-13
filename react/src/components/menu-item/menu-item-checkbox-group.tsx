import { useRef, useState } from 'react'

import { MultipleSelection } from '../../../../src/controllers/multiple-selection'
import { MenuItemCheckbox } from './menu-item-checkbox'
import { MenuItemGroup, type MenuItemGroupGap, type MenuItemGroupSize } from './menu-item-group'
import type { MenuItemPresentation } from './menu-item-row'

export interface MenuOption extends Pick<MenuItemPresentation, 'description' | 'icon' | 'emoji'> {
  value: string
  label: string
  disabled?: boolean
}

export interface MenuItemCheckboxGroupProps {
  options: MenuOption[]
  /** 제어할 때 쓴다. 정하지 않으면 그룹이 스스로 선택을 갖는다. */
  values?: string[]
  defaultValues?: string[]
  size?: MenuItemGroupSize
  gap?: MenuItemGroupGap
  'aria-label'?: string
  onChange?: (detail: { values: string[] }) => void
}

export function MenuItemCheckboxGroup({
  options,
  values,
  defaultValues = [],
  size = 'medium',
  gap,
  'aria-label': ariaLabel,
  onChange,
}: MenuItemCheckboxGroupProps) {
  const [innerValues, setInnerValues] = useState(defaultValues)
  const current = values ?? innerValues
  const latest = useRef(current)
  latest.current = current

  const handleChange = (option: MenuOption) => {
    const selection = new MultipleSelection({
      getValues: () => latest.current,
      setValues: next => {
        latest.current = next
      },
      getOptions: () => options,
    })
    selection.select(option)
    setInnerValues(latest.current)
    onChange?.({ values: latest.current })
  }

  return (
    <MenuItemGroup size={size} gap={gap} aria-label={ariaLabel}>
      {options.map(option => (
        <MenuItemCheckbox
          key={option.value}
          // 보조 설명이 붙은 행은 두 줄을 담아야 하므로 medium으로 그린다.
          size={option.description ? 'medium' : 'small'}
          value={option.value}
          label={option.label}
          description={option.description}
          icon={option.icon}
          emoji={option.emoji}
          disabled={option.disabled}
          checked={current.includes(option.value)}
          onChange={() => handleChange(option)}
        />
      ))}
    </MenuItemGroup>
  )
}
