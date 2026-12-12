import { LitElement, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { ifDefined } from 'lit/directives/if-defined.js'
import { styleMap } from 'lit/directives/style-map.js'

import { sliderStyles } from '@/components/common/slider/slider.styles'
import { formatSliderValue } from '@/components/common/slider/slider.utils'
import { resetStyles } from '@/stylesheets/shared.styles'
import { emit, uniqueId } from '@/utils'

@customElement('fff-slider')
export class Slider extends LitElement {
  static styles = [resetStyles, sliderStyles]
  @property({ type: String }) name = ''
  @property({ type: Number }) value = 0
  @property({ type: Number }) min = 0
  @property({ type: Number }) max = 100
  @property({ type: Number }) step = 1
  @property({ type: String }) unit = ''
  @property({ type: Boolean }) disabled = false
  private inputId = uniqueId('slider')

  render() {
    const range = this.max - this.min
    const progress = range > 0 ? (this.value - this.min) / range : 0

    const valueText = formatSliderValue(this.value, this.unit)

    return html`
      <label for=${this.inputId}><slot></slot></label>
      <output for=${this.inputId} aria-hidden="true">${valueText}</output>
      <input
        id=${this.inputId}
        name=${ifDefined(this.name || undefined)}
        type="range"
        aria-valuetext=${valueText}
        style=${styleMap({ '--slider-progress': String(progress) })}
        min=${this.min}
        max=${this.max}
        step=${this.step}
        ?disabled=${this.disabled}
        .value=${String(this.value)}
        @input=${this.handleInputInput}
        @change=${this.handleInputChange}
      />
    `
  }

  private handleInputInput(event: Event) {
    event.stopPropagation()
    this.value = Number((event.target as HTMLInputElement).value)
    emit(this, 'input', { value: this.value })
  }

  private handleInputChange(event: Event) {
    event.stopPropagation()
    this.value = Number((event.target as HTMLInputElement).value)
    emit(this, 'change', { value: this.value })
  }
}
