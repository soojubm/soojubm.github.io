import type { AriaRole } from 'react'

import { ListItem } from '../list-item'
import { Highlight, Text } from '../text'
import { searchInteractiveStyles, searchResultDescriptionStyles } from './search.css'

export interface SearchResultSegment {
  text: string
  match?: boolean
}

export interface SearchResultItemProps {
  href?: string
  label?: string
  description?: string
  segments?: SearchResultSegment[]
  /** 목록(`SearchGroup`)이 `listitem`으로 채운다. */
  role?: AriaRole
}

export function SearchResultItem({
  href = '',
  label = '',
  description = '',
  segments,
  role,
}: SearchResultItemProps) {
  return (
    <div role={role}>
      <a href={href} className={searchInteractiveStyles}>
        <ListItem
          size="medium"
          label={label}
          description={
            description && (
              <Text as="p" size="14" maxLines="1" className={searchResultDescriptionStyles}>
                {segments
                  ? segments.map(({ text, match }, index) =>
                      match ? <Highlight key={index}>{text}</Highlight> : text,
                    )
                  : description}
              </Text>
            )
          }
        />
      </a>
    </div>
  )
}
