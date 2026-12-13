import {
  Fragment,
  useContext,
  useId,
  useImperativeHandle,
  useRef,
  useState,
  type HTMLAttributes,
  type Ref,
} from 'react'

import { SingleSelection } from '../../../../src/controllers/single-selection'
import { useRequiredValidation, type ValidationChange } from '../../hooks/use-required-validation'
import { cx } from '../../styles/cx'
import { visuallyHiddenStyles } from '../../styles/visually-hidden.css'
import { FieldContext, useFormControl } from '../form/form-context'
import {
  radioIndicatorStyles,
  radioInputStyles,
  radioLabelStyles,
  radioLegendStyles,
  radioRootStyles,
  radioSizeStyles,
  radioTextStyles,
} from './radio.css'

export interface RadioOption {
  value: string
  label: string
  disabled?: boolean
}

export interface RadioGroupProps
  extends Omit<HTMLAttributes<HTMLFieldSetElement>, 'onChange' | 'children'> {
  options: RadioOption[]
  value?: string
  defaultValue?: string
  name?: string
  size?: keyof typeof radioSizeStyles
  disabled?: boolean
  required?: boolean
  label?: string
  hideLabel?: boolean
  onChange?: (detail: { value: string }) => void
  onValidationChange?: (detail: ValidationChange) => void
  ref?: Ref<{ validate(): boolean }>
}

export function RadioGroup({
  options,
  value: controlledValue,
  defaultValue = '',
  name,
  size = 'medium',
  disabled = false,
  required = false,
  label,
  hideLabel = false,
  onChange,
  onValidationChange,
  ref,
  className,
  ...rest
}: RadioGroupProps) {
  const field = useContext(FieldContext)
  const groupName = useId()
  const [ownValue, setOwnValue] = useState(defaultValue)
  const value = controlledValue ?? ownValue
  const latestValue = useRef(value)
  latestValue.current = value

  const selection = new SingleSelection({
    getValue: () => value,
    setValue: nextValue => {
      latestValue.current = nextValue
      setOwnValue(nextValue)
      onChange?.({ value: nextValue })
    },
  })
  const validation = useRequiredValidation({
    required,
    isEmpty: () => !latestValue.current,
    onValidationChange,
  })

  useImperativeHandle(ref, () => ({ validate: validation.validate }))

  const groupRef = useRef<HTMLFieldSetElement>(null)
  useFormControl(() => ({
    name,
    disabled,
    validate: validation.validate,
    getValue: () => latestValue.current,
    focus: () => groupRef.current?.querySelector('input')?.focus(),
    element: () => groupRef.current,
  }))

  const handleOptionChange = (option: RadioOption) => {
    selection.select(option)
    validation.revalidate()
  }

  return (
    <fieldset
      ref={groupRef}
      role="radiogroup"
      className={cx(radioRootStyles, radioSizeStyles[size], className)}
      disabled={disabled}
      {...rest}
      aria-label={field?.label || rest['aria-label']}
      aria-description={field?.ariaDescription || undefined}
      aria-invalid={field?.invalid ? true : rest['aria-invalid']}
    >
      {label && (
        <legend className={cx(radioLegendStyles, hideLabel && visuallyHiddenStyles)}>
          {label}
        </legend>
      )}
      {options.map(option => {
        const inputId = `${groupName}-${option.value}`

        return (
          <Fragment key={option.value}>
            <input
              type="radio"
              id={inputId}
              className={radioInputStyles}
              name={name || groupName}
              value={option.value}
              checked={selection.isOptionSelected(option)}
              disabled={option.disabled}
              onChange={() => handleOptionChange(option)}
            />
            <label htmlFor={inputId} className={radioLabelStyles}>
              <span className={radioIndicatorStyles} />
              <p className={radioTextStyles}>{option.label}</p>
            </label>
          </Fragment>
        )
      })}
    </fieldset>
  )
}
