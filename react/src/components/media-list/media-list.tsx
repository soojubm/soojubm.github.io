import { useEffect, useState } from 'react'

import { MediaCard } from '../media-card'
import { Text } from '../text'
import type { FilterOption } from '../toggle-button'
import { MediaFilter } from './media-filter'
import { mediaListCardsStyles, mediaListFiltersStyles, mediaListStyles } from './media-list.css'
import { ShowMoreButton } from './show-more-button'

const PAGE_SIZE = 60

/** films·books가 공유하는 목록 항목. */
export interface MediaItem {
  releasedate: number
  titlekorean: string
  titleenglish: string
  director: string
  country: string
  etc: string
}

export interface MediaListFilter {
  label: string
  options: FilterOption[]
  /** 항목이 고른 값에 해당하는지 판정한다. 값을 고르지 않았을 때는 부르지 않는다. */
  matches: (item: MediaItem, value: string) => boolean
}

export interface MediaListProps {
  items?: MediaItem[]
  filters?: MediaListFilter[]
  /** 개수 뒤에 붙는 단위(편·권 등) */
  unit?: string
}

export function MediaList({ items = [], filters = [], unit = '' }: MediaListProps) {
  const [selections, setSelections] = useState<string[]>([])
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  // 항목이나 필터 구성이 바뀌면 이전 선택과 펼침을 비운다.
  useEffect(() => {
    setSelections([])
    setVisibleCount(PAGE_SIZE)
  }, [items, filters])

  if (!items.length) return null

  const filtered = items.filter(item =>
    filters.every((filter, index) => {
      const selected = selections[index]
      return !selected || filter.matches(item, selected)
    }),
  )

  const handleFilterChange = (index: number, values: string[]) => {
    const next = [...selections]
    next[index] = values[0] ?? ''
    setSelections(next)
    setVisibleCount(PAGE_SIZE)
  }

  return (
    <div className={mediaListStyles}>
      {filters.length > 0 && (
        <div key={filters.length} className={mediaListFiltersStyles}>
          {filters.map((filter, index) => (
            <MediaFilter
              key={filter.label}
              label={filter.label}
              options={filter.options}
              onChange={({ values }) => handleFilterChange(index, values)}
            />
          ))}
        </div>
      )}
      <Text as="p" size="12" color="light" role="status">
        {filtered.length} {unit}
      </Text>
      <div className={mediaListCardsStyles}>
        {filtered.slice(0, visibleCount).map((item, index) => (
          <MediaCard
            key={`${item.titlekorean}-${index}`}
            heading={item.titlekorean}
            subtitle={item.titleenglish}
            director={item.director}
            country={item.country ?? ''}
            year={String(item.releasedate ?? '')}
          />
        ))}
      </div>
      {visibleCount < filtered.length && (
        <ShowMoreButton onClick={() => setVisibleCount(count => count + PAGE_SIZE)} />
      )}
    </div>
  )
}
