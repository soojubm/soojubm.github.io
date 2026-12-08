import { LitElement, css, html } from 'lit'
import { customElement, property, query } from 'lit/decorators.js'
import { ifDefined } from 'lit/directives/if-defined.js'

import { ICON_NAMES } from '@/components/common/icon/icon-names'
import { inputBaseStyles, type InputSize } from '@/components/common/input/input.styles'
import { resetStyles } from '@/stylesheets/shared.styles'
import { emit } from '@/utils'
import '@/components/common/icon'
import '@/components/common/icon-button/semantics/clear-button'

@customElement('fff-searchfield')
export class SearchField extends LitElement {
  static styles = [
    resetStyles,
    inputBaseStyles,
    css`
      /* 값이 없어도 자리를 남겨, 내용 폭을 따르는 배치에서 지울 때 필드 폭이 줄지 않게 한다. */
      fff-clear-button[hidden] {
        display: inline-flex;
        visibility: hidden;
      }
    `,
  ]
  @property({ type: String }) value = ''
  @property({ type: String }) placeholder = ''
  @property({ type: Boolean, reflect: true }) disabled = false
  @property({ type: String, reflect: true }) size: InputSize = 'medium'
  @query('input') private input?: HTMLInputElement

  render() {
    return html`
      <div class="textfield-control">
        <fff-icon name=${ICON_NAMES.SEARCH}></fff-icon>
        <input
          type="search"
          .value=${this.value}
          placeholder=${ifDefined(this.placeholder || undefined)}
          aria-label=${this.placeholder || '검색'}
          ?disabled=${this.disabled}
          @input=${this.handleInput}
        />
        ${this.renderClearButton()}
      </div>
    `
  }

  // 컴포넌트 자체는 포커스를 받지 않으므로 검색 입력으로 넘긴다.
  focus(options?: FocusOptions) {
    this.input?.focus(options)
  }

  private renderClearButton() {
    return html`
      <fff-clear-button
        aria-label="검색어 지우기"
        ?hidden=${!this.value || this.disabled}
        @click=${this.handleClearClick}
      ></fff-clear-button>
    `
  }

  // 네이티브 input 이벤트는 shadow 밖으로 올라가므로, 멈추지 않으면 detail 없는 원본이 뒤따라 올라가 소비자의 값을 덮는다.
  private handleInput(event: Event) {
    const target = event.target as HTMLInputElement
    event.stopPropagation()
    this.commitValue(target.value)
  }

  private handleClearClick(event: Event) {
    event.stopPropagation()
    if (this.disabled || !this.value) return

    this.commitValue('')
  }

  private commitValue(value: string) {
    this.value = value
    emit(this, 'input', { value: this.value })
  }
}
