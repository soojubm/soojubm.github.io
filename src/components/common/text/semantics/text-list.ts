import { LitElement, css, html, type TemplateResult } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import type { ListMarkerVariant } from '@/components/indicators/list-marker/list-marker'

import { textStyles } from '@/components/common/text/text.styles'
import '@/components/indicators/list-marker/list-marker'
import { resetStyles } from '@/stylesheets/shared.styles'

@customElement('fff-text-list')
export class TextList extends LitElement {
  static styles = [
    resetStyles,
    textStyles,
    css`
      /* text-block 설명과 같은 너비로 제한해 한 줄이 길어지지 않게 한다 */
      :host {
        display: block;
        max-width: var(--layout-width-small);
      }

      .list {
        display: flex;
        flex-direction: column;
        gap: var(--space-1);
      }

      /* 들여쓰기는 padding 없이 마커와 gap으로 만든다. */
      .list li {
        display: flex;
        align-items: flex-start;
        gap: var(--space-2);
        list-style: none;
      }

      /* 마커는 항목 첫 줄의 글자 가운데에 맞춘다. */
      .list li fff-list-marker {
        margin-top: var(--space-1);
      }
    `,
  ]
  // 인라인 code처럼 마크업이 필요한 항목은 템플릿으로 넘긴다.
  @property({ attribute: false }) texts: Array<string | TemplateResult> = []
  @property({ type: String }) variant: ListMarkerVariant = 'check'

  render() {
    const items = this.renderItems()

    if (this.variant === 'number') {
      return html`
        <ol class="list">
          ${items}
        </ol>
      `
    }

    return html`
      <ul class="list">
        ${items}
      </ul>
    `
  }

  private renderItems() {
    return this.texts.map((text, index) => this.renderItem(text, index))
  }

  private renderItem(text: string | TemplateResult, index: number) {
    return html`
      <li>
        <fff-list-marker variant=${this.variant} value=${index + 1}></fff-list-marker>
        <span>${text}</span>
      </li>
    `
  }
}
