import { useEffect, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

import { useModalSurface } from '../../hooks/use-modal-surface'
import { useOpenState } from '../../hooks/use-open-state'
import { cx } from '../../styles/cx'
import { SheetFooter, type SheetAction } from '../sheet'
import {
  sheetBackdropStyles,
  sheetBodyStyles,
  sheetPanelStyles,
  sheetScrollStyles,
  sheetStyles,
} from '../sheet/sheet.css'
import {
  dialogDescriptionStyles,
  dialogHeadingStyles,
  dialogMessageStyles,
  dialogStyles,
} from './dialog.css'

export interface DialogProps {
  /** 정하면 열림을 바깥이 쥔다. 정하지 않으면 `aria-controls`로 가리키는 트리거가 열고 닫는다. */
  open?: boolean
  /** 트리거가 `aria-controls`로 가리키는 id. */
  id?: string
  /** ESC로 스스로 닫힐 때 알린다. 열림을 바깥이 쥘 때 이 알림으로 닫는다. */
  onClose?: () => void
  /** 열림이 바뀔 때마다 알린다. */
  onToggle?: (detail: { open: boolean }) => void
  heading?: string
  description?: string
  primaryAction?: SheetAction
  secondaryAction?: SheetAction
  children?: ReactNode
}

// 확인이 필요한 작업 앞에서 쓰는 modal 표면. 의도가 불분명한 배경 클릭으로는 닫지 않는다.
// ESC는 키보드 사용자의 탈출 수단으로 남기되, 어느 액션도 실행하지 않고 닫기만 한다.
export function Dialog({
  open: controlledOpen,
  id,
  onClose,
  onToggle,
  heading = '',
  description = '',
  primaryAction,
  secondaryAction,
  children,
}: DialogProps) {
  const { open, close } = useOpenState({ open: controlledOpen, id, onClose, onToggle })
  const hostRef = useRef<HTMLDivElement>(null)

  useModalSurface(hostRef, open)

  useEffect(() => {
    if (!open) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open])

  return createPortal(
    <div
      ref={hostRef}
      id={id}
      role="alertdialog"
      aria-modal="true"
      aria-label={heading || undefined}
      tabIndex={-1}
      className={cx(sheetStyles, dialogStyles)}
      data-open={open}
    >
      <div className={sheetBackdropStyles} />
      <div className={sheetPanelStyles}>
        <div className={sheetBodyStyles}>
          <div className={sheetScrollStyles}>
            <header className={dialogMessageStyles}>
              <h3 className={dialogHeadingStyles}>{heading}</h3>
              {description && <span className={dialogDescriptionStyles}>{description}</span>}
            </header>
            {children}
          </div>
        </div>
        <SheetFooter primaryAction={primaryAction} secondaryAction={secondaryAction} />
      </div>
    </div>,
    document.getElementById('portal-root') ?? document.body,
  )
}
