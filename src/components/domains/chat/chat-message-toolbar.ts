import { LitElement, css, html } from 'lit'
import { customElement } from 'lit/decorators.js'

@customElement('fff-chat-message-toolbar')
export class ChatMessageToolbar extends LitElement {
  static styles = css`
    :host {
      display: flex;
      flex-direction: row;
      align-items: center;
      gap: var(--space-2);
    }
  `

  connectedCallback() {
    super.connectedCallback()
    this.setAttribute('role', 'group')
    if (!this.hasAttribute('aria-label')) this.setAttribute('aria-label', '답변 도구')
  }

  render() {
    return html`
      <slot></slot>
    `
  }
}
