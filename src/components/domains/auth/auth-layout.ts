import { LitElement, css, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import '@/components/common/text/semantics/text-block'

@customElement('fff-auth-layout')
export class AuthLayout extends LitElement {
  static styles = css`
    :host {
      display: block;
    }

    /* 본문에 separator가 놓이므로 host에 gap을 두지 않고 제목 묶음만 띄운다. */
    fff-text-block {
      margin-bottom: var(--space-6);
    }
  `
  @property({ type: String }) heading = ''
  @property({ type: String }) description = ''
  @property({ type: Boolean, reflect: true }) centered = false

  render() {
    return html`
      <fff-text-block
        level="2"
        heading=${this.heading}
        description=${this.description}
        ?centered=${this.centered}
      ></fff-text-block>
      <slot></slot>
    `
  }
}
