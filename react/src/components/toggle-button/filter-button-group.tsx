import { useRef, useState, type HTMLAttributes } from 'react'

import { MultipleSelection } from '../../../../src/controllers/multiple-selection'
import { SingleSelection } from '../../../../src/controllers/single-selection'
import { cx } from '../../styles/cx'
import { useDomRovingFocus } from '../../hooks/use-dom-roving-focus'
import { filterButtonGroupStyles } from './filter-button-group.css'
import { ToggleButton } from './toggle-button'

export interface FilterOption {
  value: string
  label: string
  icon?: string
  disabled?: boolean
  /** 눌리면 선택할 수 있는 모든 항목을 한 번에 켜고 끈다. */
  selectAll?: boolean
}

export interface FilterButtonGroupProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'children'> {
  mode?: 'single' | 'multiple'
  options: FilterOption[]
  /** 제어할 때 쓴다. 정하지 않으면 그룹이 스스로 선택을 갖는다. */
  values?: string[]
  defaultValues?: string[]
  orientation?: 'horizontal' | 'vertical'
  onChange?: (detail: { values: string[] }) => void
}

// 선택된 항목에는 check 아이콘을 붙여 색이 아닌 표시로도 선택을 알린다.
const CHECK_ICON = 'checkmark'

export function FilterButtonGroup({
  mode = 'single',
  options,
  values,
  defaultValues = [],
  orientation = 'horizontal',
  onChange,
  className,
  ...rest
}: FilterButtonGroupProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [ownValues, setOwnValues] = useState(defaultValues)
  const current = values ?? ownValues
  const roving = useDomRovingFocus(ref, {
    itemSelector: 'button',
    orientation,
    selectedAttribute: 'aria-pressed',
  })

  const commit = (next: string[]) => {
    if (values === undefined) setOwnValues(next)
    onChange?.({ values: next })
  }

  const selection =
    mode === 'multiple'
      ? new MultipleSelection({
          getValues: () => current,
          setValues: commit,
          getOptions: () => options,
        })
      : new SingleSelection({
          getValue: () => current[0] ?? '',
          setValue: value => commit(value ? [value] : []),
        })

  return (
    <div
      {...rest}
      ref={ref}
      role="group"
      className={cx(filterButtonGroupStyles, className)}
      onKeyDown={roving.onKeyDown}
    >
      {options.map(option => {
        const selected = selection.isOptionSelected(option)

        return (
          <ToggleButton
            key={option.value}
            pressed={selected}
            disabled={option.disabled}
            icon={option.icon ?? (selected ? CHECK_ICON : undefined)}
            onChange={() => !option.disabled && selection.select(option)}
          >
            {option.label}
          </ToggleButton>
        )
      })}
    </div>
  )
}
