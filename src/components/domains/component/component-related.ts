import { LitElement, html, css } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import type { ComponentReferenceItemData } from '@/components/domains/component/component-references'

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
  @property({ attribute: false }) references:
    | ComponentReferenceItemData[]
    | ComponentReferenceItemData[][] = []

  render() {
    if (this.references.length === 0) return this.renderRelated()

    return html`
      <fff-grid columns="2">${this.renderRelated()} ${this.renderReferences()}</fff-grid>
    `
  }

  private renderRelated() {
    return html`
      <fff-component-references
        heading=${this.heading}
        .items=${this.items}
      ></fff-component-references>
    `
  }

  private renderReferences() {
    return html`
      <fff-component-references .items=${this.references}></fff-component-references>
    `
  }
}
