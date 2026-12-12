import { LitElement, css, html, nothing } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import type { OptionItem } from '@/types'

import { emit } from '@/utils'
import '@/components/common/toggle-button/toggle-button-group'

type Gender = 'other' | 'female' | 'male'

@customElement('fff-gender-selector')
export class GenderSelector extends LitElement {
  static styles = css`
    :host {
      display: inline-block;
    }

    :host([stretch]) {
      display: block;
    }
  `
  @property({ type: String }) value: Gender = 'other'
  @property({ type: String }) name = ''
  @property({ type: Boolean, reflect: true }) stretch = false
  @property({ type: String, attribute: 'aria-label' }) ariaLabel = ''
  @property({ type: String, attribute: 'aria-description' }) ariaDescription = ''
  private readonly options: OptionItem[] = [
    { value: 'other', label: '기타' },
    { value: 'female', label: '여성' },
    { value: 'male', label: '남성' },
  ]

  render() {
    return html`
      <fff-toggle-button-group
        aria-label=${this.ariaLabel || '성별'}
        aria-description=${this.ariaDescription || nothing}
        .options=${this.options}
        .value=${this.value}
        ?stretch=${this.stretch}
        @change=${this.handleGenderChange}
      ></fff-toggle-button-group>
    `
  }

  private handleGenderChange(event: CustomEvent<{ value: Gender }>) {
    event.stopPropagation()
    this.value = event.detail.value
    emit(this, 'change', { value: this.value })
  }
}
