import { ICON_NAMES } from '../../../../src/components/common/icon/icon-names'
import { cx } from '../../styles/cx'
import { Icon } from '../icon/icon'
import { Text } from '../text'
import {
  reviewScoreStyles,
  reviewSummaryLayoutStyles,
  reviewSummaryStyles,
  starsStyles,
} from './commerce.css'

export type ReviewSummaryLayout = keyof typeof reviewSummaryLayoutStyles

export interface ReviewSummaryProps {
  rating?: number
  reviewCount?: number
  /** stacked는 리뷰 수를 점수 아래 줄에 둔다. */
  layout?: ReviewSummaryLayout
}

export function ReviewSummary({
  rating = 0,
  reviewCount = 0,
  layout = 'inline',
}: ReviewSummaryProps) {
  const clamped = Math.min(5, Math.max(0, rating))
  const filledStars = Math.round(clamped)

  return (
    <div className={cx(reviewSummaryStyles, reviewSummaryLayoutStyles[layout])}>
      <div className={reviewScoreStyles}>
        <div className={starsStyles} role="img" aria-label={`5점 만점에 ${clamped}점`}>
          {Array.from({ length: 5 }, (_, index) => (
            <Icon
              key={index}
              name={index < filledStars ? ICON_NAMES.FAVORITE_SELECTED : ICON_NAMES.FAVORITE}
            />
          ))}
        </div>
        <Text weight="bold">{clamped.toFixed(1)}</Text>
      </div>
      <Text>리뷰 {reviewCount.toLocaleString('ko-KR')}개</Text>
    </div>
  )
}
