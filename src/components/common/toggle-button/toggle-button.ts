import { LitElement, css, html, nothing } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import type { IconName } from '@/components/common/icon/icon-names'

import { buttonBaseStyles, buttonSelectedStyles } from '@/components/common/button/button.styles'
import { resetStyles } from '@/stylesheets/shared.styles'
import { toggleState } from '@/utils'
import '@/components/common/icon/icon'

@customElement('fff-toggle-button')
export class ToggleButton extends LitElement {
  static styles = [
    resetStyles,
    buttonBaseStyles,
    css`
      :host {
        display: inline-flex;
      }

      button {
        width: 100%;
      }
    `,
    buttonSelectedStyles,
  ]
  @property({ type: Boolean }) pressed = false
  @property({ type: String, attribute: 'pressed-label' }) pressedLabel?: string
  @property({ type: String }) value = ''
  @property({ type: String }) icon?: IconName
  @property({ type: Boolean }) disabled = false
  @property({ type: String, attribute: 'aria-label' }) ariaLabel = ''

  render() {
    return html`
      <button
        type="button"
        ?disabled=${this.disabled}
        aria-pressed=${this.pressed ? 'true' : 'false'}
        aria-label=${this.ariaLabel || nothing}
        @click=${this.handleClick}
      >
        ${this.renderIcon()} ${this.renderLabel()}
      </button>
    `
  }

  private renderIcon() {
    if (!this.icon) return nothing

    return html`
      <fff-icon name=${this.icon}></fff-icon>
    `
  }

  private renderLabel() {
    if (this.pressed && this.pressedLabel) return this.pressedLabel

    return html`
      <slot></slot>
    `
  }

  private handleClick(event: Event) {
    event.stopPropagation()
    toggleState(this, 'pressed')
  }
}
