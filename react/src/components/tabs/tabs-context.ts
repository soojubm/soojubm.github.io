import { createContext, useContext } from 'react'

export interface TabsContextValue {
  value: string
  select: (value: string) => void
  /** 탭리스트가 알려 주는 탭 이름. 패널의 접근성 이름이 된다. */
  labels: Record<string, string>
  setLabels: (labels: Record<string, string>) => void
}

export const TabsContext = createContext<TabsContextValue | null>(null)

export const useTabs = () => {
  const context = useContext(TabsContext)
  if (!context) throw new Error('TabList·TabPanel은 Tabs 안에서 써야 한다')

  return context
}
