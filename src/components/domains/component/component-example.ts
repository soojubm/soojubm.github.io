import { LitElement, css, html, unsafeCSS } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import '@/components/common'
import '@/components/domains/component/component-collapse'
import {
  componentContentFrameStyles,
  exampleBoxStyles,
  exampleWidthTokens,
} from '@/components/domains/component/component.styles'
import { buildAttributeRules } from '@/utils'

@customElement('fff-component-example')
export class ComponentExample extends LitElement {
  static styles = [
    componentContentFrameStyles,
    exampleBoxStyles,
    css`
      :host {
        display: block;
      }

      ${unsafeCSS(buildAttributeRules('width', exampleWidthTokens))}

      fff-example-stage,
      .box {
        border-left-color: var(--foreground-base-color);
      }

      .box {
        margin-block-end: var(--space-4);
      }
    `,
  ]
  @property({ type: String, reflect: true }) width: 'narrow' | '' = ''
  @property({ type: Boolean, attribute: 'full-width', reflect: true }) fullWidth = false
  @property({ type: Boolean, reflect: true }) contained = false
  /** 주면 예시와 같은 면에 코드를 담는다. */
  @property({ type: String }) code = ''

  render() {
    if (!this.code) return this.renderStage()

    return html`
      <div class="box">
        ${this.renderStage()}
        <fff-separator></fff-separator>
        <div class="box-code">
          <fff-component-collapse>
            <fff-code-block variant="plain" .code=${this.code}></fff-code-block>
          </fff-component-collapse>
        </div>
      </div>
    `
  }

  private renderStage() {
    return html`
      <fff-example-stage aligned ?contained=${this.contained}>
        <slot></slot>
      </fff-example-stage>
    `
  }
}
