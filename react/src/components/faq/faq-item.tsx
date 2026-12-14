import { useEffect, useId, useRef, useState, type AriaRole, type ReactNode } from 'react'

import { cx } from '../../styles/cx'
import { ExpandIndicator } from '../expand-indicator'
import {
  faqAnswerContentOpenStyles,
  faqAnswerContentStyles,
  faqAnswerOpenStyles,
  faqAnswerStyles,
  faqItemStyles,
  faqQuestionStyles,
} from './faq.css'

export interface FaqItemProps {
  question: string
  headingLevel?: number
  /** 처음에 펼쳐 둘지. 이후 열고 닫는 일은 항목이 맡는다. */
  defaultOpen?: boolean
  onToggle?: (detail: { open: boolean }) => void
  /** 목록(`FaqList`)이 `listitem`으로 채운다. */
  role?: AriaRole
  children?: ReactNode
}

export function FaqItem({
  question,
  headingLevel = 2,
  defaultOpen = false,
  onToggle,
  role,
  children,
}: FaqItemProps) {
  const answerId = useId()
  const [open, setOpen] = useState(defaultOpen)
  const wasOpen = useRef<boolean | undefined>(undefined)
  const latestToggle = useRef(onToggle)
  latestToggle.current = onToggle

  // 첫 렌더는 기록만 하고, 이후 열림이 바뀔 때마다 한 번씩 알린다.
  useEffect(() => {
    const was = wasOpen.current
    wasOpen.current = open
    if (was === undefined || was === open) return

    latestToggle.current?.({ open })
  }, [open])

  return (
    <div className={faqItemStyles} role={role}>
      <div role="heading" aria-level={headingLevel}>
        <button
          type="button"
          className={faqQuestionStyles}
          aria-controls={answerId}
          aria-expanded={open}
          onClick={() => setOpen(current => !current)}
        >
          {question}
          <ExpandIndicator expanded={open} />
        </button>
      </div>

      <div id={answerId} className={cx(faqAnswerStyles, open && faqAnswerOpenStyles)} inert={!open}>
        <div className={cx(faqAnswerContentStyles, open && faqAnswerContentOpenStyles)}>
          {children}
        </div>
      </div>
    </div>
  )
}
