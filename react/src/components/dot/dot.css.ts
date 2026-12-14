import { style, styleVariants } from '@vanilla-extract/css'

import { tagToneStyles } from '../tag/tag.css'

// 점이 갖는 크기 단계.
export const dotSizes = {
  '16': 'var(--size-16)',
  '12': '12px',
  '8': '8px',
  '6': '6px',
} as const

export type DotSize = keyof typeof dotSizes

// tag의 tone은 배경색을 그대로 채우고, default·gray는 tag에 없는 점 전용 tone으로 회색을 채운다.
export const dotToneColors = {
  ...Object.fromEntries(
    Object.entries(tagToneStyles).map(([tone, { background }]) => [tone, background]),
  ),
  default: 'var(--foreground-subtle-color)',
  gray: 'var(--background-strong-color)',
} as Record<keyof typeof tagToneStyles | 'gray', string>

export type DotTone = keyof typeof dotToneColors

// 색은 --dot-background-color 하나로 모인다.
export const dotStyles = style({
  vars: {
    '--dot-width': dotSizes['8'],
    '--dot-height': dotSizes['8'],
    '--dot-background-color': 'var(--foreground-subtle-color)',
  },
  display: 'inline-block',
  flexShrink: 0,
  width: 'var(--dot-width)',
  height: 'var(--dot-height)',
  borderRadius: '50%',
  backgroundColor: 'var(--dot-background-color)',
})

export const dotToneVariantStyles = styleVariants(dotToneColors, color => ({
  vars: { '--dot-background-color': color },
}))

export const dotSizeVariantStyles = styleVariants(dotSizes, value => ({
  vars: { '--dot-width': value, '--dot-height': value },
}))
