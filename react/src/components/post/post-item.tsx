import { Image } from '../image'
import { MetaItemGroup } from '../meta-item'
import { Text } from '../text'
import { postDetailStyles, postLinkStyles } from './post.css'

const postDateFormat = new Intl.DateTimeFormat('ko-KR', { dateStyle: 'long' })

const headingText = { 2: '24', 3: '18', 4: '14' } as const

export interface PostItemProps {
  href?: string
  thumbnail?: string
  heading: string
  category?: string
  datetime?: string
  headingLevel?: keyof typeof headingText
  role?: string
}

export function PostItem({
  href = '',
  thumbnail = '',
  heading,
  category = '',
  datetime = '',
  headingLevel = 3,
  role,
}: PostItemProps) {
  // 날짜만 있는 값은 UTC가 아니라 로컬 자정으로 읽는다.
  const formattedDatetime = datetime ? postDateFormat.format(new Date(`${datetime}T00:00`)) : ''

  const body = (
    <>
      <Image src={thumbnail} ratio="1:1" />
      <div className={postDetailStyles}>
        <Text as={`h${headingLevel}`} size={headingText[headingLevel]} weight="bold">
          {heading}
        </Text>
        <MetaItemGroup layout="inline">
          <Text>{category}</Text>
          <time dateTime={datetime}>
            <Text color="light">{formattedDatetime}</Text>
          </time>
        </MetaItemGroup>
      </div>
    </>
  )

  return (
    <div role={role}>
      {href ? (
        <a className={postLinkStyles} href={href}>
          {body}
        </a>
      ) : (
        <div className={postLinkStyles}>{body}</div>
      )}
    </div>
  )
}
