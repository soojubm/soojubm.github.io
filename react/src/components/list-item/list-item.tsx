import type { ReactNode } from 'react'

import { cx } from '../../styles/cx'
import { Avatar, type AvatarShape, type AvatarVariant } from '../avatar'
import {
  listItemContentStyles,
  listItemContentWithDescriptionStyles,
  listItemDescriptionStyles,
  listItemEmojiStyles,
  listItemLabelStyles,
  listItemLargeEmojiStyles,
  listItemSizeStyles,
  listItemSlotStyles,
  listItemStyles,
} from './list-item.css'

export type ListItemSize = keyof typeof listItemSizeStyles

export interface ListItemAvatar {
  src?: string
  variant?: AvatarVariant
  shape?: AvatarShape
}

export interface ListItemProps {
  size?: ListItemSize
  label?: string
  /** 둘째 줄 설명. 강조 같은 마크업이 필요하면 노드로 준다(Lit의 `slot="description"`). */
  description?: ReactNode
  icon?: string
  emoji?: string
  avatar?: ListItemAvatar
  /** 행 끝에 놓는 콘텐츠. Lit의 `slot="trailing"`이다. */
  trailing?: ReactNode
  className?: string
}

const AVATAR_SIZE = { small: '32', medium: '40', large: '80' } as const

export const hasLeading = ({
  icon,
  avatar,
  emoji,
}: Pick<ListItemProps, 'icon' | 'avatar' | 'emoji'>) => !!(icon || avatar?.src || emoji)

export function ListItem({
  size = 'small',
  label = '',
  description = '',
  icon,
  emoji = '',
  avatar,
  trailing,
  className,
}: ListItemProps) {
  // small은 한 줄이라 설명 자리를 갖지 않는다.
  const showDescription = size !== 'small' && !!description

  return (
    <div className={cx(listItemStyles, listItemSizeStyles[size], className)}>
      {hasLeading({ icon, avatar, emoji }) && (
        <span className={listItemSlotStyles}>
          <Avatar
            size={AVATAR_SIZE[size]}
            variant={avatar?.variant ?? 'primary'}
            shape={avatar?.shape ?? 'square'}
            icon={icon}
            src={avatar?.src || undefined}
          >
            {emoji && (
              <span
                aria-hidden="true"
                className={cx(listItemEmojiStyles, size !== 'small' && listItemLargeEmojiStyles)}
              >
                {emoji}
              </span>
            )}
          </Avatar>
        </span>
      )}
      <div
        className={cx(
          listItemContentStyles,
          showDescription && listItemContentWithDescriptionStyles,
        )}
      >
        {label && <span className={listItemLabelStyles[size]}>{label}</span>}
        {showDescription && (
          <span className={listItemDescriptionStyles[size === 'large' ? 'large' : 'medium']}>
            {description}
          </span>
        )}
      </div>
      {trailing && <span className={listItemSlotStyles}>{trailing}</span>}
    </div>
  )
}
