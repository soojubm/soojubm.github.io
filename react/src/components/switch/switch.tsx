import { useId, type ChangeEvent, type InputHTMLAttributes, type ReactNode } from 'react'

import { switchInputStyles, switchLabelStyles, switchRootStyles } from './switch.css'

export interface SwitchProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'role' | 'onChange' | 'children'> {
  onChange?: (detail: { checked: boolean }) => void
  children?: ReactNode
}

export function Switch({ onChange, children, ...rest }: SwitchProps) {
  const inputId = useId()

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) =>
    onChange?.({ checked: event.target.checked })

  return (
    <div className={switchRootStyles}>
      <div>
        <input
          {...rest}
          id={inputId}
          type="checkbox"
          role="switch"
          className={switchInputStyles}
          onChange={handleInputChange}
        />
        <label htmlFor={inputId} className={switchLabelStyles}>
          {children}
        </label>
      </div>
    </div>
  )
}
