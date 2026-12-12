import { LitElement, css, html, nothing } from 'lit'
import { customElement, property, query, queryAll, state } from 'lit/decorators.js'
import { ifDefined } from 'lit/directives/if-defined.js'

import type { AriaInvalid } from '@/types'

import { textfieldStyles } from '@/components/common/input/input.styles'
import {
  getFieldError,
  renderFieldDescription,
  renderFieldLabel,
  renderFieldValidation,
} from '@/components/common/input/semantics/textfield.helpers'
import { TextareaAutoHeightController } from '@/controllers/textarea-auto-height-controller'
import { resetStyles } from '@/stylesheets/shared.styles'
import { emit, uniqueId } from '@/utils'

@customElement('fff-textarea')
export class Textarea extends LitElement {
  static styles = [
    resetStyles,
    textfieldStyles,
    css`
      .textarea-control {
        flex-direction: column;
        align-items: stretch;
        gap: 0;
      }

      slot[name='leading'],
      slot[name='trailing'] {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: var(--space-2);
      }

      slot[name='leading'] {
        padding-block-start: var(--input-padding-block);
      }

      slot[name='trailing'] {
        padding-block-end: var(--input-padding-block);
      }

      slot[hidden] {
        display: none;
      }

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
  @property({ type: Number }) minLength?: number
  @property({ type: Boolean }) required = false
  @property({ type: String, attribute: 'validation-text' }) validationText?: string
  @property({ type: Boolean }) optional = false
  @property({ type: Boolean, reflect: true }) disabled = false
  @property({ type: String, attribute: 'aria-invalid' }) ariaInvalid: AriaInvalid = null
  @query('textarea') private textarea!: HTMLTextAreaElement
  @queryAll('slot') private actionSlots!: NodeListOf<HTMLSlotElement>
  @state() private hasActions = false
  @state() private validityText = ''
  private textareaId = uniqueId('textarea')
  private autoHeight = new TextareaAutoHeightController(this, {
    getTextarea: () => this.textarea,
    getMinVisibleRows: () => this.visibleRows,
    getMaxVisibleRows: () => 5,
  })

  render() {
    return html`
      ${renderFieldLabel(this.textareaId, this.label, this.optional)}
      <div
        class="textarea-control"
        aria-invalid=${ifDefined(this.resolvedAriaInvalid ?? undefined)}
      >
        <slot name="leading" hidden @slotchange=${this.handleSlotChange}></slot>
        <textarea
          id=${this.textareaId}
          rows=${this.visibleRows}
          maxlength=${ifDefined(this.maxLength)}
          .value=${this.value}
          name=${ifDefined(this.name || undefined)}
          placeholder=${ifDefined(this.placeholder || undefined)}
          ?disabled=${this.disabled}
          aria-invalid=${ifDefined(this.resolvedAriaInvalid ?? undefined)}
          aria-describedby=${this.describedBy || nothing}
          @input=${this.handleTextareaInput}
          @focusout=${this.validate}
        ></textarea>
        <slot name="trailing" hidden @slotchange=${this.handleSlotChange}></slot>
      </div>
      ${this.renderFooter()}
      ${renderFieldValidation(this.validationId, this.resolvedValidationText)}
    `
  }

  // 컴포넌트 자체는 포커스를 받지 않으므로 실제 textarea로 넘긴다.
  focus(options?: FocusOptions) {
    this.textarea?.focus(options)
  }

  resizeToContent() {
    this.autoHeight.resizeToContent()
  }

  validate() {
    const validityText = getFieldError(this.value, {
      required: this.required,
      minLength: this.minLength,
      maxLength: this.maxLength,
    })
    if (validityText === this.validityText) return !validityText

    this.validityText = validityText
    emit(this, 'validation-change', { valid: !validityText, validationText: validityText })
    return !validityText
  }

  private renderFooter() {
    if (!this.description && this.maxLength === undefined) return nothing

    return html`
      <div class="footer">
        ${renderFieldDescription(this.description, this.descriptionId)} ${this.renderCount()}
      </div>
    `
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
    return `${this.textareaId}-description`
  }

  private get validationId() {
    return `${this.textareaId}-validation`
  }

  private get resolvedValidationText() {
    return this.validationText || this.validityText
  }

  private get resolvedAriaInvalid(): AriaInvalid {
    if (this.ariaInvalid) return this.ariaInvalid
    if (this.validityText) return 'true'
    return null
  }

  private get describedBy() {
    return [
      this.description && this.descriptionId,
      this.resolvedValidationText && this.validationId,
    ]
      .filter(Boolean)
      .join(' ')
  }

  // 액션 슬롯이 채워지면 액션 줄이 높이를 보태므로 입력 영역은 1줄에서 시작한다.
  private get visibleRows() {
    if (this.hasActions) return 1
    return this.rows
  }

  // 네이티브 input 이벤트는 shadow 밖으로 올라가므로, 멈추지 않으면 detail 없는 원본이 함께 전달된다.
  private handleTextareaInput(event: InputEvent) {
    const target = event.target as HTMLTextAreaElement
    event.stopPropagation()
    this.value = target.value
    if (this.validityText) this.validate()
    this.resizeToContent()
    emit(this, 'input', { value: this.value })
  }

  // 비어 있는 슬롯이 여백을 차지하지 않도록 내용이 있을 때만 드러낸다.
  private handleSlotChange(event: Event) {
    const slot = event.currentTarget as HTMLSlotElement
    slot.hidden = slot.assignedElements({ flatten: true }).length === 0
    this.hasActions = Array.from(this.actionSlots).some(actionSlot => !actionSlot.hidden)
  }
}
