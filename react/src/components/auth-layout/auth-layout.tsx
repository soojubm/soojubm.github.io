import type { ReactNode } from 'react'

import { TextBlock } from '../text'
import { authLayoutHeaderStyles, authLayoutStyles } from './auth-layout.css'

export interface AuthLayoutProps {
  heading: string
  description?: string
  centered?: boolean
  children?: ReactNode
}

export function AuthLayout({ heading, description, centered = false, children }: AuthLayoutProps) {
  return (
    <div className={authLayoutStyles}>
      <div className={authLayoutHeaderStyles}>
        <TextBlock level="2" heading={heading} description={description} centered={centered} />
      </div>
      {children}
    </div>
  )
}
