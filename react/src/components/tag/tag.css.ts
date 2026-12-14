import { style, styleVariants } from '@vanilla-extract/css'

interface ToneStyle {
  background: string
  textColor?: string
  border?: string
}

const categoryTone = (token: number): ToneStyle => ({
  background: `var(--category-${token}-background-color)`,
  textColor: 'var(--gray800)',
  border: 'var(--border-transparent)',
})

// 의미 없이 색만 정하는 시각 톤. 점(Dot)도 같은 배경색을 쓴다.
export const tagToneStyles = {
  default: { background: 'var(--background-base-color)' },
  gold: {
    background: 'color-mix(in srgb, var(--accent-color) 65%, var(--background-base-color))',
    textColor: 'var(--gray800)',
    border: 'var(--border-transparent)',
  },
  green: categoryTone(2),
  yellow: categoryTone(6),
  red: categoryTone(7),
  blue: categoryTone(1),
  purple: categoryTone(8),
  pink: categoryTone(3),
  orange: categoryTone(4),
  cyan: categoryTone(5),
} satisfies Record<string, ToneStyle>

export type TagTone = keyof typeof tagToneStyles

// 컴포넌트 토큰은 Lit과 같은 이름(--tag-*)을 그대로 쓴다.
export const tagStyles = style({
  vars: {
    '--tag-height': 'var(--size-24)',
    '--tag-padding-inline': 'var(--space-2)',
    '--tag-gap': 'var(--space-1)',
    '--tag-border': 'var(--border)',
    '--tag-border-radius': 'var(--border-radius)',
    '--tag-background-color': 'var(--background-base-color)',
    '--tag-text-color': 'var(--foreground-base-color)',
    '--tag-font-size': 'var(--font-size-12)',
  },
  display: 'inline-flex',
  alignItems: 'center',
  // baseline 정렬이면 첫 자식(글자 없는 아이콘 등)에 따라 줄 위치가 달라지므로 자기 중앙으로 맞춘다.
  verticalAlign: 'middle',
  width: 'fit-content',
  minHeight: 'var(--tag-height)',
  gap: 'var(--tag-gap)',
  paddingInline: 'var(--tag-padding-inline)',
  border: 'var(--tag-border)',
  borderRadius: 'var(--tag-border-radius)',
  boxSizing: 'border-box',
  backgroundColor: 'var(--tag-background-color)',
  color: 'var(--tag-text-color)',
  whiteSpace: 'nowrap',
  fontSize: 'var(--tag-font-size)',
  lineHeight: 1,
})

const toneVars = (tone: ToneStyle) => ({
  '--tag-background-color': tone.background,
  ...(tone.textColor && { '--tag-text-color': tone.textColor }),
  ...(tone.border && { '--tag-border': tone.border }),
})

export const tagToneVariantStyles = styleVariants(tagToneStyles, tone => ({
  vars: toneVars(tone),
}))

export const tagGroupStyles = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: 'var(--space-1)',
})
