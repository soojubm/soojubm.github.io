import type { HTMLAttributes } from 'react'

import { cx } from '../../styles/cx'
import { formFieldsetGapStyles, formFieldsetStyles } from './form.css'

export interface FormFieldsetProps extends HTMLAttributes<HTMLDivElement> {
  gap?: keyof typeof formFieldsetGapStyles
}

export function FormFieldset({ gap = '3', className, ...rest }: FormFieldsetProps) {
  return (
    <div
      role="group"
      className={cx(formFieldsetStyles, formFieldsetGapStyles[gap], className)}
      {...rest}
    />
  )
}
