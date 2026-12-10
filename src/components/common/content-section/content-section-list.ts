import { LitElement, css, html, unsafeCSS } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import { buildAttributeRules, type AttributeTokens } from '@/utils'

const contentSectionListSizeTokens: AttributeTokens<'small'> = {
  small: { gap: 'var(--space-subsection)' },
}

@customElement('fff-content-section-list')
export class ContentSectionList extends LitElement {
  static styles = css`
    :host {
      display: flex;
      flex-direction: column;
      gap: var(--space-section);
    }

    ${unsafeCSS(buildAttributeRules('size', contentSectionListSizeTokens))}
  `
  @property({ type: String, reflect: true }) size?: 'small'

  render() {
    return html`
      <slot></slot>
    `
  }
}
