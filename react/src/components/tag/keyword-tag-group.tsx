import { tagGroupStyles } from './tag.css'
import { Tag } from './tag'

export interface KeywordTagGroupProps {
  keywords?: string[]
  className?: string
}

export function KeywordTagGroup({ keywords = [], className }: KeywordTagGroupProps) {
  if (!keywords.length) return null

  return (
    <div role="list" className={[tagGroupStyles, className].filter(Boolean).join(' ')}>
      {keywords.map(keyword => (
        <div key={keyword} role="listitem">
          <Tag>{keyword}</Tag>
        </div>
      ))}
    </div>
  )
}
