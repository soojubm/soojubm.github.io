import {
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  type ChangeEvent,
  type InputHTMLAttributes,
  type ReactNode,
  type Ref,
} from 'react'

import { useRequiredValidation, type ValidationChange } from '../../hooks/use-required-validation'
import { useFormControl } from '../form/form-context'
import {
  checkboxIndicatorStyles,
  checkboxInputStyles,
  checkboxLabelStyles,
  checkboxRootStyles,
  checkboxSizeStyles,
  checkboxTextStyles,
} from './checkbox.css'

export type CheckboxSize = keyof typeof checkboxSizeStyles

export interface CheckboxHandle {
  /** 필수인데 선택되지 않았으면 오류를 알리고 false를 돌려준다. */
  validate(): boolean
}

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type' | 'onChange' | 'children'> {
  size?: CheckboxSize
  indeterminate?: boolean
  onChange?: (detail: { checked: boolean }) => void
  onValidationChange?: (detail: ValidationChange) => void
  ref?: Ref<CheckboxHandle>
  children?: ReactNode
}

export function Checkbox({
  size = 'medium',
  indeterminate = false,
  checked,
  defaultChecked,
  required = false,
  onChange,
  onValidationChange,
  ref,
  children,
  value,
  ...rest
}: CheckboxProps) {
  const inputId = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  // 비제어일 때는 네이티브가 소유한 값을 change에서 따라간다.
  const isChecked = useRef(checked ?? defaultChecked ?? false)
  if (checked !== undefined) isChecked.current = checked
  const validation = useRequiredValidation({
    required,
    isEmpty: () => !isChecked.current,
    onValidationChange,
  })

  useImperativeHandle(ref, () => ({ validate: validation.validate }))

  useFormControl(() => ({
    name: rest.name,
    disabled: Boolean(rest.disabled),
    validate: validation.validate,
    getValue: () => isChecked.current,
    focus: () => inputRef.current?.focus(),
    element: () => inputRef.current,
  }))

  // indeterminate는 DOM 프로퍼티뿐이다. 눌리면 네이티브가 먼저 풀므로, prop이 바뀔 때만 다시 맞춘다.
  useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate
  }, [indeterminate])

  const handleCheckboxChange = (event: ChangeEvent<HTMLInputElement>) => {
    isChecked.current = event.target.checked
    validation.revalidate()
    onChange?.({ checked: event.target.checked })
  }

  return (
    <div className={`${checkboxRootStyles} ${checkboxSizeStyles[size]}`}>
      <input
        {...rest}
        ref={inputRef}
        type="checkbox"
        id={inputId}
        className={checkboxInputStyles}
        value={value ?? ''}
        checked={checked}
        defaultChecked={defaultChecked}
        onChange={handleCheckboxChange}
      />
      <label htmlFor={inputId} className={checkboxLabelStyles}>
        <span className={checkboxIndicatorStyles} />
        <p className={checkboxTextStyles}>{children}</p>
      </label>
    </div>
  )
}
