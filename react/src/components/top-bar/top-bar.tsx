import type { ReactNode } from 'react'

import { IconButton } from '../icon-button'
import { Text } from '../text'
import { topBarHeaderStyles, topBarStyles, topBarTrailingStyles } from './top-bar.css'

export type TopBarNav = 'back' | 'close'

export interface TopBarProps {
  heading?: string
  nav?: TopBarNav
  /** 제목 줄 오른쪽에 놓는 동작. */
  action?: ReactNode
  /** 뒤로·닫기 버튼을 눌렀을 때 알린다. */
  onNavClick?: () => void
}

export function TopBar({ heading = '', nav = 'back', action, onNavClick }: TopBarProps) {
  return (
    <div className={topBarStyles}>
      <header className={topBarHeaderStyles}>
        {nav === 'back' && (
          <IconButton
            variant="elevated"
            icon="arrow-left"
            aria-label="뒤로"
            onClick={() => onNavClick?.()}
          />
        )}
        {/* 레벨이 타입 스케일을 정해 올리면 글자도 커지므로 3으로 고정한다. 최상위 제목은 page-header가 맡는다. */}
        <Text as="h3" size="18" weight="bold">
          {heading}
        </Text>
        <div className={topBarTrailingStyles}>
          {action}
          {nav === 'close' && (
            <IconButton
              variant="elevated"
              icon="times"
              aria-label="닫기"
              onClick={() => onNavClick?.()}
            />
          )}
        </div>
      </header>
    </div>
  )
}
