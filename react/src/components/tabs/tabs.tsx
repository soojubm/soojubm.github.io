import { useState, type ReactNode } from 'react'

import { TabsContext } from './tabs-context'

export interface TabsProps {
  /** 정하면 선택을 바깥이 쥔다. */
  value?: string
  defaultValue?: string
  /** 사용자가 탭을 골라 선택이 바뀔 때 알린다. */
  onChange?: (detail: { value: string }) => void
  children: ReactNode
}

// 탭리스트와 패널이 선택값을 나눠 갖도록 묶는다. Lit은 같은 부모의 형제 관계로 이어 준다.
export function Tabs({ value: controlledValue, defaultValue = '', onChange, children }: TabsProps) {
  const [innerValue, setInnerValue] = useState(defaultValue)
  const [labels, setLabels] = useState<Record<string, string>>({})
  const value = controlledValue ?? innerValue

  const select = (next: string) => {
    if (next === value) return

    if (controlledValue === undefined) setInnerValue(next)
    onChange?.({ value: next })
  }

  return (
    <TabsContext.Provider value={{ value, select, labels, setLabels }}>
      {children}
    </TabsContext.Provider>
  )
}
