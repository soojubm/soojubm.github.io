import { LitElement, css, html } from 'lit'
import { customElement } from 'lit/decorators.js'

@customElement('fff-component-guide')
export class ComponentGuide extends LitElement {
  static styles = css`
    :host {
      display: flex;
      flex-direction: column;
      gap: var(--space-subsection);
      margin-top: var(--space-section);
      scroll-margin-top: calc(var(--navbar-height) + var(--layout-main-space-top));
    }
  `

  render() {
    return html`
      <slot></slot>
    `
  }
}
