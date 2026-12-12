import { LitElement, css, html, nothing } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import type { Button } from '@/components/common/button/button'
import type { ActionConfig } from '@/types'

import '@/components/common/button/button'
import '@/components/common/button/button-group'
import { emit } from '@/utils'

type FormValue = string | string[] | boolean

type FormControl = HTMLElement & {
  name?: string
  disabled?: boolean
  value?: string
  values?: string[]
  checked?: boolean
  validate?(): boolean
}

// 값은 컨트롤의 change 이벤트가 싣는 키(values·checked·value) 순으로 읽는다.
const getFormValue = (control: FormControl): FormValue | undefined => {
  if (control.values) return control.values
  if (control.checked !== undefined) return control.checked
  return control.value
}

// 검증하는 컨트롤이거나 name으로 값을 내놓는 컨트롤이 폼의 대상이다.
const isFormControl = (element: Element): element is FormControl => {
  if (!element.localName.startsWith('fff-')) return false

  const control = element as FormControl
  return typeof control.validate === 'function' || Boolean(control.name)
}

const isSubmitButton = (node: EventTarget): node is Button =>
  node instanceof HTMLElement &&
  node.localName === 'fff-button' &&
  (node as Button).type === 'submit'

@customElement('fff-form')
export class Form extends LitElement {
  static styles = css`
    :host {
      display: flex;
      flex-direction: column;
      gap: var(--space-4);
    }
  `
  @property({ attribute: false }) primaryAction?: Pick<ActionConfig, 'label' | 'disabled'>

  connectedCallback() {
    super.connectedCallback()
    this.setAttribute('role', 'form')
  }

  render() {
    return html`
      <slot @click=${this.handleSlotClick} @keydown=${this.handleSlotKeydown}></slot>
      ${this.renderPrimaryAction()}
    `
  }

  private renderPrimaryAction() {
    if (!this.primaryAction) return nothing

    return html`
      <fff-button-group stretch>
        <fff-button
          variant="primary"
          size="large"
          type="submit"
          ?disabled=${this.primaryAction.disabled}
          @click=${this.submit}
        >
          ${this.primaryAction.label}
        </fff-button>
      </fff-button-group>
    `
  }

  private handleSlotClick(event: MouseEvent) {
    const submitButton = event.composedPath().find(isSubmitButton)
    if (!submitButton || submitButton.disabled) return

    this.submit()
  }

  // 한글 조합 중 Enter는 글자 확정이라 제출로 다루지 않는다.
  private handleSlotKeydown(event: KeyboardEvent) {
    if (event.key !== 'Enter' || event.isComposing) return

    const [origin] = event.composedPath()
    if (!(origin instanceof HTMLInputElement)) return

    this.submit()
  }

  // 오류를 한꺼번에 보여 주려고 첫 실패에서 멈추지 않고 모든 필드를 검증한다.
  private submit() {
    const controls = [...this.querySelectorAll('*')]
      .filter(isFormControl)
      .filter(control => !control.disabled)
    const invalidControls = controls.filter(control => control.validate?.() === false)
    if (invalidControls.length > 0) {
      invalidControls[0].focus()
      return
    }

    const namedControls = controls.filter(control => control.name)
    const values = Object.fromEntries(
      namedControls.map(control => [control.name, getFormValue(control)]),
    )
    emit(this, 'submit', { values })
  }
}
