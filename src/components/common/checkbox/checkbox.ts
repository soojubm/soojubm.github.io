import { LitElement, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { ifDefined } from 'lit/directives/if-defined.js'

import type { ComponentSize } from '@/stylesheets/shared.types'

import { checkboxStyles } from '@/components/common/checkbox/checkbox.styles'
import { inputVisuallyHiddenStyles } from '@/components/common/input/input.styles'
import { RequiredValidation } from '@/controllers/required-validation'
import { resetStyles } from '@/stylesheets/shared.styles'
import { emit, uniqueId } from '@/utils'
import '@/components/common/text/semantics/paragraph'

export type CheckboxSize = Extract<ComponentSize, 'medium' | 'large'>

@customElement('fff-checkbox')
export class Checkbox extends LitElement {
  static styles = [resetStyles, inputVisuallyHiddenStyles, checkboxStyles]
  @property({ type: String })
  name?: string
  @property({ type: String })
  value?: string
  @property({ type: String, reflect: true })
  size: CheckboxSize = 'medium'
  @property({ type: Boolean })
  checked = false
  @property({ type: Boolean, reflect: true })
  disabled = false
  @property({ type: Boolean })
  indeterminate = false
  @property({ type: Boolean })
  required = false
  // SSR 환경 및 crypto가 없는 구형 환경에서도 터지지 않도록 고유 ID 생성을 보장합니다.
  private inputId = uniqueId('checkbox')
  private requiredValidation = new RequiredValidation(this, {
    isRequired: () => this.required,
    isEmpty: () => !this.checked,
  })

  render() {
    // 가독성을 위한 구조 분해 할당
    const { name, value, checked, disabled, indeterminate, inputId } = this

    return html`
      <div>
        <input
          type="checkbox"
          id=${inputId}
          name=${ifDefined(name)}
          .value=${value || ''}
          .checked=${checked}
          .indeterminate=${indeterminate}
          ?disabled=${disabled}
          @change=${this.handleCheckboxChange}
        />

        <label for=${inputId}>
          <span class="indicator"></span>
          <fff-paragraph>
            <slot></slot>
          </fff-paragraph>
        </label>
      </div>
    `
  }

  validate() {
    return this.requiredValidation.validate()
  }

  private handleCheckboxChange = (event: Event) => {
    const target = event.target as HTMLInputElement

    // 네이티브 체크박스처럼 누르면 indeterminate가 먼저 풀린 뒤 change가 나간다.
    this.indeterminate = false
    this.checked = target.checked
    this.requiredValidation.revalidate()
    emit(this, 'change', { checked: this.checked })
  }
}
