import { Children, cloneElement, isValidElement, type ReactNode } from 'react'

import { postListStyles } from './post.css'

export function PostList({ children }: { children?: ReactNode }) {
  return (
    <div role="list" className={postListStyles}>
      {Children.map(children, child =>
        isValidElement<{ role?: string }>(child)
          ? cloneElement(child, { role: 'listitem' })
          : child,
      )}
    </div>
  )
}
