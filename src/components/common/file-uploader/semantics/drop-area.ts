import { LitElement, css, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import { ICON_NAMES } from '@/components/common/icon/icon-names'
import '@/components/common/icon/icon'
import '@/components/common/text/semantics/caption'
import '@/components/common/text/text'

/** 파일을 끌어다 놓을 영역. 영역의 모양만 제공하고, 드래그 상태와 파일 수신은 아직 다루지 않는다. */
@customElement('fff-drop-area')
export class DropArea extends LitElement {
  static styles = css`
    :host {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: var(--space-1);
      padding: var(--space-6);
      border: var(--border-width) dashed var(--border-base-color);
      border-radius: var(--border-radius);
      background-color: var(--background-subtle-color);
      text-align: center;
    }
  `
  @property({ type: String }) label = '파일을 여기에 끌어다 놓으세요'
  @property({ type: String }) description?: string

  render() {
    return html`
      <fff-icon name=${ICON_NAMES.ADD_CIRCLE}></fff-icon>
      <fff-text as="span" size="14" weight="medium">${this.label}</fff-text>
      ${this.description
        ? html`
            <fff-caption>${this.description}</fff-caption>
          `
        : ''}
      <slot></slot>
    `
  }
}
