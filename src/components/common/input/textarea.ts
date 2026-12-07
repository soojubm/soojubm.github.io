import { LitElement, css, html, nothing } from 'lit'
import { customElement, property, query, queryAll, state } from 'lit/decorators.js'
import { ifDefined } from 'lit/directives/if-defined.js'

import type { AriaIdRef, AriaInvalid } from '@/types'

import { inputBaseStyles } from '@/components/common/input/input.styles'
import { TextareaAutoHeightController } from '@/controllers/textarea-auto-height-controller'
import { resetStyles } from '@/stylesheets/shared.styles'
import { emit } from '@/utils'

let uniqueIdCounter = 0

@customElement('fff-textarea')
export class Textarea extends LitElement {
  static styles = [
    resetStyles,
    inputBaseStyles,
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
    `,
  ]
  @property({ type: String, attribute: 'input-id' }) inputId = ''
  @property({ type: String }) value = ''
  @property({ type: String }) name = ''
  @property({ type: String }) placeholder = ''
  @property({ type: String, attribute: 'aria-describedby' }) ariaDescribedBy: AriaIdRef = null
  @property({ type: Number }) rows = 2
  @property({ type: Number }) maxLength?: number
  @property({ type: Boolean, reflect: true }) disabled = false
  @property({ type: String, attribute: 'aria-invalid' }) ariaInvalid: AriaInvalid = null
  @query('textarea') protected textarea!: HTMLTextAreaElement
  @queryAll('slot') private actionSlots!: NodeListOf<HTMLSlotElement>
  @state() protected defaultTextareaId = `fff-textarea-${uniqueIdCounter++}`
  @state() private hasActions = false
  private autoHeight = new TextareaAutoHeightController(this, {
    getTextarea: () => this.textarea,
    getMinVisibleRows: () => this.visibleRows,
    getMaxVisibleRows: () => this.maxVisibleRows,
  })

  render() {
    return this.renderTextarea()
  }

  // 컴포넌트 자체는 포커스를 받지 않으므로 실제 textarea로 넘긴다.
  focus(options?: FocusOptions) {
    this.textarea?.focus(options)
  }

  protected get textareaId() {
    return this.inputId || this.defaultTextareaId
  }

  protected get textareaDescribedBy() {
    return this.ariaDescribedBy
  }

  // 액션 슬롯이 채워지면 액션 줄이 높이를 보태므로 입력 영역은 1줄에서 시작한다.
  protected get visibleRows() {
    if (this.hasActions) return 1
    return this.rows
  }

  protected get maxVisibleRows() {
    return 5
  }

  public resizeToContent() {
    this.autoHeight.resizeToContent()
  }

  protected handleTextareaInput(event: InputEvent) {
    const target = event.target as HTMLTextAreaElement
    event.stopPropagation()
    this.value = target.value
    this.resizeToContent()
    this.dispatchInputEvent(target.value)
  }

  protected handleTextareaKeydown(_event: KeyboardEvent) {}

  // 비어 있는 슬롯이 여백을 차지하지 않도록 내용이 있을 때만 드러낸다.
  // textarea-field처럼 슬롯을 전달받으면 전달용 slot의 slotchange도 올라오므로 currentTarget을 보고,
  // flatten으로 전달용 slot이 아닌 실제 내용을 센다.
  private handleSlotChange(event: Event) {
    const slot = event.currentTarget as HTMLSlotElement
    slot.hidden = slot.assignedElements({ flatten: true }).length === 0
    this.hasActions = Array.from(this.actionSlots).some(actionSlot => !actionSlot.hidden)
  }

  private dispatchInputEvent(value: string) {
    emit(this, 'input', { value })
  }

  protected renderTextarea() {
    return html`
      <div class="textarea-control" aria-invalid=${ifDefined(this.ariaInvalid ?? undefined)}>
        <slot name="leading" hidden @slotchange=${this.handleSlotChange}></slot>
        <textarea
          id=${this.textareaId}
          rows=${this.visibleRows}
          maxlength=${ifDefined(this.maxLength)}
          .value=${this.value}
          name=${ifDefined(this.name || undefined)}
          placeholder=${ifDefined(this.placeholder || undefined)}
          ?disabled=${this.disabled}
          aria-invalid=${ifDefined(this.ariaInvalid ?? undefined)}
          aria-describedby=${this.textareaDescribedBy || nothing}
          @input=${this.handleTextareaInput}
          @keydown=${this.handleTextareaKeydown}
        ></textarea>
        <slot name="trailing" hidden @slotchange=${this.handleSlotChange}></slot>
      </div>
    `
  }
}
