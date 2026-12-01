import { LitElement, css, html, nothing, type PropertyValues } from 'lit'
import { customElement, property, queryAssignedElements } from 'lit/decorators.js'

import '@/components/common/input/semantics/textfield-label'
import '@/components/common/input/semantics/textfield-description'
import '@/components/common/input/semantics/textfield-validation'

@customElement('fff-form-field')
export class FormField extends LitElement {
  static styles = css`
    :host {
      display: flex;
      flex-direction: column;
      gap: var(--space-1);
    }
  `
  @property({ type: String }) label = ''
  @property({ type: String }) description = ''
  @property({ type: String, attribute: 'validation-text' }) validationText = ''
  @property({ type: Boolean }) optional = false
  @queryAssignedElements({ flatten: true }) private controls!: HTMLElement[]

  render() {
    return html`
      <fff-textfield-label ?optional=${this.optional}>${this.label}</fff-textfield-label>
      <slot @slotchange=${this.handleSlotChange}></slot>
      ${this.renderDescription()} ${this.renderValidation()}
    `
  }

  protected updated(changed: PropertyValues) {
    if (changed.has('label')) this.labelControls()
  }

  private handleSlotChange() {
    this.labelControls()
  }

  // 컨트롤 안쪽 요소는 다른 shadow 안이라 aria-labelledby로 가리킬 수 없어, 보이는 라벨을 aria-label로 넘긴다.
  private labelControls() {
    this.controls.forEach(control => control.setAttribute('aria-label', this.label))
  }

  private renderDescription() {
    if (!this.description) return nothing

    return html`
      <fff-textfield-description>${this.description}</fff-textfield-description>
    `
  }

  private renderValidation() {
    if (!this.validationText) return nothing

    return html`
      <fff-textfield-validation>${this.validationText}</fff-textfield-validation>
    `
  }
}
