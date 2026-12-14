import type { ReactNode } from 'react'

import { Avatar } from '../avatar'
import { Button } from '../button'
import { Text } from '../text'
import {
  resultActionStyles,
  resultActionsStyles,
  resultContentStyles,
  resultDescriptionStyles,
  resultMessageStyles,
  resultStyles,
} from './result.css'

export type ResultRole = 'alert' | 'status'

export interface ResultAction {
  label: string
  disabled?: boolean
  onClick?: () => void
}

export interface ResultProps {
  /** 결과를 알리는 아이콘 이름. */
  avatarIcon?: string
  heading?: string
  description?: string
  role?: ResultRole
  primaryAction?: ResultAction
  secondaryAction?: ResultAction
  children?: ReactNode
}

export function Result({
  avatarIcon,
  heading = '',
  description = '',
  role = 'status',
  primaryAction,
  secondaryAction,
  children,
}: ResultProps) {
  return (
    <div role={role} className={resultStyles}>
      {avatarIcon && <Avatar size="80" variant="secondary" icon={avatarIcon} />}
      <div className={resultMessageStyles}>
        <Text as="h3" size="18" weight="bold" centered>
          {heading}
        </Text>
        {description && (
          <div className={resultDescriptionStyles}>
            <Text size="14" centered>
              {description}
            </Text>
          </div>
        )}
      </div>
      {children && <div className={resultContentStyles}>{children}</div>}
      {(primaryAction || secondaryAction) && (
        <div className={resultActionsStyles}>
          {renderAction(secondaryAction, 'secondary')}
          {renderAction(primaryAction, 'primary')}
        </div>
      )}
    </div>
  )
}

function renderAction(action: ResultAction | undefined, variant: 'primary' | 'secondary') {
  if (!action) return null

  return (
    <span className={resultActionStyles}>
      <Button
        variant={variant}
        size="large"
        fullWidth
        disabled={action.disabled}
        onClick={() => action.onClick?.()}
      >
        {action.label}
      </Button>
    </span>
  )
}
