import { ICON_NAMES } from '../../../../src/components/common/icon/icon-names'
import { Icon } from '../icon'
import { Text } from '../text'
import { pagerLinkStyles, pagerStyles } from './pager.css'

export interface PagerLink {
  href: string
  heading: string
  description: string
}

export interface PagerProps {
  previous?: PagerLink
  next?: PagerLink
  'aria-label'?: string
}

export function Pager({ previous, next, 'aria-label': ariaLabel }: PagerProps) {
  const renderLink = (rel: 'prev' | 'next', link?: PagerLink) => {
    if (!link) return null

    return (
      <a rel={rel} href={link.href} className={pagerLinkStyles}>
        <Icon name={rel === 'prev' ? ICON_NAMES.PREVIOUS : ICON_NAMES.NEXT} />
        <div>
          <Text as="h3" size="18" weight="bold">
            {link.heading}
          </Text>
          <div>
            <Text size="14">{link.description}</Text>
          </div>
        </div>
      </a>
    )
  }

  return (
    <div role="navigation" aria-label={ariaLabel} className={pagerStyles}>
      {renderLink('prev', previous)}
      {renderLink('next', next)}
    </div>
  )
}
