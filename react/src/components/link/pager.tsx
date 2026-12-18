import { ICON_NAMES } from '../../../../src/components/common/icon/icon-names'
import { Icon } from '../icon'
import { TextBlock } from '../text/text-block'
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
        <TextBlock level="3" heading={link.heading} description={link.description} />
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
