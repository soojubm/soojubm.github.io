import { useEffect, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

import { useOpenState } from '../../hooks/use-open-state'
import { toastStyles } from './toast.css'

export interface ToastProps {
  /** 정하면 열림을 바깥이 쥔다. 정하지 않으면 `aria-controls`로 가리키는 트리거가 띄운다. */
  open?: boolean
  /** 트리거가 `aria-controls`로 가리키는 id. */
  id?: string
  /** 표시 시간이 지나 스스로 닫힐 때 알린다. 열림을 바깥이 쥘 때 이 알림으로 닫는다. */
  onClose?: () => void
  /** 열림이 바뀔 때마다 알린다. */
  onToggle?: (detail: { open: boolean }) => void
  children: ReactNode
}

// 스스로 닫히기까지의 표시 시간(ms). transient 동작은 내부 책임이라 prop으로 노출하지 않는다.
const DURATION = 3000

// 결과를 알리는 표면이라 트리거는 띄우기만 하고, 열려 있을 때 다시 누르면 표시 시간이 처음부터 흐른다.
// 포인터나 포커스가 올라가 있는 동안에는 시간을 재지 않는다.
export function Toast({ open: controlledOpen, id, onClose, onToggle, children }: ToastProps) {
  const { open, close, showCount } = useOpenState({
    open: controlledOpen,
    id,
    onClose,
    onToggle,
    triggerAction: 'show',
  })
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const engaged = hovered || focused

  useEffect(() => {
    if (!open || engaged) return

    const timer = window.setTimeout(close, DURATION)
    return () => window.clearTimeout(timer)
  }, [open, engaged, showCount])

  // 닫히면 올라가 있던 상태도 비운다. 사라진 표면의 mouseleave는 오지 않기 때문이다.
  useEffect(() => {
    if (open) return

    setHovered(false)
    setFocused(false)
  }, [open])

  return createPortal(
    <div
      id={id}
      role="status"
      className={toastStyles}
      data-open={open}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      {children}
    </div>,
    document.getElementById('portal-root') ?? document.body,
  )
}
