import { useId, type ReactNode } from 'react'

import { ListItemGroup, type ListItemGroupGap } from '../list-item'
import { Text } from '../text'
import { searchGroupStyles } from './search.css'

export interface SearchGroupProps {
  heading?: string
  gap?: Extract<ListItemGroupGap, '0' | '2'>
  children?: ReactNode
}

export function SearchGroup({ heading, gap = '0', children }: SearchGroupProps) {
  const headingId = useId()

  return (
    <div className={searchGroupStyles}>
      {heading && (
        <Text as="h5" size="12" weight="bold" color="light" id={headingId}>
          {heading}
        </Text>
      )}
      <ListItemGroup gap={gap} aria-labelledby={heading ? headingId : undefined}>
        {children}
      </ListItemGroup>
    </div>
  )
}
