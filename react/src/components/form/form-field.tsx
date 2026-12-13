import { useMemo, useState, type ReactNode } from 'react'

import { cx } from '../../styles/cx'
import { FieldDescription, FieldLabel, FieldValidation } from '../input/field-parts'
import { FieldContext, type FieldContextValue } from './form-context'
import { formFieldStyles } from './form.css'

export interface FormFieldProps {
  label?: string
  description?: string
  validationText?: string
  optional?: boolean
  className?: string
  children: ReactNode
}

/** 라벨이 없는 컨트롤(체크박스·라디오 그룹)에 라벨·설명·검증 문구를 붙인다. */
export function FormField({
  label = '',
  description = '',
  validationText = '',
  optional = false,
  className,
  children,
}: FormFieldProps) {
  const [controlValidationText, setControlValidationText] = useState('')
  // 소비자가 넘긴 문구가 컨트롤이 스스로 검증한 결과보다 우선한다.
  const resolvedValidationText = validationText || controlValidationText
  const ariaDescription = [description, resolvedValidationText].filter(Boolean).join(' ')

  const value = useMemo<FieldContextValue>(
    () => ({
      label,
      ariaDescription,
      invalid: Boolean(resolvedValidationText),
      reportValidation: setControlValidationText,
    }),
    [label, ariaDescription, resolvedValidationText],
  )

  return (
    <div className={cx(formFieldStyles, className)}>
      <FieldLabel optional={optional}>{label}</FieldLabel>
      <FieldContext value={value}>{children}</FieldContext>
      {description && <FieldDescription>{description}</FieldDescription>}
      {resolvedValidationText && <FieldValidation>{resolvedValidationText}</FieldValidation>}
    </div>
  )
}
