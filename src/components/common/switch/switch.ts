import { LitElement, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { ifDefined } from 'lit/directives/if-defined.js'

import { switchStyles } from '@/components/common/switch/switch.styles'
import { resetStyles } from '@/stylesheets/shared.styles'
import { emit, uniqueId } from '@/utils'

@customElement('fff-switch')
export class Switch extends LitElement {
  static styles = [resetStyles, switchStyles]
  @property({ type: String }) name = ''
  @property({ type: Boolean }) checked = false
  @property({ type: Boolean }) disabled = false
  private inputId = uniqueId('switch')

  render() {
    /* eslint-disable lit-a11y/role-has-required-aria-attrs -- 네이티브 checkbox의 checked가 switch 상태를 전달한다 */
    return html`
      <div>
        <input
          id=${this.inputId}
          name=${ifDefined(this.name || undefined)}
          type="checkbox"
          role="switch"
          .checked=${this.checked}
          ?disabled=${this.disabled}
          @change=${this.handleInputChange}
        />
        <label for=${this.inputId}><slot></slot></label>
      </div>
    `
    /* eslint-enable lit-a11y/role-has-required-aria-attrs */
  }

  private handleInputChange(event: Event) {
    const target = event.target as HTMLInputElement
    this.checked = target.checked
    emit(this, 'change', { checked: this.checked })
  }
}
