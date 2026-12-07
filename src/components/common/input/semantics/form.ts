import { LitElement, css, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import type { ActionConfig } from '@/types'

import { renderActionButtons } from '@/components/common/button/button.utils'
import '@/components/common/button/button'
import '@/components/common/button/button-group'

@customElement('fff-form')
export class Form extends LitElement {
  static styles = css`
    :host {
      display: flex;
      flex-direction: column;
      gap: var(--space-4);
    }
  `
  @property({ attribute: false }) primaryAction?: ActionConfig

  connectedCallback() {
    super.connectedCallback()
    this.setAttribute('role', 'form')
  }

  render() {
    return html`
      <slot></slot>
      ${renderActionButtons({ primaryAction: this.primaryAction, size: 'large' })}
    `
  }
}
