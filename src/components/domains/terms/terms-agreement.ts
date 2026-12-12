import { LitElement, css, html } from 'lit'
import { customElement, property, state } from 'lit/decorators.js'
import { ifDefined } from 'lit/directives/if-defined.js'

import type { OptionItem } from '@/types'

import { renderFieldValidation } from '@/components/common/input/semantics/textfield.helpers'
import { MultipleSelection } from '@/controllers/multiple-selection'
import { RequiredValidation } from '@/controllers/required-validation'
import { emit, uniqueId } from '@/utils'
import '@/components/common/checkbox'
import '@/components/common/surface'

export type TermsOption = OptionItem & { required?: boolean }

@customElement('fff-terms-agreement')
export class TermsAgreement extends LitElement {
  static styles = css`
    :host {
      display: flex;
      flex-direction: column;
      gap: var(--space-3);
    }
  `
  @property({ attribute: false }) options: TermsOption[] = []
  @property({ attribute: false }) values: string[] = []
  @property({ type: String }) name?: string
  private selection = new MultipleSelection({
    getValues: () => this.values,
    setValues: values => {
      this.values = values
    },
    getOptions: () => this.options,
  })
  @state() private validityText = ''
  private validationId = uniqueId('terms-validation')
  private requiredValidation = new RequiredValidation(this, {
    isRequired: () => this.options.some(option => option.required),
    isEmpty: () => this.hasMissingRequired(),
    text: '필수 약관에 모두 동의해 주세요.',
    onChange: validityText => {
      this.validityText = validityText
    },
  })

  render() {
    return html`
      <fff-surface variant="elevated">
        <fff-checkbox
          size="large"
          .checked=${this.selection.isAllSelected()}
          .indeterminate=${this.selection.isPartiallySelected()}
          @change=${this.handleAllChange}
        >
          <slot>모두 동의합니다.</slot>
        </fff-checkbox>
      </fff-surface>

      <fff-checkbox-group
        name=${ifDefined(this.name)}
        size="large"
        .options=${this.options}
        .values=${this.values}
        @change=${this.handleGroupChange}
      ></fff-checkbox-group>
      ${renderFieldValidation(this.validationId, this.validityText)}
    `
  }

  validate() {
    return this.requiredValidation.validate()
  }

  private hasMissingRequired() {
    return this.options.some(option => option.required && !this.values.includes(option.value))
  }

  private handleAllChange = (event: Event) => {
    event.stopPropagation()
    this.selection.toggleAll()
    this.requiredValidation.revalidate()
    emit(this, 'change', { values: this.values })
  }
  private handleGroupChange = (event: CustomEvent<{ values: string[] }>) => {
    event.stopPropagation()
    this.values = event.detail.values
    this.requiredValidation.revalidate()
    emit(this, 'change', { values: this.values })
  }
}
