import { Surface } from '../surface'
import { Text } from '../text'
import { mediaCardDirectorStyles, mediaCardHeaderStyles, mediaCardStyles } from './media-card.css'

export interface MediaCardProps {
  heading: string
  subtitle?: string
  director?: string
  country?: string
  year?: string
}

export function MediaCard({
  heading,
  subtitle = '',
  director = '',
  country = '',
  year = '',
}: MediaCardProps) {
  return (
    <div className={mediaCardStyles}>
      <Surface>
        <header className={mediaCardHeaderStyles}>
          <time dateTime={year || undefined}>
            <Text size="14">{year}</Text>
          </time>
          <Text size="14">{country}</Text>
        </header>
        <Text weight="bold">{heading}</Text>
        <Text as="p" size="12">
          {subtitle}
        </Text>
        <div className={mediaCardDirectorStyles}>
          <Text as="p" size="14">
            {director}
          </Text>
        </div>
      </Surface>
    </div>
  )
}
