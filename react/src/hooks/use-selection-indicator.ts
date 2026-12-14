import { useEffect, useLayoutEffect, type RefObject } from 'react'

/**
 * 선택된 항목 아래에 인디케이터를 놓는다.
 * 렌더가 끝날 때와 컨테이너·항목의 크기가 바뀔 때 위치를 다시 잰다.
 */
export function useSelectionIndicator(
  containerRef: RefObject<HTMLElement | null>,
  indicatorRef: RefObject<HTMLElement | null>,
  targetSelector: string,
  deps: unknown[] = [],
) {
  // 컨테이너가 가로 스크롤되면 인디케이터도 스크롤 콘텐츠 기준으로 놓이므로 scrollLeft만큼 되돌린다.
  const sync = () => {
    const container = containerRef.current
    const indicator = indicatorRef.current
    if (!container || !indicator) return

    const target = container.querySelector<HTMLElement>(targetSelector)
    // 선택된 항목이 없으면 폭을 접어 숨긴다.
    if (!target) {
      indicator.style.width = '0px'
      return
    }

    const containerRect = container.getBoundingClientRect()
    const targetRect = target.getBoundingClientRect()
    const x = targetRect.left - containerRect.left + container.scrollLeft
    indicator.style.transform = `translateX(${x}px)`
    indicator.style.width = `${targetRect.width}px`
  }

  useLayoutEffect(sync)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // 인디케이터는 크기를 직접 쓰므로 관찰하지 않는다. 관찰하면 쓴 크기가 다시 측정을 부른다.
    const observer = new ResizeObserver(sync)
    observer.observe(container)
    Array.from(container.children)
      .filter(child => child !== indicatorRef.current)
      .forEach(child => observer.observe(child))
    return () => observer.disconnect()
  }, deps)
}
