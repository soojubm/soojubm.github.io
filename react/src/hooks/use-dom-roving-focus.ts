import { useEffect, type KeyboardEvent, type RefObject } from 'react'

import {
  resolveTabStop,
  targetIndexForKey,
  type Orientation,
} from '../../../src/controllers/roving-focus'

interface DomRovingFocusOptions {
  /** 포커스를 순회할 항목을 고르는 선택자. 항목이 자식 컴포넌트마다 달라 DOM에서 찾는다. */
  itemSelector: string
  orientation?: Orientation
  wrap?: boolean
  /** 기준 항목을 나타내는 attribute. 기본은 라디오의 `aria-checked`다. */
  selectedAttribute?: string
  /** 키보드로 포커스를 옮긴 뒤 부른다. 이동이 곧 선택인 radiogroup이 쓴다. */
  onFocusMove?: (item: HTMLElement) => void
}

const isFocusable = (item: HTMLElement) =>
  !item.hasAttribute('disabled') && item.getAttribute('aria-disabled') !== 'true'

/**
 * 컨테이너 안의 항목 중 하나만 Tab 순서에 두고 방향키·Home·End로 항목 사이를 옮겨 다니게 하는 훅.
 * 항목마다 컴포넌트가 달라 상태 대신 DOM의 `tabindex`를 직접 맞추며, 기준 항목은 `selectedAttribute`(기본 `aria-checked`)가 `true`인 것이다.
 */
export function useDomRovingFocus(
  containerRef: RefObject<HTMLElement | null>,
  {
    itemSelector,
    orientation = 'vertical',
    wrap = false,
    selectedAttribute = 'aria-checked',
    onFocusMove,
  }: DomRovingFocusOptions,
) {
  const getItems = () =>
    Array.from(containerRef.current?.querySelectorAll<HTMLElement>(itemSelector) ?? [])

  const resolve = (items: HTMLElement[]) =>
    resolveTabStop(
      items.map(isFocusable),
      items.indexOf(document.activeElement as HTMLElement),
      items.findIndex(item => item.getAttribute(selectedAttribute) === 'true'),
    )

  // 렌더 뒤 항목이 갱신되면 tab stop 하나만 tabindex=0으로 유지한다.
  const refresh = () => {
    const items = getItems()
    const tabStop = resolve(items)
    items.forEach((item, index) => {
      item.tabIndex = index === tabStop ? 0 : -1
    })
  }

  useEffect(() => {
    refresh()
    const container = containerRef.current
    if (!container) return

    container.addEventListener('focusin', refresh)
    container.addEventListener('focusout', refresh)
    container.addEventListener('click', refresh)
    return () => {
      container.removeEventListener('focusin', refresh)
      container.removeEventListener('focusout', refresh)
      container.removeEventListener('click', refresh)
    }
  })

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.defaultPrevented) return

    const items = getItems()
    if (items.length === 0) return

    const target = targetIndexForKey(event.key, {
      orientation,
      wrap,
      focusable: items.map(isFocusable),
      tabStop: resolve(items),
    })
    if (target === undefined) return

    event.preventDefault()
    items[target]?.focus()
    refresh()
    onFocusMove?.(items[target])
  }

  return { onKeyDown: handleKeyDown }
}
