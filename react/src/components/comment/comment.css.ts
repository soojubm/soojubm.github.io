import { style } from '@vanilla-extract/css'

export const commentItemStyles = style({
  vars: { '--comment-item-gap': 'var(--space-2)' },
  display: 'block',
  position: 'relative',
})

export const commentArticleStyles = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--comment-item-gap)',
  position: 'relative',
})

export const commentReplyButtonStyles = style({ alignSelf: 'flex-start' })

export const commentRepliesStyles = style({
  margin: 'var(--space-4) 0 0',
  paddingLeft: 'var(--space-4)',
  boxShadow: 'inset 2px 0 0 var(--border-base-color)',
  position: 'relative',
})

export const commentListStyles = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--space-6)',
})

export const commentInputStyles = style({ display: 'block' })
