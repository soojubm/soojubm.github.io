import { LitElement, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import { inputLabelStyles } from '@/components/common/input/input.styles'
import { renderOptionalText } from '@/components/common/input/semantics/textfield.helpers'

@customElement('fff-textfield-label')
export class TextfieldLabel extends LitElement {
  static styles = inputLabelStyles
  @property({ type: Boolean }) optional = false

  render() {
    return html`
      <label>
        <slot></slot>
        ${renderOptionalText(this.optional)}
      </label>
    `
  }
}
