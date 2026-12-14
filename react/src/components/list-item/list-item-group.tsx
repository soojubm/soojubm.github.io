import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react'

import { listItemGroupGapStyles, listItemGroupStyles } from './list-item.css'

/** 행 사이 간격은 space 단계 중 이 셋만 쓴다. */
export type ListItemGroupGap = '0' | '2' | '3'

export interface ListItemGroupProps {
  gap?: ListItemGroupGap
  children?: ReactNode
}

// list는 자식이 listitem일 때만 목록으로 읽힌다. 행은 표현 전용이라 자기 role을 갖지 않으므로 그룹이 채운다.
export function ListItemGroup({ gap = '3', children }: ListItemGroupProps) {
  return (
    <div role="list" className={`${listItemGroupStyles} ${listItemGroupGapStyles[gap]}`}>
      {Children.map(children, child =>
        isValidElement(child) && !(child.props as { role?: string }).role
          ? cloneElement(child as ReactElement<{ role?: string }>, { role: 'listitem' })
          : child,
      )}
    </div>
  )
}
