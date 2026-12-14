import { LitElement, html, css } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import '@/components/common'

export interface ComponentRelatedItemData {
  href: string
  label: string
}

@customElement('fff-component-related')
export class ComponentRelated extends LitElement {
  static styles = css`
    :host {
      display: block;
      padding-bottom: var(--space-section);
    }
  `
  @property({ type: String }) heading = 'Related'
  @property({ attribute: false }) items: ComponentRelatedItemData[] = []

  render() {
    return html`
      <fff-separator variant="wave" level="section"></fff-separator>
      <fff-flex direction="column" gap="2">
        <fff-heading level="2">${this.heading}</fff-heading>
        <fff-button-group>
          ${this.items.map(
            item =>
              html`
                <fff-hashtag-link href=${item.href}>${item.label}</fff-hashtag-link>
              `,
          )}
        </fff-button-group>
      </fff-flex>
    `
  }
}
