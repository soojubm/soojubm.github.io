import { LitElement, html, nothing } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { repeat } from 'lit/directives/repeat.js'

import type { RadioSize } from '@/components/common/radio/radio'
import type { OptionItem } from '@/types'

import {
  inputSelectionGroupStyles,
  inputVisuallyHiddenStyles,
} from '@/components/common/input/input.styles'
import { radioStyles } from '@/components/common/radio/radio.styles'
import { SingleSelection } from '@/controllers/single-selection'
import { resetStyles } from '@/stylesheets/shared.styles'
import { emit, uniqueId } from '@/utils'
import '@/components/common/text/semantics/paragraph'

@customElement('fff-radio-group')
export class RadioGroup extends LitElement {
  static styles = [resetStyles, inputVisuallyHiddenStyles, inputSelectionGroupStyles, radioStyles]
  @property({ attribute: false }) options: OptionItem[] = []
  @property({ type: String }) value = ''
  @property({ type: String }) name = ''
  @property({ type: String, reflect: true }) size: RadioSize = 'medium'
  @property({ type: Boolean }) disabled = false
  @property({ type: String }) legend?: string
  // name을 주지 않아도 네이티브 radio가 한 그룹으로 묶이도록 내부 이름을 둔다.
  private fallbackName = uniqueId('radio-group')
  private selection = new SingleSelection({
    getValue: () => this.value,
    setValue: value => {
      this.value = value
    },
  })

  render() {
    return html`
      <fieldset ?disabled=${this.disabled}>
        ${this.renderLegend()}
        ${repeat(
          this.options,
          option => option.value,
          option => this.renderOption(option),
        )}
      </fieldset>
    `
  }

  private renderLegend() {
    if (!this.legend) return nothing

    return html`
      <legend>${this.legend}</legend>
    `
  }

  private renderOption(option: OptionItem) {
    const inputId = `${this.fallbackName}-${option.value}`

    return html`
      <input
        type="radio"
        id=${inputId}
        name=${this.name || this.fallbackName}
        .value=${option.value}
        .checked=${this.selection.isOptionSelected(option)}
        ?disabled=${option.disabled}
        @change=${() => this.handleOptionChange(option)}
      />
      <label for=${inputId}>
        <span class="indicator"></span>
        <fff-paragraph>${option.label}</fff-paragraph>
      </label>
    `
  }

  private handleOptionChange(option: OptionItem) {
    this.selection.select(option)
    emit(this, 'change', { value: this.value, name: this.name })
  }
}
