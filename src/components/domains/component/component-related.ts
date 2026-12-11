import { LitElement, html, css } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import '@/components/domains/component/component-references'

export interface ComponentRelatedItemData {
  href: string
  label: string
}

@customElement('fff-component-related')
export class ComponentRelated extends LitElement {
  static styles = css`
    :host {
      display: block;
      padding-top: var(--space-section);
    }
  `
  @property({ type: String }) heading = 'Related'
  @property({ attribute: false }) items: ComponentRelatedItemData[] = []

  render() {
    return html`
      <fff-component-references
        heading=${this.heading}
        .items=${this.items}
      ></fff-component-references>
    `
  }
}
