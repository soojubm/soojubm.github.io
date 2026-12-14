import { useState, type ReactNode } from 'react'

import { Button } from '../button'
import { Icon } from '../icon'
import { IconButton } from '../icon-button'
import { Text } from '../text'
import {
  noticeActionsStyles,
  noticeButtonGroupStyles,
  noticeButtonStyles,
  noticeContentStyles,
  noticeIconStyles,
  noticeStyles,
  noticeToneVariantStyles,
  type NoticeVariant,
} from './notice.css'

export type NoticeRole = 'alert' | 'note' | 'status'

export interface NoticeAction {
  label: string
  disabled?: boolean
  onClick?: () => void
}

export interface NoticeProps {
  role?: NoticeRole
  variant?: NoticeVariant
  description?: string
  primaryAction?: NoticeAction
  secondaryAction?: NoticeAction
  /** 정하면 닫기 버튼을 보이고, 눌러 사라진 뒤에 알린다. */
  onDismiss?: () => void
  children?: ReactNode
}

const STATUS_ICONS: Record<NoticeVariant, string> = {
  info: 'info-circle',
  warning: 'exclamation-circle',
  error: 'times-circle',
}

export function Notice({
  role = 'note',
  variant = 'info',
  description = '',
  primaryAction,
  secondaryAction,
  onDismiss,
  children,
}: NoticeProps) {
  const [dismissed, setDismissed] = useState(false)
  if (dismissed) return null

  const handleDismissClick = () => {
    setDismissed(true)
    onDismiss?.()
  }

  return (
    <div role={role} className={`${noticeStyles} ${noticeToneVariantStyles[variant]}`}>
      <span className={noticeIconStyles}>
        <Icon name={STATUS_ICONS[variant]} />
      </span>
      <div className={noticeContentStyles}>
        {description && <Text size="14">{description}</Text>}
        {children}
      </div>
      {(primaryAction || secondaryAction || onDismiss) && (
        <div className={noticeActionsStyles}>
          {(primaryAction || secondaryAction) && (
            <div className={noticeButtonGroupStyles}>
              {renderAction(secondaryAction, 'secondary')}
              {renderAction(primaryAction, 'primary')}
            </div>
          )}
          {onDismiss && (
            <IconButton
              icon="times"
              aria-label="닫기"
              size="small"
              tooltipPlacement="bottom-end"
              onClick={handleDismissClick}
            />
          )}
        </div>
      )}
    </div>
  )
}

function renderAction(action: NoticeAction | undefined, variant: 'primary' | 'secondary') {
  if (!action) return null

  // 늘어나는 폭은 바깥 칸이 맡고 버튼은 그 칸을 채운다. 버튼에 직접 flex를 주면 칸 폭이 가장 긴 글자에 맞춰 같아진다.
  return (
    <span className={noticeButtonStyles}>
      <Button
        variant={variant}
        fullWidth
        disabled={action.disabled}
        onClick={() => action.onClick?.()}
      >
        {action.label}
      </Button>
    </span>
  )
}
