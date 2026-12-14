import type { ReactNode } from 'react'

import { cx } from '../../styles/cx'
import {
  listMarkerCheckIconStyles,
  listMarkerCheckStyles,
  listMarkerStyles,
  textListItemStyles,
  textListStyles,
} from './text-list.css'

export type ListMarkerVariant = 'number' | 'check'

export interface TextListProps {
  texts: ReactNode[]
  variant?: ListMarkerVariant
}

export function TextList({ texts, variant = 'check' }: TextListProps) {
  const List = variant === 'number' ? 'ol' : 'ul'

  return (
    <List className={textListStyles}>
      {texts.map((text, index) => (
        <li key={index} className={textListItemStyles}>
          <span className={cx(listMarkerStyles, variant === 'check' && listMarkerCheckStyles)}>
            {variant === 'check' ? (
              <svg
                viewBox="0 0 10 10"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className={listMarkerCheckIconStyles}
              >
                <path
                  d="M1.5 5L4 7.5L8.5 2.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              index + 1
            )}
          </span>
          <span>{text}</span>
        </li>
      ))}
    </List>
  )
}
