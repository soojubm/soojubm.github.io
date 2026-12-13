import {
  useContext,
  useImperativeHandle,
  useRef,
  useState,
  type HTMLAttributes,
  type Ref,
} from 'react'

import { MultipleSelection } from '../../../../src/controllers/multiple-selection'
import { useRequiredValidation, type ValidationChange } from '../../hooks/use-required-validation'
import { visuallyHiddenStyles } from '../../styles/visually-hidden.css'
import { FieldContext, FormContext, useFormControl } from '../form/form-context'
import { Checkbox, type CheckboxHandle, type CheckboxSize } from './checkbox'
import { checkboxGroupStyles, checkboxLegendStyles } from './checkbox.css'

export interface CheckboxOption {
  value: string
  label: string
  disabled?: boolean
}

export interface CheckboxGroupProps
  extends Omit<HTMLAttributes<HTMLFieldSetElement>, 'onChange' | 'children'> {
  options: CheckboxOption[]
  /** 제어할 때 쓴다. 정하지 않으면 그룹이 스스로 선택을 갖는다. */
  values?: string[]
  defaultValues?: string[]
  name?: string
  required?: boolean
  size?: CheckboxSize
  label?: string
  hideLabel?: boolean
  onChange?: (detail: { values: string[] }) => void
  onValidationChange?: (detail: ValidationChange) => void
  ref?: Ref<Pick<CheckboxHandle, 'validate'>>
}

export function CheckboxGroup({
  options,
  values: controlledValues,
  defaultValues = [],
  name,
  required = false,
  size = 'medium',
  label,
  hideLabel = false,
  onChange,
  onValidationChange,
  ref,
  className,
  ...rest
}: CheckboxGroupProps) {
  const field = useContext(FieldContext)
  const [ownValues, setOwnValues] = useState(defaultValues)
  const values = controlledValues ?? ownValues
  // 눌린 직후 렌더 전에 revalidate가 부르는 isEmpty가 최신 선택을 보도록 따로 쥔다.
  const latestValues = useRef(values)
  latestValues.current = values
  const validation = useRequiredValidation({
    required,
    isEmpty: () => latestValues.current.length === 0,
    onValidationChange,
  })

  useImperativeHandle(ref, () => ({ validate: validation.validate }))

  const groupRef = useRef<HTMLFieldSetElement>(null)
  useFormControl(() => ({
    name,
    disabled: false,
    validate: validation.validate,
    getValue: () => latestValues.current,
    focus: () => groupRef.current?.querySelector('input')?.focus(),
    element: () => groupRef.current,
  }))

  // 선택 계산은 Lit과 같은 순수 로직을 그대로 쓴다.
  const selection = new MultipleSelection({
    getValues: () => values,
    setValues: nextValues => {
      latestValues.current = nextValues
      setOwnValues(nextValues)
      onChange?.({ values: nextValues })
    },
    getOptions: () => options,
  })

  const handleOptionChange = (option: CheckboxOption) => {
    selection.select(option)
    validation.revalidate()
  }

  return (
    <fieldset
      ref={groupRef}
      className={[checkboxGroupStyles, className].filter(Boolean).join(' ')}
      {...rest}
      // 필드가 라벨과 설명을 전하면 그 문구가 소비자가 넘긴 값보다 앞선다.
      aria-label={field?.label || rest['aria-label']}
      aria-description={field?.ariaDescription || undefined}
    >
      {label && (
        <legend className={`${checkboxLegendStyles} ${hideLabel ? visuallyHiddenStyles : ''}`}>
          {label}
        </legend>
      )}
      <FormContext value={null}>
        <FieldContext value={null}>
          {options.map(option => (
            <Checkbox
              key={option.value}
              name={name}
              value={option.value}
              size={size}
              disabled={option.disabled}
              checked={selection.isOptionSelected(option)}
              onChange={() => handleOptionChange(option)}
            >
              {option.label}
            </Checkbox>
          ))}
        </FieldContext>
      </FormContext>
    </fieldset>
  )
}
