import { useRef, useState, type MouseEvent } from 'react'

import { useSelectionIndicator } from '../../hooks/use-selection-indicator'
import { Avatar } from '../avatar'
import { CurrentIndicator } from '../dot'
import { Text } from '../text'
import {
  bottomBarAvatarStyles,
  bottomBarCaptionStyles,
  bottomBarCurrentIndicatorStyles,
  bottomBarIndicatorStyles,
  bottomBarItemStyles,
  bottomBarNavStyles,
  bottomBarStyles,
} from './bottom-bar.css'

export interface BottomBarItem {
  label: string
  href?: string
  icon?: string
  active?: boolean
}

export interface BottomBarProps {
  items: BottomBarItem[]
  'aria-label'?: string
  /** 사용자가 항목을 눌러 현재 항목이 바뀔 때 알린다. */
  onChange?: (detail: { value: number }) => void
}

export function BottomBar({
  items,
  'aria-label': ariaLabel = '하단 내비게이션',
  onChange,
}: BottomBarProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const navRef = useRef<HTMLElement>(null)
  const indicatorRef = useRef<HTMLSpanElement>(null)

  const activeIndex = selectedIndex ?? findActiveIndex(items)
  useSelectionIndicator(navRef, indicatorRef, 'a[aria-current="page"]', [items])

  const handleItemClick = (event: MouseEvent, index: number, item: BottomBarItem) => {
    if (!item.href || item.href === '#') event.preventDefault()
    setSelectedIndex(index)
    onChange?.({ value: index })
  }

  return (
    <div className={bottomBarStyles}>
      <nav ref={navRef} className={bottomBarNavStyles} aria-label={ariaLabel}>
        <span ref={indicatorRef} className={bottomBarIndicatorStyles} aria-hidden="true" />
        {items.map((item, index) => (
          <a
            key={item.label}
            href={item.href ?? '#'}
            aria-current={activeIndex === index ? 'page' : undefined}
            className={bottomBarItemStyles}
            onClick={event => handleItemClick(event, index, item)}
          >
            <Avatar
              variant="tertiary"
              size="32"
              icon={item.icon ?? 'info-circle'}
              className={bottomBarAvatarStyles}
            />
            <span className={bottomBarCaptionStyles}>
              <Text size="12" color="light">
                {item.label}
              </Text>
            </span>
            {activeIndex === index && (
              <CurrentIndicator className={bottomBarCurrentIndicatorStyles} />
            )}
          </a>
        ))}
      </nav>
    </div>
  )
}

function findActiveIndex(items: BottomBarItem[]) {
  const index = items.findIndex(item => item.active)
  if (index < 0) return null

  return index
}
