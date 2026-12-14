import { style, styleVariants } from '@vanilla-extract/css'

const imageRatioStyles = {
  '1:1': { aspectRatio: '1 / 1' },
  '4:3': { aspectRatio: '4 / 3' },
  '16:9': {},
  full: { aspectRatio: 'auto' },
} as const

export type ImageRatio = keyof typeof imageRatioStyles

// 컴포넌트 토큰은 Lit과 같은 이름(--image-*)을 그대로 쓴다.
export const imageStyles = style({
  vars: {
    '--image-border': 'var(--border-transparent)',
    '--image-border-radius': 'var(--border-radius)',
    '--image-empty-background-color': 'var(--background-subtle-color)',
  },
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--space-2)',
  width: '100%',
  margin: 0,
})

export const imageWrapperStyles = style({
  width: '100%',
  position: 'relative',
  aspectRatio: '16 / 9',
  border: 'var(--image-border)',
  borderRadius: 'var(--image-border-radius)',
  boxSizing: 'border-box',
  backgroundColor: 'var(--image-empty-background-color)',
  overflow: 'hidden',
})

export const imageRatioVariantStyles = styleVariants(imageRatioStyles, ratio => [ratio])

export const imageElementStyles = style({
  height: '100%',
  objectFit: 'cover',
})

export const imageFullElementStyles = style({ height: 'auto' })

export const imageLinkStyles = style({
  display: 'block',
  width: '100%',
  // 포커스 링이 이미지의 둥근 모서리를 따라가게 한다.
  borderRadius: 'var(--image-border-radius)',
  transition: 'all var(--transition-duration) var(--transition-easing)',
  selectors: {
    '&:hover': { vars: { '--image-border': 'var(--border)' } },
    '&:focus-visible': {
      outline: 'var(--interaction-focus-outline)',
      outlineOffset: 2,
    },
  },
})
