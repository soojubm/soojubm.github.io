import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react'

import { commentListStyles } from './comment.css'
import type { CommentItemProps } from './comment-item'

export interface CommentListProps {
  children?: ReactNode
}

export function CommentList({ children }: CommentListProps) {
  return (
    <div role="list" className={commentListStyles}>
      {Children.map(children, child =>
        isValidElement(child)
          ? cloneElement(child as ReactElement<CommentItemProps>, { role: 'listitem' })
          : child,
      )}
    </div>
  )
}
