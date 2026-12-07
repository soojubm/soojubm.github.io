import { LitElement, css, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import type { Popover } from '@/components/overlay/popover/popover'

import { ICON_NAMES } from '@/components/common/icon/icon-names'
import '@/components/common/icon-button/icon-button'
import '@/components/common/input/semantics/calendar'
import '@/components/common/input/semantics/textfield'
import '@/components/overlay/popover/popover'
import { emit, uniqueId } from '@/utils'

@customElement('fff-date-picker')
export class DatePicker extends LitElement {
  static styles = css`
    :host {
      display: block;
    }
  `
  /** 선택한 날짜. `YYYY-MM-DD` */
  @property({ type: String }) value = ''
  @property({ type: String }) name = ''
  @property({ type: String }) label?: string
  @property({ type: String }) description?: string
  @property({ type: String }) placeholder = 'YYYY-MM-DD'
  @property({ type: Boolean }) disabled = false
  // popover는 portal로 옮겨져 한 트리에 모이므로, 인스턴스가 여럿이어도 id가 겹치지 않게 한다.
  private readonly panelId = uniqueId('date-panel')

  /* eslint-disable lit-a11y/no-autofocus -- popover가 열릴 때 포커스를 달력의 날짜로 옮긴다. */
  render() {
    return html`
      <fff-textfield
        .value=${this.value}
        .name=${this.name}
        .label=${this.label}
        .description=${this.description}
        .placeholder=${this.placeholder}
        ?disabled=${this.disabled}
        @input=${this.handleTextInput}
      >
        <fff-icon-button
          slot="trailing"
          size="small"
          icon=${ICON_NAMES.DATE}
          aria-label="달력 열기"
          aria-haspopup="dialog"
          aria-controls=${this.panelId}
          ?disabled=${this.disabled}
        ></fff-icon-button>
      </fff-textfield>
      <fff-popover id=${this.panelId} placement="bottom-end">
        <fff-calendar
          autofocus
          .value=${this.value}
          @change=${this.handleDateChange}
        ></fff-calendar>
      </fff-popover>
    `
  }

  /* eslint-enable lit-a11y/no-autofocus */

  private handleTextInput(event: Event) {
    this.value = (event.currentTarget as HTMLInputElement).value
  }

  // popover는 portal로 옮겨져 이 shadow에서 찾을 수 없어 이벤트가 닿은 자리에서 찾는다.
  private handleDateChange(event: CustomEvent<{ value: string }>) {
    event.stopPropagation()
    this.value = event.detail.value
    emit(this, 'input', { value: this.value })
    emit(this, 'change', { value: this.value })
    ;(event.currentTarget as HTMLElement).closest<Popover>('fff-popover')?.close()
  }
}
