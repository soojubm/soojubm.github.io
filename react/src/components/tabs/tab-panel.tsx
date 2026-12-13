import { useEffect, useRef, type ReactNode } from 'react'

import { useTabs } from './tabs-context'

export interface TabPanelProps {
  value: string
  children: ReactNode
}

const FOCUSABLE_SELECTOR =
  'a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"]), audio[controls], video[controls]'

export function TabPanel({ value, children }: TabPanelProps) {
  const { value: selected, labels } = useTabs()
  const panelRef = useRef<HTMLDivElement>(null)
  const active = value === selected
  const label = labels[value]

  // 내부에 포커스 가능한 요소가 없을 때만 패널 자체를 탭 스톱으로 만든다 (ARIA APG tabpanel).
  useEffect(() => {
    const panel = panelRef.current
    if (!panel) return

    panel.tabIndex = panel.querySelector(FOCUSABLE_SELECTOR) ? -1 : 0
  })

  return (
    <div ref={panelRef} role="tabpanel" aria-label={label} hidden={!active}>
      {children}
    </div>
  )
}
