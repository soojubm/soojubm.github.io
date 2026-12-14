import { useState, type ButtonHTMLAttributes, type ReactNode } from 'react'

import { cx } from '../../styles/cx'
import { buttonBaseStyles, buttonSelectedStyles } from '../button/button.css'
import { Icon } from '../icon'

export interface ToggleButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange' | 'type' | 'value'> {
  /** 정하면 누름 상태를 바깥이 쥔다. */
  pressed?: boolean
  defaultPressed?: boolean
  /** 눌린 동안 `children`을 이 문구로 바꿔 보인다. */
  pressedLabel?: string
  value?: string
  icon?: string
  onChange?: (detail: { pressed: boolean }) => void
  children?: ReactNode
}

export function ToggleButton({
  pressed: controlledPressed,
  defaultPressed = false,
  pressedLabel,
  value,
  icon,
  onChange,
  onClick,
  className,
  children,
  ...rest
}: ToggleButtonProps) {
  const [innerPressed, setInnerPressed] = useState(defaultPressed)
  const pressed = controlledPressed ?? innerPressed

  const renderLabel = () => {
    if (pressed && pressedLabel) return pressedLabel

    return children
  }

  return (
    <button
      {...rest}
      type="button"
      value={value}
      aria-pressed={pressed}
      className={cx(buttonBaseStyles, buttonSelectedStyles, className)}
      onClick={event => {
        onClick?.(event)
        const next = !pressed
        if (controlledPressed === undefined) setInnerPressed(next)
        onChange?.({ pressed: next })
      }}
    >
      {icon && <Icon name={icon} />} {renderLabel()}
    </button>
  )
}
