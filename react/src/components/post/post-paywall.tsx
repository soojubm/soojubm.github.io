import type { ReactNode } from 'react'

import { postPaywallStyles } from './post.css'

export function PostPaywall({ children }: { children?: ReactNode }) {
  return <div className={postPaywallStyles}>{children}</div>
}
