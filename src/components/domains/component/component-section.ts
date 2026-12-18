import { LitElement, css, html, nothing, unsafeCSS } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import type { ComponentPropItemData } from '@/components/domains/component/component-props'

import '@/components/common'
import '@/components/domains/component/component-props'
import '@/components/domains/component/component-collapse'
import {
  componentContentFrameStyles,
  exampleBoxStyles,
  exampleWidthTokens,
} from '@/components/domains/component/component.styles'
import { buildAttributeRules } from '@/utils'

@customElement('fff-component-section')
export class ComponentSection extends LitElement {
  static styles = [
    componentContentFrameStyles,
    exampleBoxStyles,
    css`
      ${unsafeCSS(buildAttributeRules('width', exampleWidthTokens))}

      :host {
        display: flex;
        flex-direction: column;
        gap: var(--space-6);
        margin-top: var(--space-section);
        /* 목차로 이동했을 때 고정된 navbar가 제목을 가리지 않게 한다. */
        scroll-margin-top: calc(var(--navbar-height) + var(--layout-main-space-top));
      }
    `,
  ]
  @property({ type: String }) heading = ''
  @property({ type: String }) description = ''
  @property({ type: String }) category: 'semantic' | '' = ''
  @property({ type: String }) code = ''
  @property({ attribute: false }) checks: string[] = []
  @property({ attribute: false }) props: ComponentPropItemData[] = []
  /** 토큰 카드로 이름을 보여 줄 공유 스타일. */
  @property({ attribute: false }) tokenStyles: string[] = []
  @property({ type: String, reflect: true }) width: 'narrow' | '' = ''
  @property({ type: Boolean, attribute: 'full-width', reflect: true }) fullWidth = false

  render() {
    return html`
      <fff-content-section
        heading-level="2"
        heading=${this.heading}
        description=${this.description}
        .texts=${this.checks.length ? this.checks : undefined}
      ></fff-content-section>
      <div class="box">
        <fff-example-stage aligned>
          <slot></slot>
        </fff-example-stage>
        ${this.renderCode()} ${this.renderProps()}
      </div>
    `
  }

  private renderCode() {
    if (!this.code) return nothing

    return html`
      <fff-separator></fff-separator>
      <div class="box-code">
        <fff-component-collapse>
          <fff-code-block variant="plain" .code=${this.code}></fff-code-block>
        </fff-component-collapse>
      </div>
    `
  }

  private renderProps() {
    if (!this.props.length && !this.tokenStyles.length) return nothing

    return html`
      <fff-separator></fff-separator>
      <fff-component-props
        flush
        .props=${this.props}
        .tokenStyles=${this.tokenStyles}
      ></fff-component-props>
    `
  }
}
