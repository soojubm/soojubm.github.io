import { LitElement, css, html, nothing, type TemplateResult } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import '@/components/common/text/semantics/text-block'
import '@/components/common/text/semantics/text-list'
import type { TextBlockLevel } from '@/components/common/text/semantics/text-block'
import type { ListMarkerVariant } from '@/components/indicators/list-marker/list-marker'

@customElement('fff-content-section')
export class ContentSection extends LitElement {
  static styles = css`
    :host {
      display: flex;
      flex-direction: column;
      gap: var(--space-6);
    }

    /* 작은 제목에 넓은 간격을 두면 본문이 제목과 떨어져 보인다. */
    :host([heading-level='4']) {
      gap: var(--space-3);
    }

    .title {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: var(--space-4);
    }

    .intro {
      display: flex;
      flex-direction: column;
      gap: var(--space-2);
    }
  `
  @property({ type: String }) heading = ''
  @property({ type: Number, attribute: 'heading-level', reflect: true }) headingLevel = 2
  @property({ type: String }) description = ''
  @property({ attribute: false }) texts?: Array<string | TemplateResult>
  @property({ type: String }) variant: ListMarkerVariant = 'check'

  render() {
    return html`
      <div class="title">
        <div class="intro">
          <fff-text-block
            level=${String(this.headingLevel) as TextBlockLevel}
            heading=${this.heading}
            description=${this.description}
          ></fff-text-block>
          ${this.renderTexts()}
        </div>
        <slot name="action"></slot>
      </div>
      <slot></slot>
    `
  }

  private renderTexts() {
    if (!this.texts) return nothing

    return html`
      <fff-text-list variant=${this.variant} .texts=${this.texts}></fff-text-list>
    `
  }
}
