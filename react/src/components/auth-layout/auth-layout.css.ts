import { style } from '@vanilla-extract/css'

export const authLayoutStyles = style({ display: 'block' })

// 본문에 separator가 놓이므로 host에 gap을 두지 않고 제목 묶음만 띄운다.
export const authLayoutHeaderStyles = style({ marginBottom: 'var(--space-6)' })
