import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'

import { fitPlacement } from '../../../../src/components/overlay/popover/popover-placement'
import { cx } from '../../styles/cx'
import {
  anchorVariables,
  popoverPanelStyles,
  popoverPlacementStyles,
  popoverScrollStyles,
  popoverStyles,
} from './popover.css'

export type PopoverPlacement = keyof typeof popoverPlacementStyles

export interface PopoverProps {
  open: boolean
  /** 외부 클릭·ESC·포커스 이탈로 스스로 닫힐 때 알린다. 여는 것은 트리거의 몫이다. */
  onClose: () => void
  /** 위치를 재는 기준 요소. 바깥 클릭이 이 요소를 누르면 트리거가 토글을 맡도록 닫지 않는다. */
  anchor: HTMLElement | null
  /** 선호하는 열 방향. 그쪽 공간이 모자라 화면 밖으로 넘치면 반대쪽으로 뒤집어 연다. */
  placement?: PopoverPlacement
  /** 패널 크기 토큰(`--overlay-panel-*`)을 바깥에서 정할 때 쓴다. */
  style?: CSSProperties
  children: ReactNode
}

type Rect = Pick<DOMRect, 'top' | 'bottom' | 'left' | 'right' | 'width' | 'height'>

const LIST_SELECTOR = '[role="listbox"], [role="menu"]'

// 트리거에 앵커되는 non-modal 표면. portal로 문서 끝에 놓여 조상의 transform·stacking context에 갇히지 않는다.
export function Popover({
  open,
  onClose,
  anchor,
  placement = 'bottom-start',
  style,
  children,
}: PopoverProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const returnFocusRef = useRef<HTMLElement | null>(null)
  const wasOpenRef = useRef(false)
  const [rect, setRect] = useState<Rect>()
  const [fitted, setFitted] = useState<PopoverPlacement>(placement)

  const measure = () => {
    const panel = panelRef.current
    if (!anchor || !panel) return

    const next = anchor.getBoundingClientRect()
    setRect({
      top: next.top,
      bottom: next.bottom,
      left: next.left,
      right: next.right,
      width: next.width,
      height: next.height,
    })
    const { clientWidth, clientHeight } = document.documentElement
    setFitted(
      fitPlacement(
        placement,
        next,
        { width: panel.offsetWidth, height: panel.offsetHeight },
        { width: clientWidth, height: clientHeight },
      ),
    )
  }

  useLayoutEffect(() => {
    if (open) measure()
  }, [open, anchor, placement])

  useEffect(() => {
    if (!open) return

    window.addEventListener('scroll', measure, { capture: true, passive: true })
    window.addEventListener('resize', measure)

    return () => {
      window.removeEventListener('scroll', measure, { capture: true })
      window.removeEventListener('resize', measure)
    }
  }, [open, anchor, placement])

  // 외부 클릭: 표면과 기준 요소를 뺀 곳을 누르면 닫는다.
  useEffect(() => {
    if (!open) return

    const handlePointerDown = (event: PointerEvent) => {
      const path = event.composedPath()
      if (hostRef.current && path.includes(hostRef.current)) return
      if (anchor && path.includes(anchor)) return

      onClose()
    }
    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, anchor, onClose])

  // 열리면 포커스를 표면 안으로 옮기고 돌아갈 요소를 기억한다. 포커스가 표면 안에 있던 채로 닫히면 트리거로 돌린다.
  useEffect(() => {
    const wasOpen = wasOpenRef.current
    wasOpenRef.current = open
    if (open === wasOpen) return

    if (open) {
      returnFocusRef.current = document.activeElement as HTMLElement | null
      focusContent()
      return
    }

    if (hostRef.current?.contains(document.activeElement)) returnFocus()
  }, [open])

  const focusContent = () => {
    const host = hostRef.current
    if (!host) return

    const list = host.querySelector<HTMLElement>(LIST_SELECTOR)
    const target =
      list?.querySelector<HTMLElement>('[tabindex="0"]') ??
      list ??
      host.querySelector<HTMLElement>('[autofocus]') ??
      host
    target.focus({ preventScroll: true })
  }

  const returnFocus = () => {
    ;(returnFocusRef.current ?? anchor)?.focus()
  }

  // portal로 문서 끝에 놓여 Tab으로 밖에 나가면 엉뚱한 곳에 닿으므로, 포커스가 표면을 벗어나면 닫고 트리거로 돌려보낸다.
  // 포커스는 Tab 처리가 끝난 뒤에 옮겨 가므로 한 틱 뒤에 판단한다.
  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'Tab') return

    setTimeout(() => {
      if (hostRef.current?.matches(':focus-within')) return

      onClose()
      returnFocus()
    }, 0)
  }

  const hostStyle = {
    ...style,
    ...(rect && {
      [anchorVariables.left]: `${rect.left}px`,
      [anchorVariables.top]: `${rect.top}px`,
      [anchorVariables.width]: `${rect.width}px`,
      [anchorVariables.height]: `${rect.height}px`,
    }),
  } as CSSProperties

  return createPortal(
    <div
      ref={hostRef}
      tabIndex={-1}
      className={popoverStyles}
      style={hostStyle}
      onKeyDown={handleKeyDown}
    >
      <div
        ref={panelRef}
        className={cx(popoverPanelStyles, popoverPlacementStyles[fitted])}
        data-open={open}
      >
        <div className={popoverScrollStyles}>{children}</div>
      </div>
    </div>,
    document.getElementById('portal-root') ?? document.body,
  )
}
