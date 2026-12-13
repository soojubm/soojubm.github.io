import { useRef, useState, type KeyboardEvent } from 'react'

import {
  resolveTabStop,
  targetIndexForKey,
  type Orientation,
} from '../../../src/controllers/roving-focus'

interface RovingFocusOptions {
  /** 항목마다 포커스할 수 있는지. 비활성 항목도 포함해 인덱스를 정렬한다. */
  focusable: boolean[]
  /** Tab으로 진입했을 때 기준 항목. 보통 선택된 항목이다. */
  activeIndex: number
  orientation?: Orientation
}

/**
 * 항목 중 하나만 Tab 순서에 두고 방향키·Home·End로 항목 사이를 옮겨 다니게 하는 훅.
 * 포커스가 목록 안에 있으면 그 항목이, 밖에 있으면 기준 항목이 tab stop이다.
 */
export function useRovingFocus({
  focusable,
  activeIndex,
  orientation = 'vertical',
}: RovingFocusOptions) {
  const itemRefs = useRef<(HTMLElement | null)[]>([])
  const [focusedIndex, setFocusedIndex] = useState(-1)
  const tabStop = resolveTabStop(focusable, focusedIndex, activeIndex)

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.defaultPrevented) return

    const target = targetIndexForKey(event.key, { orientation, wrap: false, focusable, tabStop })
    if (target === undefined) return

    event.preventDefault()
    itemRefs.current[target]?.focus()
  }

  // 목록 밖으로 포커스가 나가면 기억을 지워, 다시 들어올 때 기준 항목이 tab stop이 되게 한다.
  const handleBlur = (event: React.FocusEvent) => {
    if (event.currentTarget.contains(event.relatedTarget)) return

    setFocusedIndex(-1)
  }

  const getItemProps = (index: number) => ({
    ref: (element: HTMLElement | null) => {
      itemRefs.current[index] = element
    },
    tabIndex: index === tabStop ? 0 : -1,
    onFocus: () => setFocusedIndex(index),
  })

  return { getItemProps, listProps: { onKeyDown: handleKeyDown, onBlur: handleBlur } }
}
