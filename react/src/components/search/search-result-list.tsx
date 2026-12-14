import { SearchGroup } from './search-group'
import { SearchResultItem, type SearchResultSegment } from './search-result-item'
import { searchBlockStyles } from './search.css'

export interface SearchResult {
  href: string
  label: string
  description?: string | SearchResultSegment[]
}

export interface SearchResultListProps {
  heading?: string
  results?: SearchResult[]
}

export function SearchResultList({ heading, results = [] }: SearchResultListProps) {
  return (
    <div className={searchBlockStyles}>
      <SearchGroup heading={heading} gap="2">
        {results.map(({ href, label, description = '' }) => {
          const segments = typeof description === 'string' ? undefined : description
          const text =
            typeof description === 'string'
              ? description
              : description.map(segment => segment.text).join('')

          return (
            <SearchResultItem
              key={href}
              href={href}
              label={label}
              description={text}
              segments={segments}
            />
          )
        })}
      </SearchGroup>
    </div>
  )
}
