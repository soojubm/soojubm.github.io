import { useEffect, useLayoutEffect, useRef } from 'react'

import { useDomRovingFocus } from '../../hooks/use-dom-roving-focus'
import { cx } from '../../styles/cx'
import {
  tabContentStyles,
  tabDotStyles,
  tabIndicatorStyles,
  tabIndicatorVariantStyles,
  tabListBaseStyles,
  tabListVariantStyles,
  tabStyles,
  tabTextVariantStyles,
} from './tabs.css'
import { useTabs } from './tabs-context'

export type TabListVariant = keyof typeof tabListVariantStyles

export interface TabItem {
  value: string
  label: string
}

export interface TabListProps {
  tabs: TabItem[]
  variant?: TabListVariant
}

export function TabList({ tabs, variant = 'line' }: TabListProps) {
  const { value: selected, select, setLabels } = useTabs()
  const listRef = useRef<HTMLDivElement>(null)
  const indicatorRef = useRef<HTMLDivElement>(null)
  // 선택값이 탭에 없으면 첫 탭을 선택한 것으로 본다.
  const value = tabs.some(tab => tab.value === selected) ? selected : tabs[0]?.value ?? ''

  // 방향키로 포커스가 옮겨지면 곧 선택이 따라오는 자동 활성화 탭이라, 포커스 이동이 선택이고 끝에서는 순환한다.
  const { onKeyDown } = useDomRovingFocus(listRef, {
    itemSelector: '[role="tab"]',
    orientation: 'horizontal',
    wrap: true,
    selectedAttribute: 'aria-selected',
    onFocusMove: item => item.click(),
  })

  useEffect(() => {
    setLabels(Object.fromEntries(tabs.map(tab => [tab.value, tab.label])))
  }, [tabs])

  // 선택된 탭 아래에 인디케이터를 놓는다. 컨테이너가 가로 스크롤되면 scrollLeft만큼 되돌린다.
  const syncIndicator = () => {
    const list = listRef.current
    const indicator = indicatorRef.current
    if (!list || !indicator) return

    const target = list.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]')
    // 선택된 탭이 없으면 폭을 접어 숨긴다.
    if (!target) {
      indicator.style.width = '0px'
      return
    }

    const listRect = list.getBoundingClientRect()
    const targetRect = target.getBoundingClientRect()
    const x = targetRect.left - listRect.left + list.scrollLeft
    indicator.style.transform = `translateX(${x}px)`
    indicator.style.width = `${targetRect.width}px`
  }

  useLayoutEffect(syncIndicator)

  useEffect(() => {
    const list = listRef.current
    if (!list) return

    // 인디케이터는 크기를 직접 쓰므로 관찰하지 않는다. 관찰하면 쓴 크기가 다시 측정을 부른다.
    const observer = new ResizeObserver(syncIndicator)
    observer.observe(list)
    list.querySelectorAll('[role="tab"]').forEach(tab => observer.observe(tab))
    return () => observer.disconnect()
  }, [tabs, variant])

  return (
    <div
      ref={listRef}
      role="tablist"
      className={cx(tabListBaseStyles, tabListVariantStyles[variant])}
      onKeyDown={onKeyDown}
    >
      <div
        ref={indicatorRef}
        className={cx(tabIndicatorStyles, tabIndicatorVariantStyles[variant])}
      >
        {variant === 'text' && <span aria-hidden="true" className={tabDotStyles} />}
      </div>
      {tabs.map(tab => (
        <div
          key={tab.value}
          role="tab"
          aria-selected={tab.value === value}
          className={cx(tabStyles, variant === 'text' && tabTextVariantStyles)}
          onClick={event => {
            event.currentTarget.focus()
            select(tab.value)
          }}
        >
          <div className={tabContentStyles}>{tab.label}</div>
        </div>
      ))}
    </div>
  )
}
