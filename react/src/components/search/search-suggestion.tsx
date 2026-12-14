import { useRef, type ReactNode } from 'react'

import { Button } from '../button'
import { searchSuggestionGroupStyles, searchSuggestionStyles } from './search.css'

export interface SearchSuggestionProps {
  value?: string
  icon?: string
  onSearchSuggestionSelect?: (detail: { value: string }) => void
  children?: ReactNode
}

// value를 주지 않으면 적힌 글자를 알린다.
export function SearchSuggestion({
  value = '',
  onSearchSuggestionSelect,
  children,
}: SearchSuggestionProps) {
  const ref = useRef<HTMLSpanElement>(null)

  return (
    <span ref={ref} className={searchSuggestionStyles}>
      <Button
        variant="secondary"
        onClick={() =>
          onSearchSuggestionSelect?.({ value: value || ref.current?.textContent?.trim() || '' })
        }
      >
        {children}
      </Button>
    </span>
  )
}

export interface SearchSuggestionGroupProps {
  'aria-label'?: string
  children?: ReactNode
}

// 좁은 화면 밖에서 Lit이 붙이는 스크롤 이동 버튼은 옮기지 않았다.
export function SearchSuggestionGroup({
  'aria-label': ariaLabel,
  children,
}: SearchSuggestionGroupProps) {
  return (
    <div role="group" aria-label={ariaLabel} className={searchSuggestionGroupStyles}>
      {children}
    </div>
  )
}
