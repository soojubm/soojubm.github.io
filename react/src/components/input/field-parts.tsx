import type { ReactNode } from 'react'

import { cx } from '../../styles/cx'
import {
  captionStyles,
  fieldDescriptionStyles,
  fieldTextStyles,
  fieldValidationStyles,
  inputLabelHiddenStyles,
  inputLabelStyles,
} from './input.css'

interface FieldLabelProps {
  htmlFor?: string
  optional?: boolean
  hidden?: boolean
  children?: ReactNode
}

export function FieldLabel({
  htmlFor,
  optional = false,
  hidden = false,
  children,
}: FieldLabelProps) {
  return (
    <label htmlFor={htmlFor} className={cx(inputLabelStyles, hidden && inputLabelHiddenStyles)}>
      {children}
      {optional && <span className={captionStyles}>선택입력</span>}
    </label>
  )
}

interface FieldTextProps {
  id?: string
  className?: string
  children: ReactNode
}

export function FieldDescription({ id, className, children }: FieldTextProps) {
  return (
    <p id={id} className={cx(fieldTextStyles, fieldDescriptionStyles, className)}>
      {children}
    </p>
  )
}

export function FieldValidation({ id, children }: FieldTextProps) {
  return (
    <p id={id} className={cx(fieldTextStyles, fieldValidationStyles)}>
      {children}
    </p>
  )
}
