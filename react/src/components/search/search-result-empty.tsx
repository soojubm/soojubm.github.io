import type { ReactNode } from 'react'

import { Result } from '../result'
import { searchBlockStyles } from './search.css'

export interface SearchResultEmptyProps {
  query?: string
  children?: ReactNode
}

export function SearchResultEmpty({ query = '', children }: SearchResultEmptyProps) {
  return (
    <div className={searchBlockStyles}>
      <Result heading={`'${query}'에 대한 검색 결과가 없습니다.`}>{children}</Result>
    </div>
  )
}
