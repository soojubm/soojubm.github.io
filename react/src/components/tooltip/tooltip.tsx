import {
  cloneElement,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactElement,
} from 'react'
import { createPortal } from 'react-dom'

import {
  anchorVariables,
  tooltipBubbleStyles,
  tooltipPlacementStyles,
  tooltipTriggerStyles,
} from './tooltip.css'

export type TooltipPlacement = keyof typeof tooltipPlacementStyles

interface TriggerProps {
  'aria-label'?: string
  'aria-description'?: string
}

export interface TooltipProps {
  content: string
  placement?: TooltipPlacement
  /** 포커스를 받는 트리거 하나. Lit처럼 DOM을 뒤져 찾지 않고 자식이 곧 설명을 받을 대상이다. */
  children: ReactElement<TriggerProps>
}

type Anchor = Pick<DOMRect, 'left' | 'right' | 'bottom'>

export function Tooltip({ content, placement = 'bottom-start', children }: TooltipProps) {
  const triggerRef = useRef<HTMLSpanElement>(null)
  const [open, setOpen] = useState(false)
  // 말풍선은 처음 열릴 때 만들고, 한 번도 보이지 않은 트리거는 문서에 아무것도 더하지 않는다.
  const [created, setCreated] = useState(false)
  // 만들어진 다음 프레임에 열어야 처음에도 fade-in이 재생된다.
  const [visible, setVisible] = useState(false)
  const [anchor, setAnchor] = useState<Anchor>()

  const measure = () => {
    const rect = triggerRef.current?.getBoundingClientRect()
    if (rect) setAnchor({ left: rect.left, right: rect.right, bottom: rect.bottom })
  }

  const show = () => {
    setCreated(true)
    setOpen(true)
  }
  const hide = () => setOpen(false)

  useLayoutEffect(() => {
    if (open) measure()
  }, [open, content, placement])

  useEffect(() => {
    if (!open) {
      setVisible(false)
      return
    }

    const frame = requestAnimationFrame(() => setVisible(true))
    window.addEventListener('scroll', measure, { capture: true, passive: true })
    window.addEventListener('resize', measure)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', measure, { capture: true })
      window.removeEventListener('resize', measure)
    }
  }, [open])

  // 이름과 같은 내용을 설명으로 다시 읽히지 않게 한다.
  const description = children.props['aria-label'] === content ? undefined : content
  const bubbleStyle = anchor && {
    [anchorVariables.left]: `${anchor.left}px`,
    [anchorVariables.right]: `${anchor.right}px`,
    [anchorVariables.bottom]: `${anchor.bottom}px`,
  }

  return (
    <span
      ref={triggerRef}
      className={tooltipTriggerStyles}
      onMouseOver={show}
      onMouseOut={hide}
      onFocus={show}
      onBlur={hide}
    >
      {cloneElement(children, { 'aria-description': description })}
      {created &&
        createPortal(
          <div
            role="tooltip"
            className={`${tooltipBubbleStyles} ${tooltipPlacementStyles[placement]}`}
            data-open={visible}
            style={bubbleStyle as CSSProperties}
          >
            {content}
          </div>,
          document.getElementById('portal-root') ?? document.body,
        )}
    </span>
  )
}
