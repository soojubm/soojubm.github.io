import type { InputHTMLAttributes, ReactNode } from 'react'

import { useTextField, type FieldValidator } from '../../hooks/use-text-field'
import type { ValidationChange } from '../../hooks/use-field-validity'
import { cx } from '../../styles/cx'
import { FieldDescription, FieldLabel, FieldValidation } from './field-parts'
import {
  inputControlStyles,
  inputElementStyles,
  inputRootStyles,
  inputSizeStyles,
} from './input.css'

export type InputSize = keyof typeof inputSizeStyles

/** 검증 규칙과 필드 문구는 입력에 넘기지 않고 컴포넌트가 직접 판정한다. */
export interface TextfieldBaseProps
  extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    | 'size'
    | 'type'
    | 'value'
    | 'defaultValue'
    | 'onInput'
    | 'onChange'
    | 'required'
    | 'minLength'
    | 'maxLength'
    | 'pattern'
    | 'children'
  > {
  value?: string
  defaultValue?: string
  label?: string
  description?: string
  validationText?: string
  size?: InputSize
  optional?: boolean
  hiddenLabel?: boolean
  required?: boolean
  minLength?: number
  maxLength?: number
  pattern?: string
  validator?: FieldValidator
  /** 라벨 옆에 놓는 링크 영역. */
  link?: ReactNode
  onInput?: (detail: { value: string }) => void
  onValidationChange?: (detail: ValidationChange) => void
}

export interface TextfieldProps extends TextfieldBaseProps {
  type?: InputHTMLAttributes<HTMLInputElement>['type']
  leading?: ReactNode
  trailing?: ReactNode
}

/** textfield와 passwordfield가 입력 한 줄을 그리는 공통 골격. 컨트롤 영역은 호출하는 쪽이 채운다. */
export function TextfieldShell({
  props,
  type,
  leading,
  trailing,
}: {
  props: TextfieldBaseProps
  type: string
  leading?: ReactNode
  trailing?: ReactNode
}) {
  const {
    value,
    defaultValue,
    label,
    description,
    validationText,
    size = 'medium',
    optional = false,
    hiddenLabel = false,
    required,
    minLength,
    maxLength,
    pattern,
    validator,
    link,
    onInput,
    onValidationChange,
    name,
    disabled,
    placeholder,
    className,
    ...rest
  } = props

  const field = useTextField<HTMLInputElement>({
    name,
    value,
    defaultValue,
    disabled,
    validationText,
    rules: { type: type as never, required, minLength, maxLength, pattern, validator },
    revalidateOn: 'render',
    onInput,
    onValidationChange,
  })
  const ariaInvalid = rest['aria-invalid'] ?? (field.invalid ? 'true' : undefined)

  return (
    <div
      className={cx(inputRootStyles, inputSizeStyles[size], className)}
      data-disabled={disabled ? '' : undefined}
    >
      {label && (
        <FieldLabel htmlFor={field.id} optional={optional} hidden={hiddenLabel}>
          {label}
        </FieldLabel>
      )}
      {link}
      <div className={inputControlStyles} aria-invalid={ariaInvalid}>
        {leading}
        <input
          {...rest}
          ref={field.elementRef}
          id={field.id}
          type={type}
          value={field.value}
          name={name || undefined}
          placeholder={placeholder || undefined}
          disabled={disabled}
          aria-invalid={ariaInvalid}
          aria-describedby={field.describedBy(Boolean(description)) || undefined}
          className={inputElementStyles}
          onChange={field.handleInput}
          onBlur={field.handleFocusOut}
        />
        {trailing}
      </div>
      {description && <FieldDescription id={field.descriptionId}>{description}</FieldDescription>}
      {field.resolvedValidationText && (
        <FieldValidation id={field.validationId}>{field.resolvedValidationText}</FieldValidation>
      )}
    </div>
  )
}

export function Textfield({ type = 'text', leading, trailing, ...props }: TextfieldProps) {
  return <TextfieldShell props={props} type={type} leading={leading} trailing={trailing} />
}
