import { style, styleVariants } from '@vanilla-extract/css'

const noticeToneStyles = {
  info: {},
  warning: { vars: { '--notice-text-color': 'var(--foreground-warning-color)' } },
  error: { vars: { '--notice-text-color': 'var(--foreground-danger-color)' } },
}

// 컴포넌트 토큰은 Lit과 같은 이름(--notice-*)을 그대로 쓴다.
export const noticeStyles = style({
  vars: {
    '--notice-padding': 'var(--space-3)',
    '--notice-border-radius': 'var(--border-radius)',
    '--notice-border': 'var(--border)',
    '--notice-text-color': 'var(--foreground-base-color)',
    '--notice-background-color': 'var(--background-base-color)',
    '--notice-border-color': 'var(--border-base-color)',
  },
  display: 'flex',
  alignItems: 'flex-start',
  gap: 'var(--space-2)',
  width: '100%',
  padding: 'var(--notice-padding)',
  boxSizing: 'border-box',
  border: 'var(--notice-border)',
  borderColor: 'var(--notice-border-color)',
  borderRadius: 'var(--notice-border-radius)',
  background: 'var(--notice-background-color)',
  color: 'var(--notice-text-color)',
})

export const noticeToneVariantStyles = styleVariants(noticeToneStyles, tone => [tone])

// 첫 줄 line-box 안에서 아이콘을 텍스트 광학 중심에 맞춘다.
export const noticeIconStyles = style({ display: 'flex', marginTop: 'var(--space-1)' })

export const noticeContentStyles = style({ flex: 1, minWidth: 0 })

export const noticeActionsStyles = style({
  display: 'flex',
  alignItems: 'center',
  flex: 'none',
  gap: 'var(--space-2)',
})

export const noticeButtonGroupStyles = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: 'var(--space-2)',
})

export const noticeButtonStyles = style({ flex: 1 })

export type NoticeVariant = keyof typeof noticeToneStyles
