import { Image } from '../image'
import { KeywordTagGroup } from '../tag'
import { Text, type TextAs, type TextSize } from '../text'
import { UserAvatar } from '../user-avatar'
import {
  streamCardChannelStyles,
  streamCardDetailStyles,
  streamCardKeywordsStyles,
  streamCardStyles,
} from './stream-card.css'

export type StreamCardHeadingLevel = 1 | 2 | 3 | 4 | 5

export interface StreamCardProps {
  thumbnail?: string
  channel?: string
  heading?: string
  headingLevel?: StreamCardHeadingLevel
  avatar?: { src?: string }
  keywords?: string[]
}

// level(1–5)별 의미 단계(h1–h5)와 페어링하는 타입 스케일 크기
const HEADING_TEXT: Record<StreamCardHeadingLevel, { as: TextAs; size: TextSize }> = {
  1: { as: 'h1', size: '32' },
  2: { as: 'h2', size: '24' },
  3: { as: 'h3', size: '18' },
  4: { as: 'h4', size: '14' },
  5: { as: 'h5', size: '12' },
}

export function StreamCard({
  thumbnail = '',
  channel = '',
  heading = '',
  headingLevel = 4,
  avatar,
  keywords = [],
}: StreamCardProps) {
  const { as, size } = HEADING_TEXT[headingLevel] ?? HEADING_TEXT[4]

  return (
    <div className={streamCardStyles}>
      <Image src={thumbnail} />
      <div className={streamCardChannelStyles}>
        <UserAvatar name={channel} src={avatar?.src} />
        <div className={streamCardDetailStyles}>
          <Text color="light">{channel}</Text>
          <Text as={as} size={size} weight="bold">
            {heading}
          </Text>
          <KeywordTagGroup keywords={keywords} className={streamCardKeywordsStyles} />
        </div>
      </div>
    </div>
  )
}
