import { LitElement, css, html } from 'lit'
import { customElement } from 'lit/decorators.js'

import '@/components/common/tag/tag'

@customElement('fff-most-popular-tag')
export class MostPopularTag extends LitElement {
  static styles = css`
    :host {
      display: inline-flex;
    }
  `

  render() {
    return html`
      <fff-tag>
        <span aria-hidden="true">🔥</span>
        <slot>Most Popular</slot>
      </fff-tag>
    `
  }
}
