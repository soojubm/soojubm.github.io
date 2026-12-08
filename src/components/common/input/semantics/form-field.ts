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
    const ariaKeys = ['label', 'description', 'validationText']
    if (ariaKeys.some(key => changed.has(key))) this.describeControls()
  }

  private handleSlotChange() {
    this.describeControls()
  }

  // 컨트롤 안쪽 요소는 다른 shadow 안이라 id로 가리킬 수 없어, 보이는 라벨·설명·검증 문구를 문자열로 넘긴다.
  // aria-invalid를 받을 수 있는 role인지는 컨트롤이 판단해 안쪽 요소에 전달한다.
  private describeControls() {
    const descriptions = [this.description, this.validationText].filter(Boolean)
    const ariaDescription = descriptions.join(' ')
    this.controls.forEach(control => {
      control.setAttribute('aria-label', this.label)
      if (this.validationText) control.setAttribute('aria-invalid', 'true')
      else control.removeAttribute('aria-invalid')
      if (ariaDescription) control.setAttribute('aria-description', ariaDescription)
      else control.removeAttribute('aria-description')
    })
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
