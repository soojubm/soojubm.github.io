import { useEffect, useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

import { ICON_NAMES } from '../../../../src/components/common/icon/icon-names'
import { useModalSurface } from '../../hooks/use-modal-surface'
import { useOpenState } from '../../hooks/use-open-state'
import { cx } from '../../styles/cx'
import { Button } from '../button'
import { IconButton } from '../icon-button'
import {
  sheetBackdropStyles,
  sheetBodyStyles,
  sheetDragHandleStyles,
  sheetFooterButtonStyles,
  sheetFooterStyles,
  sheetFullWidthStyles,
  sheetHeaderStyles,
  sheetHeadingStyles,
  sheetPanelOpenStyles,
  sheetPanelStyles,
  sheetPlacementStyles,
  sheetScrollStyles,
  sheetStyles,
  sheetWidthStyles,
} from './sheet.css'

export type SheetPlacement = keyof typeof sheetPlacementStyles
export type SheetWidth = keyof typeof sheetWidthStyles

export interface SheetAction {
  label: string
  disabled?: boolean
  onClick?: () => void
}

export interface SheetProps {
  /** 정하면 열림을 바깥이 쥔다. 정하지 않으면 `aria-controls`로 가리키는 트리거가 열고 닫는다. */
  open?: boolean
  /** 트리거가 `aria-controls`로 가리키는 id. */
  id?: string
  /** 배경·ESC·닫기 버튼·끌어내리기로 스스로 닫힐 때 알린다. 열림을 바깥이 쥘 때 이 알림으로 닫는다. */
  onClose?: () => void
  /** 열림이 바뀔 때마다 알린다. */
  onToggle?: (detail: { open: boolean }) => void
  placement?: SheetPlacement
  width?: SheetWidth
  /** 패널 높이. 임의 값이라 CSS 길이로 받는다. */
  height?: string
  /** 표면의 접근성 이름이자 header 제목. 빈 문자열도 닫기 버튼은 두고, 주지 않으면 header를 뺀다. */
  heading?: string
  primaryAction?: SheetAction
  secondaryAction?: SheetAction
  fullWidth?: boolean
  children?: ReactNode
}

// 드래그로 내린 거리가 패널 높이의 이 비율을 넘으면 닫힘으로 판정한다.
const DRAG_CLOSE_THRESHOLD_RATIO = 0.25

// 화면 가장자리에서 밀려 들어오는 modal 표면. portal로 문서 끝에 놓여 조상의 stacking context에 갇히지 않는다.
export function Sheet({
  open: controlledOpen,
  id,
  onClose,
  onToggle,
  placement = 'bottom',
  width = 'small',
  height,
  heading,
  primaryAction,
  secondaryAction,
  fullWidth = false,
  children,
}: SheetProps) {
  const { open, close } = useOpenState({ open: controlledOpen, id, onClose, onToggle })
  const hostRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLElement>(null)
  const drag = useRef<{ startY: number } | null>(null)

  useModalSurface(hostRef, open)

  // 겹친 표면이 ESC 한 번에 모두 닫히지 않는 처리는 다루지 않는다.
  useEffect(() => {
    if (!open) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open])

  // 시트는 닫아도 잃는 것이 없는 내용을 담으므로 배경 클릭으로도 닫힌다.
  const handleBackdropClick = () => {
    if (open) close()
  }

  const handleDragStart = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = { startY: event.clientY }
    if (panelRef.current) panelRef.current.style.transition = 'none'
  }

  const handleDragMove = (event: PointerEvent<HTMLDivElement>) => {
    const panel = panelRef.current
    if (!drag.current || !panel) return

    const deltaY = Math.max(0, event.clientY - drag.current.startY)
    panel.style.transform = `translateY(${deltaY}px)`
  }

  const handleDragEnd = (event: PointerEvent<HTMLDivElement>) => {
    const panel = panelRef.current
    if (!drag.current || !panel) return

    const deltaY = Math.max(0, event.clientY - drag.current.startY)
    drag.current = null
    panel.style.transition = ''
    panel.style.transform = ''

    if (deltaY > panel.offsetHeight * DRAG_CLOSE_THRESHOLD_RATIO) close()
  }

  const renderDragHandle = () => {
    if (placement !== 'bottom') return null

    return (
      <div
        className={sheetDragHandleStyles}
        aria-hidden="true"
        onPointerDown={handleDragStart}
        onPointerMove={handleDragMove}
        onPointerUp={handleDragEnd}
        onPointerCancel={handleDragEnd}
      />
    )
  }

  const renderHeader = () => {
    if (heading === undefined) return null

    return (
      <div className={sheetHeaderStyles}>
        <h3 className={sheetHeadingStyles}>{heading}</h3>
        <IconButton
          icon={ICON_NAMES.CLOSE}
          variant="elevated"
          aria-label="닫기"
          tooltipPlacement="bottom-end"
          onClick={close}
        />
      </div>
    )
  }

  const renderFooter = () => {
    if (!primaryAction && !secondaryAction) return null

    return (
      <div className={sheetFooterStyles}>
        {renderAction(secondaryAction, 'secondary')}
        {renderAction(primaryAction, 'primary')}
      </div>
    )
  }

  const renderAction = (action: SheetAction | undefined, variant: 'primary' | 'secondary') => {
    if (!action) return null

    return (
      <Button
        className={sheetFooterButtonStyles}
        variant={variant}
        size="large"
        fullWidth
        disabled={action.disabled}
        onClick={() => action.onClick?.()}
      >
        {action.label}
      </Button>
    )
  }

  const hostStyle = height ? ({ '--overlay-panel-height': height } as CSSProperties) : undefined

  return createPortal(
    <div
      ref={hostRef}
      id={id}
      role="dialog"
      aria-modal="true"
      aria-label={heading || undefined}
      tabIndex={-1}
      className={cx(sheetStyles, sheetWidthStyles[width], fullWidth && sheetFullWidthStyles)}
      style={hostStyle}
      data-open={open}
    >
      <div className={sheetBackdropStyles} onClick={handleBackdropClick} />
      <aside
        ref={panelRef}
        className={cx(
          sheetPanelStyles,
          sheetPlacementStyles[placement],
          open && sheetPanelOpenStyles,
        )}
      >
        {renderDragHandle()}
        {renderHeader()}
        <div className={sheetBodyStyles}>
          <div className={sheetScrollStyles}>{children}</div>
        </div>
        {renderFooter()}
      </aside>
    </div>,
    document.getElementById('portal-root') ?? document.body,
  )
}
