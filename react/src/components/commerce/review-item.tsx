import { ICON_NAMES } from '../../../../src/components/common/icon/icon-names'
import { Icon } from '../icon/icon'
import { ListItem } from '../list-item'
import { Surface } from '../surface'
import { Text } from '../text'
import { ratingStyles, reviewItemBodyStyles, reviewItemStyles } from './commerce.css'

export interface ReviewItemProps {
  rating?: number
  content?: string
  author?: string
  datetime?: string
}

export function ReviewItem({
  rating = 5,
  content = '',
  author = '',
  datetime = '',
}: ReviewItemProps) {
  return (
    <div className={reviewItemStyles}>
      <Surface variant="outlined">
        <div className={reviewItemBodyStyles}>
          <div className={ratingStyles} role="img" aria-label={`${rating}점`}>
            {Array.from({ length: rating }, (_, index) => (
              <Icon key={index} name={ICON_NAMES.FAVORITE_SELECTED} />
            ))}
          </div>
          <Text as="p">{content}</Text>
          {(author || datetime) && <ListItem size="medium" label={author} description={datetime} />}
        </div>
      </Surface>
    </div>
  )
}
