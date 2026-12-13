import { useEffect, useRef, useState } from 'react'

interface OpenStateOptions {
  /** 정하면 열림을 바깥이 쥔다. 정하지 않으면 `aria-controls`로 가리키는 트리거가 열고 닫는다. */
  open?: boolean
  /** 트리거가 `aria-controls`로 가리키는 id. */
  id?: string
  onClose?: () => void
  onToggle?: (detail: { open: boolean }) => void
}

/**
 * 열림을 스스로 갖거나 바깥에서 받고, `aria-controls`로 가리키는 트리거의 클릭을 토글로 잇는다.
 * 트리거의 `aria-expanded`를 맞추고, 열림이 바뀔 때마다 한 번씩 `onToggle`로 알린다.
 */
export function useOpenState({ open: controlledOpen, id, onClose, onToggle }: OpenStateOptions) {
  const [innerOpen, setInnerOpen] = useState(false)
  const [trigger, setTrigger] = useState<HTMLElement | null>(null)
  const open = controlledOpen ?? innerOpen
  const toggleRef = useRef<boolean | undefined>(undefined)
  const latest = useRef({ controlledOpen, onClose, onToggle })
  latest.current = { controlledOpen, onClose, onToggle }

  const close = () => {
    if (latest.current.controlledOpen === undefined) setInnerOpen(false)
    latest.current.onClose?.()
  }

  useEffect(() => {
    if (!id || controlledOpen !== undefined) return

    const triggers = Array.from(document.querySelectorAll<HTMLElement>(`[aria-controls="${id}"]`))
    const toggle = () => setInnerOpen(current => !current)
    triggers.forEach(element => {
      element.addEventListener('click', toggle)
      element.setAttribute('aria-expanded', String(open))
    })
    setTrigger(triggers[0] ?? null)
    return () => triggers.forEach(element => element.removeEventListener('click', toggle))
  }, [id, controlledOpen, open])

  // 렌더가 끝날 때마다 직전 열림 값과 비교해 알리므로, 어느 경로로 바뀌어도 한 번씩 나간다. 첫 렌더는 기록만 한다.
  useEffect(() => {
    const was = toggleRef.current
    toggleRef.current = open
    if (was === undefined || was === open) return

    latest.current.onToggle?.({ open })
  }, [open])

  return { open, close, trigger }
}
