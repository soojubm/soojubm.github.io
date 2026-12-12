import { LitElement, html, css, nothing } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import '@/components/common'

export interface ComponentReferenceItemData {
  href: string
  label: string
  /** 외부 링크 표식. 생략하면 href가 절대 URL인지로 정한다. */
  external?: boolean
}

const isAbsoluteUrl = (href: string) => /^https?:\/\//.test(href)

@customElement('fff-component-references')
export class ComponentReferences extends LitElement {
  static styles = css`
    :host {
      display: flex;
      flex-direction: column;
      padding-bottom: var(--space-section);
    }

    fff-surface {
      flex: 1;
    }

    .references-body {
      display: flex;
      flex-direction: column;
      gap: var(--space-3);
    }

    fff-heading {
      font-family: var(--font-family-code);
    }

    .references-groups {
      display: flex;
      flex-direction: column;
    }

    .references-links {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-1) var(--space-4);
    }
  `
  @property({ type: String }) heading = 'References'
  @property({ attribute: false }) items:
    | ComponentReferenceItemData[]
    | ComponentReferenceItemData[][] = []

  private get groups(): ComponentReferenceItemData[][] {
    if (this.items.length === 0) return []
    const groups = Array.isArray(this.items[0])
      ? (this.items as ComponentReferenceItemData[][])
      : [this.items as ComponentReferenceItemData[]]
    return groups.filter(group => group.length > 0)
  }

  render() {
    if (this.groups.length === 0) return nothing

    return html`
      <fff-surface variant="filled" radius="large">
        <div class="references-body">
          <fff-heading level="3">${this.heading}</fff-heading>
          <div class="references-groups">
            ${this.groups.map((group, index) => this.renderGroup(group, index))}
          </div>
        </div>
      </fff-surface>
    `
  }

  private renderGroup(group: ComponentReferenceItemData[], index: number) {
    return html`
      ${index > 0
        ? html`
            <fff-separator></fff-separator>
          `
        : null}
      <div class="references-links">${group.map(item => this.renderLink(item))}</div>
    `
  }

  private renderLink({ href, label, external }: ComponentReferenceItemData) {
    const isExternal = external ?? isAbsoluteUrl(href)

    return html`
      <fff-component-reference-link ?external=${isExternal} href=${href}>
        ${label}
      </fff-component-reference-link>
    `
  }
}
