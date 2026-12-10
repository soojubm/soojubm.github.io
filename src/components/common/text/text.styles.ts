import { css, unsafeCSS } from 'lit'

import type { ComponentSize } from '@/stylesheets/shared.types'

import { buildAttributeRules, type AttributeTokens } from '@/utils'

export type TextSize = '32' | '24' | '18' | '14' | '12'
export type TextWeight = 'medium' | 'bold'
export type TextColor = 'inherit' | 'light' | 'danger'
export type TextMaxLines = '' | '1' | '2' | '3'

/** 본문 텍스트 크기 이름(paragraph 등)과 TextSize 토큰의 대응. 본문 사이즈 값은 여기서만 정의한다. */
export type ParagraphSize = ComponentSize

export const paragraphSizeToTextSize: Record<ParagraphSize, TextSize> = {
  small: '12',
  medium: '14',
  large: '18',
}

const textMaxLinesTokens: AttributeTokens<Exclude<TextMaxLines, '' | '1'>> = {
  '2': { '-webkit-line-clamp': '2' },
  '3': { '-webkit-line-clamp': '3' },
}

const textMaxLinesStyles = css`
  /* max-lines는 reflect라 값이 없을 때도 attribute가 남는다. 값이 있을 때만 자른다. */
  :host([max-lines]:not([max-lines=''])) > * {
    overflow: hidden;
    text-overflow: ellipsis;
  }

  :host([max-lines='1']) > * {
    display: block;
    white-space: nowrap;
  }

  :host([max-lines='2']) > *,
  :host([max-lines='3']) > * {
    display: -webkit-box;
    -webkit-box-orient: vertical;
  }

  ${unsafeCSS(buildAttributeRules('max-lines', textMaxLinesTokens, '> *'))}
`

const textColorTokens: AttributeTokens<Exclude<TextColor, 'inherit'>> = {
  light: { color: 'var(--foreground-subtle-color)' },
  danger: { color: 'var(--foreground-danger-color)' },
}

const textSizeTokens: AttributeTokens<TextSize> = {
  '12': { 'font-size': 'var(--font-size-12)', 'line-height': 'var(--font-line-height-16)' },
  '14': { 'font-size': 'var(--font-size-14)', 'line-height': 'var(--font-line-height-24)' },
  '18': { 'font-size': 'var(--font-size-18)', 'line-height': 'var(--font-line-height-28)' },
  '24': { 'font-size': 'var(--font-size-24)', 'line-height': 'var(--font-line-height-32)' },
  '32': { 'font-size': 'var(--font-size-32)', 'line-height': 'var(--font-line-height-40)' },
}

const textWeightTokens: AttributeTokens<Exclude<TextWeight, 'medium'>> = {
  bold: { 'font-weight': 'var(--font-weight-bold)' },
}

export const textStyles = css`
  :host {
    display: block;
    color: inherit;
  }

  ${unsafeCSS(buildAttributeRules('color', textColorTokens))}

  :host([centered]) {
    display: block;
    text-align: center;
  }

  ${unsafeCSS(buildAttributeRules('size', textSizeTokens))}

  ${unsafeCSS(buildAttributeRules('weight', textWeightTokens))}

  ${textMaxLinesStyles}
`
