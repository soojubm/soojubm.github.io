import type { AriaAttributes, KeyboardEvent, ReactNode } from 'react'

import { ICON_NAMES } from '../../../../src/components/common/icon/icon-names'
import { cx } from '../../styles/cx'
import { IconButton } from '../icon-button'
import { Image } from '../image'
import { KeywordTagGroup, Tag } from '../tag'
import { Text } from '../text'
import {
  portfolioItemActionStyles,
  portfolioItemArticleStyles,
  portfolioItemBadgeStyles,
  portfolioItemContentStyles,
  portfolioItemKeywordsStyles,
  portfolioItemListStyles,
  portfolioItemStyles,
} from './portfolio-item.css'

export interface PortfolioItemProps
  extends Pick<AriaAttributes, 'aria-expanded' | 'aria-haspopup' | 'aria-controls'> {
  layout?: 'grid' | 'list'
  label?: string
  description?: string
  src?: string
  alt?: string
  badge?: string
  datetime?: string
  keywords?: string[]
  children?: ReactNode
}

export function PortfolioItem({
  layout = 'grid',
  label = '',
  description = '',
  src = '',
  alt = '',
  badge = '',
  datetime = '',
  keywords = [],
  children,
  ...aria
}: PortfolioItemProps) {
  const controls = aria['aria-controls']

  // 클릭은 바깥까지 올라가 aria-controls가 가리키는 표면이 받는다. 키보드는 네이티브 button처럼 클릭으로 바꿔 보낸다.
  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (!controls) return
    if (event.key !== 'Enter' && event.key !== ' ') return
    event.preventDefault()
    event.currentTarget.click()
  }

  return (
    <div className={portfolioItemStyles}>
      <article
        {...aria}
        role={controls ? 'button' : 'article'}
        tabIndex={controls ? 0 : -1}
        className={cx(portfolioItemArticleStyles, layout === 'list' && portfolioItemListStyles)}
        onKeyDown={handleKeyDown}
      >
        {badge && (
          <span className={portfolioItemBadgeStyles}>
            <Tag tone="gold">{badge}</Tag>
          </span>
        )}
        <span className={portfolioItemActionStyles}>
          <IconButton
            icon={ICON_NAMES.MORE_ACTIONS}
            aria-label="더보기"
            aria-haspopup="menu"
            aria-expanded="false"
            variant="elevated"
            tooltipPlacement="bottom-end"
          />
        </span>
        {src && <Image src={src} alt={alt} />}
        <div className={portfolioItemContentStyles}>
          {label && (
            <Text as="h4" size="14" weight="bold">
              {label}
            </Text>
          )}
          {description && (
            <Text size="12" weight="medium" color="light">
              {description}
            </Text>
          )}
          {datetime && (
            <time hidden dateTime={datetime}>
              {datetime.replaceAll('-', '. ')}
            </time>
          )}
          <KeywordTagGroup keywords={keywords} className={portfolioItemKeywordsStyles} />
          {children}
        </div>
      </article>
    </div>
  )
}
