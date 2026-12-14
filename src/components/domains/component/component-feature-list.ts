import { LitElement, css, html, nothing } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import type { StateName } from '@/components/domains/component/state-card'

import '@/components/common'
import { ICON_NAMES } from '@/components/common'
import '@/components/domains/component/figure-card'
import '@/components/domains/component/state-card'

export interface ComponentFeatureItem {
  heading: string
  description: string
  // 설명(무엇인지) 아래에 해야 할 일을 체크리스트로 덧붙인다.
  rules?: string[]
}

export interface ComponentStateItem {
  state: StateName
  // 상태 카드의 설명만으로 맥락이 드러나지 않을 때만 덧붙인다.
  description?: string
}

// 컴포넌트 특성(heading)마다 쓰는 아이콘. 목록에 없는 heading은 INFO로 둔다.
const FEATURE_ICONS: Record<string, string> = {
  'Interactive - action': ICON_NAMES.INTERACTIVE_ACTION,
  'Interactive - selection': ICON_NAMES.INTERACTIVE_SELECTION,
  'Interactive - input': ICON_NAMES.INTERACTIVE_INPUT,
  'Interactive - file': ICON_NAMES.INTERACTIVE_FILE,
  Glanceable: ICON_NAMES.GLANCEABLE,
  Structural: ICON_NAMES.STRUCTURAL,
  Contextual: ICON_NAMES.CONTEXTUAL,
  Representative: ICON_NAMES.REPRESENTATIVE,
  Modality: ICON_NAMES.MODALITY,
  Transient: ICON_NAMES.TRANSIENT,
  Disclosure: ICON_NAMES.DISCLOSURE,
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
  @property({ type: String }) component = ''
  @property({ attribute: false }) features: ComponentFeatureItem[] = []
  @property({ attribute: false }) states: ComponentStateItem[] = []

  render() {
    if (!this.features.length && !this.states.length) return nothing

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
        ${this.states.map(
          ({ state, description }) => html`
            <fff-state-card
              state=${state}
              component=${this.component}
              heading=${`State - ${state}`}
            >
              ${description
                ? html`
                    <fff-text size="14">${description}</fff-text>
                  `
                : nothing}
            </fff-state-card>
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
