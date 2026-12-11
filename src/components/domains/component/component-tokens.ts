import { LitElement, html } from 'lit'
import { customElement } from 'lit/decorators.js'

import { componentTokensStyles } from '@/components/domains/component/component.styles'
import '@/components/common'

@customElement('fff-component-tokens')
export class ComponentTokens extends LitElement {
  static styles = componentTokensStyles

  render() {
    return html`
      <section class="component-content-frame" style="margin-top: var(--space-4)">
        <fff-flex direction="column" gap="4">
          <slot></slot>
        </fff-flex>
      </section>
    `
  }
}
