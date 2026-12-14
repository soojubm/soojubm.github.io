import type { AriaRole, ReactNode } from 'react'

import { Button } from '../button'
import { MoreMenu, type MoreMenuAction } from '../more-menu'
import { UserItem } from '../user-item'
import {
  commentArticleStyles,
  commentItemStyles,
  commentRepliesStyles,
  commentReplyButtonStyles,
} from './comment.css'

const MENU_ACTIONS: MoreMenuAction[] = [
  { value: 'edit', label: '수정' },
  { value: 'delete', label: '삭제', destructive: true },
]

export interface CommentItemProps {
  author: string
  datetime?: string
  avatar?: { src?: string }
  replyLabel?: string
  editable?: boolean
  onReply?: () => void
  onEdit?: () => void
  onDelete?: () => void
  /** 목록(`CommentList`)이 `listitem`으로 채운다. */
  role?: AriaRole
  /** 답글. Lit의 `slot="replies"`이다. */
  replies?: ReactNode
  /** 댓글 본문. */
  children?: ReactNode
}

export function CommentItem({
  author,
  datetime = '',
  avatar,
  replyLabel = '',
  editable = false,
  onReply,
  onEdit,
  onDelete,
  role,
  replies,
  children,
}: CommentItemProps) {
  // 메뉴의 action은 여기서 받아, 댓글 단위의 edit·delete로 다시 알린다.
  const handleMenuAction = ({ value }: { value: string }) => {
    if (value === 'edit') onEdit?.()
    if (value === 'delete') onDelete?.()
  }

  return (
    <div className={commentItemStyles} role={role}>
      <article className={commentArticleStyles}>
        <UserItem
          size="medium"
          label={author}
          description={datetime}
          avatar={avatar}
          trailing={
            editable ? (
              <MoreMenu aria-label="댓글 메뉴" actions={MENU_ACTIONS} onAction={handleMenuAction} />
            ) : undefined
          }
        />

        {children}

        {replyLabel && (
          <Button
            variant="tertiary"
            className={commentReplyButtonStyles}
            onClick={() => onReply?.()}
          >
            {replyLabel}
          </Button>
        )}

        {replies && <div className={commentRepliesStyles}>{replies}</div>}
      </article>
    </div>
  )
}
