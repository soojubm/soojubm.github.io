import type { ReactNode } from 'react'

import { cx } from '../../styles/cx'
import { Text, TextList, type ListMarkerVariant, type TextSize } from '../text'
import {
  contentSectionDescriptionStyles,
  contentSectionHeaderBaseStyles,
  contentSectionHeaderStyles,
  contentSectionIntroStyles,
  contentSectionListSmallStyles,
  contentSectionListStyles,
  contentSectionSmallHeadingStyles,
  contentSectionStyles,
  contentSectionTitleStyles,
  type ContentSectionHeadingLevel,
} from './content-section.css'

const HEADING_SIZES: Record<ContentSectionHeadingLevel, TextSize> = {
  1: '32',
  2: '24',
  3: '18',
  4: '14',
}

export interface ContentSectionProps {
  heading?: string
  /** 문서 구조 안의 제목 단계. 제목 태그(h1–h4)와 글자 크기가 함께 정해진다. */
  headingLevel?: ContentSectionHeadingLevel
  description?: string
  texts?: ReactNode[]
  variant?: ListMarkerVariant
  /** 제목 줄 오른쪽에 놓는 동작. */
  action?: ReactNode
  children?: ReactNode
}

export function ContentSection({
  heading = '',
  headingLevel = 2,
  description = '',
  texts,
  variant = 'check',
  action,
  children,
}: ContentSectionProps) {
  const level = headingLevel

  return (
    <section className={cx(contentSectionStyles, level === 4 && contentSectionSmallHeadingStyles)}>
      <div className={contentSectionTitleStyles}>
        <div className={contentSectionIntroStyles}>
          <header className={cx(contentSectionHeaderBaseStyles, contentSectionHeaderStyles[level])}>
            <Text as={`h${level}`} size={HEADING_SIZES[level]} weight="bold">
              {heading}
            </Text>
            {description && (
              <div className={contentSectionDescriptionStyles}>
                <Text size={level === 1 ? '18' : '14'}>{description}</Text>
              </div>
            )}
          </header>
          {texts && <TextList variant={variant} texts={texts} />}
        </div>
        {action}
      </div>
      {children}
    </section>
  )
}

export interface ContentSectionListProps {
  size?: 'small'
  children?: ReactNode
}

export function ContentSectionList({ size, children }: ContentSectionListProps) {
  return (
    <div
      className={cx(contentSectionListStyles, size === 'small' && contentSectionListSmallStyles)}
    >
      {children}
    </div>
  )
}
