import type { ReactNode } from 'react'

import { highlightStyles } from './text.css'

export function Highlight({ children }: { children?: ReactNode }) {
  return <mark className={highlightStyles}>{children}</mark>
}
