import { createElement } from 'react'

import { cx } from '../../styles/cx'
import { Text, type TextSize } from './index'
import {
  textBlockCenteredStyles,
  textBlockDescriptionStyles,
  textBlockHeaderStyles,
  textBlockLargeDescriptionStyles,
  textBlockLevelStyles,
  textBlockStyles,
} from './text-block.css'

export type TextBlockLevel = '1' | '2' | '3' | '4'

const headingText: Record<TextBlockLevel, { tag: 'h1' | 'h2' | 'h3' | 'h4'; size: TextSize }> = {
  '1': { tag: 'h1', size: '32' },
  '2': { tag: 'h2', size: '24' },
  '3': { tag: 'h3', size: '18' },
  '4': { tag: 'h4', size: '14' },
}

export interface TextBlockProps {
  heading: string
  description?: string
  level?: TextBlockLevel
  centered?: boolean
}

export function TextBlock({ heading, description, level = '1', centered = false }: TextBlockProps) {
  const { tag, size } = headingText[level]
  const isLarge = level === '1'

  return (
    <div
      className={cx(
        textBlockStyles,
        textBlockLevelStyles[level],
        centered && textBlockCenteredStyles,
      )}
    >
      <header className={textBlockHeaderStyles}>
        <Text as={tag} size={size} weight="bold" centered={centered}>
          {renderHeadingLines(heading)}
        </Text>
        {description && (
          <div className={isLarge ? textBlockLargeDescriptionStyles : textBlockDescriptionStyles}>
            <Text as={isLarge ? 'p' : 'span'} size={isLarge ? '18' : '14'} centered={centered}>
              {description}
            </Text>
          </div>
        )}
      </header>
    </div>
  )
}

// 제목 안의 줄바꿈 문자(\n)는 행갈이로 그린다.
function renderHeadingLines(heading: string) {
  return heading
    .split('\n')
    .flatMap((line, index) =>
      index === 0 ? [line] : [createElement('br', { key: `br-${index}` }), line],
    )
}
