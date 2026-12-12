import { LitElement, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { styleMap } from 'lit/directives/style-map.js'

import { rangeSliderStyles } from '@/components/common/slider/semantics/range-slider.styles'
import { formatSliderValue } from '@/components/common/slider/slider.utils'
import { resetStyles } from '@/stylesheets/shared.styles'
import { emit, uniqueId } from '@/utils'

type RangeValues = [number, number]
type RangeEventType = 'input' | 'change'

@customElement('fff-range-slider')
export class RangeSlider extends LitElement {
  static styles = [resetStyles, rangeSliderStyles]
  @property({ attribute: false }) values: RangeValues = [0, 100]
  @property({ type: Number }) min = 0
  @property({ type: Number }) max = 100
  @property({ type: Number }) step = 1
  @property({ type: String }) unit = ''
  @property({ type: Boolean }) disabled = false
  private labelId = uniqueId('range-slider-label')
  private minId = uniqueId('range-slider-min')
  private maxId = uniqueId('range-slider-max')

  render() {
    const [minValue, maxValue] = this.values
    const minText = formatSliderValue(minValue, this.unit)
    const maxText = formatSliderValue(maxValue, this.unit)
    const minOnTop = minValue >= (this.min + this.max) / 2

    return html`
      <div role="group" aria-labelledby=${this.labelId}>
        <span id=${this.labelId}><slot></slot></span>
        <output aria-hidden="true">${minText} ~ ${maxText}</output>
        <div class="control">
          <div
            class="track"
            style=${styleMap({
              '--range-slider-start': String(this.ratioOf(minValue)),
              '--range-slider-end': String(this.ratioOf(maxValue)),
            })}
          ></div>
          <!-- 두 입력이 겹치므로 끝에서 손잡이가 겹치면 움직일 수 있는 쪽을 위로 올린다. -->
          <input
            id=${this.minId}
            type="range"
            aria-label="최소"
            aria-valuetext=${minText}
            aria-labelledby="${this.labelId} ${this.minId}"
            style=${styleMap({ order: minOnTop ? '2' : '0' })}
            min=${this.min}
            max=${this.max}
            step=${this.step}
            ?disabled=${this.disabled}
            .value=${String(minValue)}
            @input=${this.handleMinInput}
            @change=${this.handleMinChange}
          />
          <input
            id=${this.maxId}
            type="range"
            aria-label="최대"
            aria-valuetext=${maxText}
            aria-labelledby="${this.labelId} ${this.maxId}"
            min=${this.min}
            max=${this.max}
            step=${this.step}
            ?disabled=${this.disabled}
            .value=${String(maxValue)}
            @input=${this.handleMaxInput}
            @change=${this.handleMaxChange}
          />
        </div>
      </div>
    `
  }

  private ratioOf(value: number) {
    const range = this.max - this.min
    if (range <= 0) return 0
    return (value - this.min) / range
  }

  private handleMinInput(event: Event) {
    this.updateValues(event, 0, 'input')
  }

  private handleMinChange(event: Event) {
    this.updateValues(event, 0, 'change')
  }

  private handleMaxInput(event: Event) {
    this.updateValues(event, 1, 'input')
  }

  private handleMaxChange(event: Event) {
    this.updateValues(event, 1, 'change')
  }

  // 최소가 최대를 넘거나 최대가 최소 밑으로 내려가지 않도록 반대편 값에서 멈춘다.
  private updateValues(event: Event, index: 0 | 1, type: RangeEventType) {
    event.stopPropagation()
    const input = event.target as HTMLInputElement
    const [minValue, maxValue] = this.values
    const value = Number(input.value)
    const nextValue = index === 0 ? Math.min(value, maxValue) : Math.max(value, minValue)
    input.value = String(nextValue)
    this.values = index === 0 ? [nextValue, maxValue] : [minValue, nextValue]
    emit(this, type, { values: this.values })
  }
}
