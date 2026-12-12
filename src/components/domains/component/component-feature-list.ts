import { LitElement, css, html, nothing } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import '@/components/common'
import { ICON_NAMES } from '@/components/common'
import '@/components/domains/component/figure-card'

export interface ComponentFeatureItem {
  heading: string
  description: string
  // 설명(무엇인지) 아래에 해야 할 일을 체크리스트로 덧붙인다.
  rules?: string[]
}

// 컴포넌트 특성(heading)마다 쓰는 아이콘. 목록에 없는 heading은 INFO로 둔다.
const FEATURE_ICONS: Record<string, string> = {
  'Interactive - action': ICON_NAMES.INTERACTIVE_ACTION,
  'Interactive - selection': ICON_NAMES.INTERACTIVE_SELECTION,
  'Interactive - input': ICON_NAMES.INTERACTIVE_INPUT,
  'Input - file': ICON_NAMES.IMPORT,
  Feedback: ICON_NAMES.FEEDBACK,
  Glanceable: ICON_NAMES.GLANCEABLE,
  Structural: ICON_NAMES.STRUCTURAL,
  Contextual: ICON_NAMES.CONTEXTUAL,
  Representative: ICON_NAMES.REPRESENTATIVE,
  Modality: ICON_NAMES.MODALITY,
  Transient: ICON_NAMES.TRANSIENT,
  'Stateful - semantic': ICON_NAMES.STATEFUL_SEMANTIC,
  'Stateful - selection': ICON_NAMES.STATEFUL_SELECTION,
  'Stateful - data': ICON_NAMES.STATEFUL_DATA,
  Disclosure: ICON_NAMES.DISCLOSURE,
  Groupable: ICON_NAMES.GROUPABLE,
  Hierarchical: ICON_NAMES.HIERARCHICAL,
}

@customElement('fff-component-feature-list')
export class ComponentFeatureList extends LitElement {
  static styles = css`
    :host {
      display: block;
      scroll-margin-top: calc(var(--navbar-height) + var(--layout-main-space-top));
    }

    fff-grid {
      margin-top: var(--space-8);
    }

    fff-text[slot='tags'] {
      font-family: var(--font-family-code);
    }
  `
  @property({ attribute: false }) features: ComponentFeatureItem[] = []

  render() {
    if (!this.features.length) return nothing

    return html`
      <fff-grid columns="3" gap="8">
        ${this.features.map(
          feature => html`
            <fff-figure-card description=${feature.description}>
              <fff-icon
                slot="figure"
                size="large"
                name=${FEATURE_ICONS[feature.heading] ?? ICON_NAMES.INFO}
              ></fff-icon>
              <fff-text slot="tags" as="h3" size="14">${feature.heading}</fff-text>
              ${this.renderRules(feature.rules)}
            </fff-figure-card>
          `,
        )}
      </fff-grid>
    `
  }

  private renderRules(rules?: string[]) {
    if (!rules?.length) return nothing

    return html`
      <fff-text-list .texts=${rules}></fff-text-list>
    `
  }
}
