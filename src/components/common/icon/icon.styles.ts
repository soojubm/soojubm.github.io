import { css, unsafeCSS } from 'lit'

import type { ComponentSize } from '@/stylesheets/shared.types'

import { buildAttributeRules, type AttributeTokens } from '@/utils'

/** medium이 기본(1rem)이다. */
export type IconSize = ComponentSize

const iconSizeTokens: AttributeTokens<Exclude<IconSize, 'medium'>> = {
  small: { 'font-size': '0.875rem' },
  large: { 'font-size': '1.5rem' },
}

export const iconStyles = css`
  :host {
    display: inline-flex;
  }

  .icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 1em;
    height: 1em;
    background-color: currentColor;
    font-size: 1rem;
  }

  ${unsafeCSS(buildAttributeRules('size', iconSizeTokens, '.icon'))}
`
