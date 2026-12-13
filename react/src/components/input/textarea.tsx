import { useLayoutEffect, type TextareaHTMLAttributes } from 'react'

import type { ValidationChange } from '../../hooks/use-field-validity'
import { useTextField } from '../../hooks/use-text-field'
import { cx } from '../../styles/cx'
import { FieldDescription, FieldLabel, FieldValidation } from './field-parts'
import {
  inputControlStyles,
  inputRootStyles,
  textareaControlStyles,
  textareaCountStyles,
  textareaElementStyles,
  textareaFooterStyles,
} from './input.css'

const MAX_VISIBLE_ROWS = 5

export interface TextareaProps
  extends Omit<
    TextareaHTMLAttributes<HTMLTextAreaElement>,
    | 'value'
    | 'defaultValue'
    | 'onInput'
    | 'onChange'
    | 'required'
    | 'minLength'
    | 'maxLength'
    | 'rows'
    | 'children'
  > {
  value?: string
  defaultValue?: string
  label?: string
  description?: string
  validationText?: string
  optional?: boolean
  rows?: number
  required?: boolean
  minLength?: number
  /** 입력할 수 있는 글자 수. 지정하면 입력한 글자 수를 함께 보여 준다. */
  maxLength?: number
  onInput?: (detail: { value: string }) => void
  onValidationChange?: (detail: ValidationChange) => void
}

export function Textarea({
  value,
  defaultValue,
  label,
  description,
  validationText,
  optional = false,
  rows = 2,
  required,
  minLength,
  maxLength,
  onInput,
  onValidationChange,
  name,
  disabled,
  placeholder,
  className,
  ...rest
}: TextareaProps) {
  const field = useTextField<HTMLTextAreaElement>({
    name,
    value,
    defaultValue,
    disabled,
    validationText,
    rules: { required, minLength, maxLength },
    revalidateOn: 'input',
    onInput,
    onValidationChange,
  })
  const ariaInvalid = rest['aria-invalid'] ?? (field.invalid ? 'true' : undefined)

  // 내용에 맞춰 rows 범위 안에서 높이를 맞춘다.
  useLayoutEffect(() => {
    const textarea = field.elementRef.current
    if (!textarea) return

    textarea.style.height = 'auto'
    const computed = getComputedStyle(textarea)
    const fontSize = Number.parseFloat(computed.fontSize)
    const lineHeight = Number.parseFloat(computed.lineHeight) || fontSize * 1.2
    const paddingBlock =
      Number.parseFloat(computed.paddingTop) + Number.parseFloat(computed.paddingBottom)
    const minHeight = lineHeight * rows + paddingBlock
    const maxHeight = lineHeight * MAX_VISIBLE_ROWS + paddingBlock

    textarea.style.height = `${Math.min(Math.max(textarea.scrollHeight, minHeight), maxHeight)}px`
    textarea.style.overflowY = textarea.scrollHeight > maxHeight ? 'auto' : 'hidden'
  }, [field.value, rows, field.elementRef])

  const hasFooter = Boolean(description) || maxLength !== undefined

  return (
    <div className={cx(inputRootStyles, className)} data-disabled={disabled ? '' : undefined}>
      {label && (
        <FieldLabel htmlFor={field.id} optional={optional}>
          {label}
        </FieldLabel>
      )}
      <div className={cx(inputControlStyles, textareaControlStyles)} aria-invalid={ariaInvalid}>
        <textarea
          {...rest}
          ref={field.elementRef}
          id={field.id}
          rows={rows}
          maxLength={maxLength}
          value={field.value}
          name={name || undefined}
          placeholder={placeholder || undefined}
          disabled={disabled}
          aria-invalid={ariaInvalid}
          aria-describedby={field.describedBy(Boolean(description)) || undefined}
          className={textareaElementStyles}
          onChange={field.handleInput}
          onBlur={field.handleFocusOut}
        />
      </div>
      {hasFooter && (
        <div className={textareaFooterStyles}>
          {description && (
            <FieldDescription id={field.descriptionId}>{description}</FieldDescription>
          )}
          {maxLength !== undefined && (
            <FieldDescription className={textareaCountStyles}>
              {field.value.length} / {maxLength}
            </FieldDescription>
          )}
        </div>
      )}
      {field.resolvedValidationText && (
        <FieldValidation id={field.validationId}>{field.resolvedValidationText}</FieldValidation>
      )}
    </div>
  )
}
