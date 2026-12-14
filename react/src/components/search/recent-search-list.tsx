import { useState } from 'react'

import { ICON_NAMES } from '../../../../src/components/common/icon/icon-names'
import { IconButton } from '../icon-button'
import { ListItem } from '../list-item'
import { SearchGroup } from './search-group'
import { searchBlockStyles, searchInteractiveStyles, searchRowStyles } from './search.css'

export interface RecentSearchListProps {
  heading?: string
  keywords?: string[]
  onRecentSearchSelect?: (detail: { value: string }) => void
  onRecentSearchRemove?: (detail: { value: string }) => void
}

export function RecentSearchList({
  heading,
  keywords = [],
  onRecentSearchSelect,
  onRecentSearchRemove,
}: RecentSearchListProps) {
  const [removed, setRemoved] = useState<string[]>([])
  const visible = keywords.filter(keyword => !removed.includes(keyword))

  const handleRemoveClick = (keyword: string) => {
    setRemoved(current => [...current, keyword])
    onRecentSearchRemove?.({ value: keyword })
  }

  return (
    <div className={searchBlockStyles}>
      <SearchGroup heading={heading}>
        {visible.map(keyword => (
          <div key={keyword} className={searchRowStyles}>
            <button
              type="button"
              className={searchInteractiveStyles}
              onClick={() => onRecentSearchSelect?.({ value: keyword })}
            >
              <ListItem label={keyword} />
            </button>
            <IconButton
              size="small"
              icon={ICON_NAMES.DISMISS}
              aria-label={`'${keyword}' 검색 기록 삭제`}
              onClick={() => handleRemoveClick(keyword)}
            />
          </div>
        ))}
      </SearchGroup>
    </div>
  )
}
