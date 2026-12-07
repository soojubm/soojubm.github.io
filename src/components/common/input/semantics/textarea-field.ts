import { LitElement, css, html, nothing } from 'lit'
import { customElement, property, query } from 'lit/decorators.js'
import { ifDefined } from 'lit/directives/if-defined.js'

import type { AriaInvalid } from '@/types'

import { textfieldStyles } from '@/components/common/input/input.styles'
import {
  renderFieldDescription,
  renderFieldLabel,
} from '@/components/common/input/semantics/textfield.helpers'
import '@/components/common/input/textarea'
import { uniqueId } from '@/utils'

@customElement('fff-textarea-field')
export class TextareaField extends LitElement {
  static styles = [
    textfieldStyles,
    css`
      .footer {
        display: flex;
        align-items: flex-start;
        gap: var(--space-2);
      }

      .count {
        margin-inline-start: auto;
        white-space: nowrap;
      }
    `,
  ]
  @property({ type: String }) value = ''
  @property({ type: String }) name = ''
  @property({ type: String }) placeholder = ''
  @property({ type: String }) label?: string
  @property({ type: String }) description?: string
  @property({ type: Number }) rows = 2
  /** 입력할 수 있는 글자 수. 지정하면 입력한 글자 수를 함께 보여 준다. */
  @property({ type: Number }) maxLength?: number
  @property({ type: Boolean }) optional = false
  @property({ type: Boolean }) disabled = false
  @property({ type: String, attribute: 'aria-invalid' }) ariaInvalid: AriaInvalid = null
  @query('fff-textarea') private textarea?: HTMLElement
  private inputId = uniqueId('fff-textarea')

  render() {
    return html`
      ${renderFieldLabel(this.inputId, this.label, this.optional)}
      <fff-textarea
        input-id=${this.inputId}
        .value=${this.value}
        .name=${this.name}
        .placeholder=${this.placeholder}
        .rows=${this.rows}
        .maxLength=${this.maxLength}
        ?disabled=${this.disabled}
        aria-invalid=${ifDefined(this.ariaInvalid ?? undefined)}
        aria-describedby=${this.description ? this.descriptionId : nothing}
        @input=${this.handleTextareaInput}
      >
        <slot name="leading" slot="leading"></slot>
        <slot name="trailing" slot="trailing"></slot>
      </fff-textarea>
      <div class="footer">
        ${renderFieldDescription(this.description, this.descriptionId)} ${this.renderCount()}
      </div>
    `
  }

  // 컴포넌트 자체는 포커스를 받지 않으므로 fff-textarea로 넘긴다.
  focus(options?: FocusOptions) {
    this.textarea?.focus(options)
  }

  private renderCount() {
    if (this.maxLength === undefined) return nothing

    return html`
      <fff-textfield-description class="count">
        ${this.value.length} / ${this.maxLength}
      </fff-textfield-description>
    `
  }

  private get descriptionId() {
    return `${this.inputId}-description`
  }

  private handleTextareaInput(event: CustomEvent<{ value: string }>) {
    this.value = event.detail.value
  }
}
