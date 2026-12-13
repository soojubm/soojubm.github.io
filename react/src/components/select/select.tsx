import { useContext, useEffect, useId, useRef, useState, type HTMLAttributes } from 'react'

import { ICON_NAMES } from '../../../../src/components/common/icon/icon-names'
import { useRovingFocus } from '../../hooks/use-roving-focus'
import { cx } from '../../styles/cx'
import { buttonBaseStyles, buttonVariantStyles } from '../button/button.css'
import { FieldContext, useFormControl } from '../form/form-context'
import { Icon } from '../icon/icon'
import { FieldDescription, FieldLabel } from '../input/field-parts'
import { Popover, type PopoverPlacement } from '../popover/popover'
import {
  expandIconStyles,
  indicatorBoxStyles,
  selectDescriptionStyles,
  selectedIndicatorStyles,
  selectExpandIndicatorStyles,
  selectListboxStyles,
  selectOptionContentStyles,
  selectOptionStyles,
  selectStyles,
} from './select.css'

export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

export type SelectVariant = 'secondary' | 'tertiary'

// 옵션 5개까지 보이고 나머지는 스크롤한다. 옵션 행은 small list-item 높이이고, 패널의 padding·border를 더한다.
const POPOVER_MAX_HEIGHT =
  'min(400px, calc(5 * var(--size-32) + 2 * (var(--overlay-panel-padding) + var(--border-width))))'

export interface SelectProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'onToggle' | 'defaultValue'> {
  options: SelectOption[]
  /** 제어할 때 쓴다. 정하지 않으면 선택을 스스로 갖는다. */
  value?: string
  defaultValue?: string
  name?: string
  /** 트리거 버튼의 variant. 배경 없이 본문에 얹을 때 tertiary를 쓴다. */
  variant?: SelectVariant
  placement?: PopoverPlacement
  label?: string
  description?: string
  onChange?: (detail: { value: string }) => void
  onToggle?: (detail: { open: boolean }) => void
}

export function Select({
  options,
  value,
  defaultValue = '',
  name,
  variant = 'secondary',
  placement = 'bottom-start',
  label,
  description,
  className,
  onChange,
  onToggle,
  'aria-label': ariaLabelProp,
  ...rest
}: SelectProps) {
  const field = useContext(FieldContext)
  const baseId = useId()
  const triggerId = `${baseId}-trigger`
  const labelId = `${baseId}-label`
  const valueId = `${baseId}-value`
  const descriptionId = `${baseId}-description`
  const [trigger, setTrigger] = useState<HTMLButtonElement | null>(null)
  const [open, setOpen] = useState(false)
  const [innerValue, setInnerValue] = useState(defaultValue)
  const wasOpenRef = useRef<boolean | undefined>(undefined)

  // 네이티브 select처럼 value가 비어 있으면 첫 번째 활성 옵션으로 채운다.
  const current = value ?? innerValue
  const selected = current || (options.find(option => !option.disabled)?.value ?? '')
  const selectedIndex = options.findIndex(option => option.value === selected)
  const currentLabel = options[selectedIndex]?.label ?? ''
  const ariaLabel = ariaLabelProp || field?.label || ''
  const accessibleName = label || ariaLabel

  const roving = useRovingFocus({
    focusable: options.map(option => !option.disabled),
    activeIndex: selectedIndex,
  })

  useFormControl(() => ({
    name,
    disabled: false,
    validate: () => true,
    getValue: () => selected,
    focus: () => trigger?.focus(),
    element: () => trigger,
  }))

  // 렌더가 끝날 때마다 직전 열림 값과 비교해 알리므로, 트리거·외부 클릭·ESC 어느 경로로 바뀌어도 한 번씩 나간다.
  useEffect(() => {
    const wasOpen = wasOpenRef.current
    wasOpenRef.current = open
    if (wasOpen === undefined || wasOpen === open) return

    onToggle?.({ open })
  }, [open])

  const select = (next: string) => {
    setOpen(false)
    if (next === selected) return

    setInnerValue(next)
    onChange?.({ value: next })
  }

  // aria-label은 버튼 콘텐츠를 대체하므로, 컨트롤 이름에 현재 값을 이어 붙여 선택값이 함께 읽히게 한다.
  // 보이는 label이 있으면 aria-labelledby가 label과 현재 값을 함께 가리킨다.
  const triggerLabel = label || !ariaLabel ? undefined : `${ariaLabel}, ${currentLabel}`

  return (
    <div className={cx(selectStyles, className)} {...rest}>
      {label && (
        <FieldLabel id={labelId} htmlFor={triggerId}>
          {label}
        </FieldLabel>
      )}
      <button
        ref={setTrigger}
        id={triggerId}
        type="button"
        className={cx(buttonBaseStyles, buttonVariantStyles[variant])}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={label ? `${labelId} ${valueId}` : undefined}
        aria-label={triggerLabel}
        aria-describedby={description ? descriptionId : undefined}
        onClick={() => setOpen(!open)}
      >
        <span id={valueId}>{currentLabel}</span>
        <span aria-hidden="true" className={cx(indicatorBoxStyles, selectExpandIndicatorStyles)}>
          <span className={expandIconStyles}>
            <Icon name={ICON_NAMES.EXPAND} />
          </span>
        </span>
      </button>
      {description && (
        <FieldDescription id={descriptionId} className={selectDescriptionStyles}>
          {description}
        </FieldDescription>
      )}
      <Popover
        open={open}
        onClose={() => setOpen(false)}
        anchor={trigger}
        placement={placement}
        style={{ '--overlay-panel-max-height': POPOVER_MAX_HEIGHT } as React.CSSProperties}
      >
        <div
          role="listbox"
          aria-label={accessibleName || undefined}
          className={selectListboxStyles}
          {...roving.listProps}
        >
          {options.map((option, index) => (
            <div
              key={option.value}
              role="option"
              aria-selected={option.value === selected}
              aria-disabled={option.disabled ? true : undefined}
              className={selectOptionStyles}
              {...roving.getItemProps(index)}
              onClick={() => !option.disabled && select(option.value)}
              onKeyDown={event => {
                if (event.key !== 'Enter' && event.key !== ' ') return

                event.preventDefault()
                if (!option.disabled) select(option.value)
              }}
            >
              <span className={selectOptionContentStyles}>{option.label}</span>
              <span aria-hidden="true" className={indicatorBoxStyles}>
                <span className={selectedIndicatorStyles}>
                  <Icon name={ICON_NAMES.CHECK} />
                </span>
              </span>
            </div>
          ))}
        </div>
      </Popover>
    </div>
  )
}
