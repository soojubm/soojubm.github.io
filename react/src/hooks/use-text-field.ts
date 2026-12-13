import { useEffect, useId, useRef, useState, type ChangeEvent } from 'react'

import type {
  FieldRules,
  FieldValidator,
} from '../../../src/components/common/input/semantics/field-rules'
import { getFieldError } from '../../../src/components/common/input/semantics/field-rules'
import { useFormControl } from '../components/form/form-context'
import { useFieldValidity, type ValidationChange } from './use-field-validity'

export type { FieldValidator }

export interface TextFieldOptions {
  name?: string
  value?: string
  defaultValue?: string
  disabled?: boolean
  validationText?: string
  rules: Omit<FieldRules, 'required'> & { required?: boolean }
  /** 입력할 때마다 오류가 표시돼 있으면 다시 검증하는 시점이 필드마다 다르다(textfield는 렌더 뒤, textarea는 입력 즉시). */
  revalidateOn: 'render' | 'input'
  onInput?: (detail: { value: string }) => void
  onValidationChange?: (detail: ValidationChange) => void
}

/**
 * textfield·passwordfield·textarea가 공유하는 값 동기화, 규칙 검증, 폼 등록.
 * 검증은 포커스를 벗어날 때 처음 하고, 오류가 표시된 뒤에는 고치는 즉시 오류가 사라진다.
 * 소비자가 넘긴 validationText가 자체 검사 결과보다 우선한다.
 */
export function useTextField<Element extends HTMLInputElement | HTMLTextAreaElement>(
  options: TextFieldOptions,
) {
  const id = useId()
  const elementRef = useRef<Element>(null)
  const [ownValue, setOwnValue] = useState(options.defaultValue ?? '')
  const value = options.value ?? ownValue
  // 입력 직후 렌더 전에 검증이 최신 값을 읽도록 따로 쥔다.
  const valueRef = useRef(value)
  valueRef.current = value

  const validity = useFieldValidity({
    getError: () =>
      getFieldError(valueRef.current, {
        ...options.rules,
        required: Boolean(options.rules.required),
      }),
    onValidationChange: options.onValidationChange,
  })

  useFormControl(() => ({
    name: options.name,
    disabled: Boolean(options.disabled),
    validate: validity.validate,
    getValue: () => valueRef.current,
    focus: () => elementRef.current?.focus(),
    element: () => elementRef.current,
  }))

  const { required, minLength, maxLength, pattern, validator } = options.rules
  useEffect(() => {
    if (options.revalidateOn === 'render') validity.revalidate()
    // 값과 규칙이 바뀔 때만 다시 검증한다.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, required, minLength, maxLength, pattern, validator])

  const handleInput = (event: ChangeEvent<Element>) => {
    valueRef.current = event.target.value
    setOwnValue(event.target.value)
    if (options.revalidateOn === 'input') validity.revalidate()
    options.onInput?.({ value: event.target.value })
  }

  const resolvedValidationText = options.validationText || validity.validityText
  const descriptionId = `${id}-description`
  const validationId = `${id}-validation`

  return {
    id,
    elementRef,
    value,
    resolvedValidationText,
    invalid: Boolean(validity.validityText),
    descriptionId,
    validationId,
    describedBy: (hasDescription: boolean) =>
      [hasDescription && descriptionId, resolvedValidationText && validationId]
        .filter(Boolean)
        .join(' '),
    handleInput,
    handleFocusOut: () => {
      validity.validate()
    },
    validate: validity.validate,
  }
}
