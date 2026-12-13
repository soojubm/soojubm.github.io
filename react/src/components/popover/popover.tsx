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
  /** 정하면 열림을 바깥이 쥔다. 정하지 않으면 `aria-controls`로 가리키는 트리거가 열고 닫는다. */
  open?: boolean
  /** 트리거가 `aria-controls`로 가리키는 id. 열림을 스스로 가질 때 트리거를 찾는 데 쓴다. */
  id?: string
  /** 외부 클릭·ESC·포커스 이탈로 스스로 닫힐 때 알린다. 열림을 바깥이 쥘 때 이 알림으로 닫는다. */
  onClose?: () => void
  /** 열림이 바뀔 때마다 알린다. */
  onToggle?: (detail: { open: boolean }) => void
  /** 위치를 재는 기준 요소. 바깥 클릭이 이 요소를 누르면 트리거가 토글을 맡도록 닫지 않는다. 생략하면 첫 트리거다. */
  anchor?: HTMLElement | null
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
  open: controlledOpen,
  id,
  onClose,
  onToggle,
  anchor: anchorProp,
  placement = 'bottom-start',
  style,
  children,
}: PopoverProps) {
  const [innerOpen, setInnerOpen] = useState(false)
  const [triggerAnchor, setTriggerAnchor] = useState<HTMLElement | null>(null)
  const open = controlledOpen ?? innerOpen
  const anchor = anchorProp ?? triggerAnchor
  const toggleRef = useRef<boolean | undefined>(undefined)
  const close = () => {
    if (controlledOpen === undefined) setInnerOpen(false)
    onClose?.()
  }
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

  // 트리거: aria-controls로 이 popover를 가리키는 요소를 눌러 토글하고, 열림을 aria-expanded로 알린다.
  useEffect(() => {
    if (!id || controlledOpen !== undefined) return

    const triggers = Array.from(document.querySelectorAll<HTMLElement>(`[aria-controls="${id}"]`))
    const toggle = () => setInnerOpen(current => !current)
    triggers.forEach(trigger => {
      trigger.addEventListener('click', toggle)
      trigger.setAttribute('aria-expanded', String(open))
    })
    setTriggerAnchor(triggers[0] ?? null)
    return () => triggers.forEach(trigger => trigger.removeEventListener('click', toggle))
  }, [id, controlledOpen, open])

  // 렌더가 끝날 때마다 직전 열림 값과 비교해 알리므로, 어느 경로로 바뀌어도 한 번씩 나간다. 첫 렌더는 기록만 한다.
  useEffect(() => {
    const was = toggleRef.current
    toggleRef.current = open
    if (was === undefined || was === open) return

    onToggle?.({ open })
  }, [open])

  // 외부 클릭: 표면과 기준 요소를 뺀 곳을 누르면 닫는다.
  useEffect(() => {
    if (!open) return

    const handlePointerDown = (event: PointerEvent) => {
      const path = event.composedPath()
      if (hostRef.current && path.includes(hostRef.current)) return
      if (anchor && path.includes(anchor)) return

      close()
    }
    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, anchor])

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

      close()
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
      id={id}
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
