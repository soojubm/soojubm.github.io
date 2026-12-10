import { css, unsafeCSS } from 'lit'

import type { MetaItemLayout } from '@/components/common/meta-item/meta-item'

import { buildAttributeRules, type AttributeTokens } from '@/utils'

const metaItemLayoutTokens: AttributeTokens<Exclude<MetaItemLayout, 'horizontal'>> = {
  stacked: { 'flex-direction': 'column', gap: '0' },
  inline: { 'justify-content': 'flex-start', gap: 'var(--space-2)' },
}

export const metaItemStyles = css`
  :host {
    display: flex;
    justify-content: space-between;
  }

  ${unsafeCSS(buildAttributeRules('layout', metaItemLayoutTokens))}

  :host([layout='stacked'][align='center']) {
    align-items: center;
  }
`
