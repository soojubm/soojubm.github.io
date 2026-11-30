import { LitElement, css, html } from 'lit'
import { customElement } from 'lit/decorators.js'

@customElement('fff-chat-header')
export class ChatHeader extends LitElement {
  static styles = css`
    :host {
      display: block;
      width: 100%;
      flex-shrink: 0;
      padding-block: var(--space-3);
      padding-inline: var(--layout-padding-inline);
      box-sizing: border-box;
    }

    :host(:empty) {
      display: none;
    }
  `

  render() {
    return html`
      <slot></slot>
    `
  }
}
