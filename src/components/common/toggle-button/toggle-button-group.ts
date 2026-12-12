import { LitElement, css, html, nothing } from 'lit'
import { customElement, property, queryAll } from 'lit/decorators.js'
import { repeat } from 'lit/directives/repeat.js'

import type { IconName } from '@/components/common/icon/icon-names'
import type { OptionItem } from '@/types'

import { buttonBaseStyles, buttonSelectedStyles } from '@/components/common/button/button.styles'
import { type Orientation } from '@/controllers/roving-focus'
import { RovingFocusController } from '@/controllers/roving-focus-controller'
import { SingleSelection } from '@/controllers/single-selection'
import { resetStyles } from '@/stylesheets/shared.styles'
import { emit } from '@/utils'
import '@/components/common/icon/icon'
import '@/components/common/input/semantics/textfield-label'

@customElement('fff-toggle-button-group')
export class ToggleButtonGroup extends LitElement {
  static styles = [
    resetStyles,
    buttonBaseStyles,
    buttonSelectedStyles,
    css`
      :host {
        display: inline-flex;
        flex-direction: column;
        gap: var(--space-1);
      }

      button {
        border-radius: 0;
      }

      button:first-child {
        border-start-start-radius: var(--button-border-radius);
        border-end-start-radius: var(--button-border-radius);
      }

      button:last-child {
        border-start-end-radius: var(--button-border-radius);
        border-end-end-radius: var(--button-border-radius);
      }

      :host([stretch]) {
        display: flex;
      }

      [role='group'] {
        display: flex;
      }

      :host([stretch]) button {
        flex: 1;
      }
    `,
  ]
  @property({ attribute: false }) options: OptionItem[] = []
  @property({ type: String }) value = ''
  @property({ type: Boolean, reflect: true }) stretch = false
  // 아이콘만 보일 때 label을 보이는 텍스트 대신 버튼의 접근성 이름으로 쓴다.
  @property({ type: Boolean, attribute: 'hidden-label' }) hiddenLabel = false
  @property({ type: String }) orientation: Orientation = 'horizontal'
  @property({ type: String }) label = ''
  @property({ type: Boolean, attribute: 'hide-label' }) hideLabel = false
  @property({ type: String, attribute: 'aria-label' }) ariaLabel = ''
  @property({ type: String, attribute: 'aria-description' }) ariaDescription = ''
  @queryAll('button') private buttons!: NodeListOf<HTMLButtonElement>
  private selection = new SingleSelection({
    getValue: () => this.value,
    setValue: value => {
      this.value = value
    },
  })
  private rovingFocus = new RovingFocusController(this, {
    getItems: () => this.items,
    orientation: () => this.orientation,
    getActiveIndex: () => this.options.findIndex(option => this.selection.isOptionSelected(option)),
    // toolbar 안에서는 toolbar가 그룹 경계를 넘어 방향키 이동을 맡는다.
    disabled: () => this.closest('fff-toolbar') !== null,
  })

  render() {
    /* eslint-disable lit-a11y/role-supports-aria-attr -- aria-description은 ARIA 1.3의 전역 attribute인데 규칙 데이터가 아직 모른다 */
    return html`
      ${this.renderLabel()}
      <div
        role="group"
        aria-label=${this.ariaLabel || this.label || nothing}
        aria-description=${this.ariaDescription || nothing}
      >
        ${repeat(
          this.options,
          option => option.value,
          option => this.renderOption(option),
        )}
      </div>
    `
  }

  /** @internal toolbar가 방향키로 옮겨 다닐 항목이다. */
  get items(): HTMLButtonElement[] {
    return Array.from(this.buttons)
  }

  // 이름은 그룹의 aria-label이 전달하므로, 보이는 라벨은 스크린리더가 한 번 더 읽지 않게 가린다.
  private renderLabel() {
    if (!this.label || this.hideLabel) return nothing

    return html`
      <fff-textfield-label aria-hidden="true">${this.label}</fff-textfield-label>
    `
  }

  private renderOption(option: OptionItem) {
    return html`
      <button
        type="button"
        aria-pressed=${this.selection.isOptionSelected(option) ? 'true' : 'false'}
        aria-label=${this.hiddenLabel ? option.label : nothing}
        ?disabled=${option.disabled}
        @click=${() => this.handleOptionClick(option)}
      >
        ${this.renderIcon(option.icon)}${this.hiddenLabel ? nothing : option.label}
      </button>
    `
  }

  private renderIcon(icon?: IconName) {
    if (!icon) return nothing

    return html`
      <fff-icon name=${icon}></fff-icon>
    `
  }

  private handleOptionClick(option: OptionItem) {
    if (option.disabled) return

    this.selection.select(option)
    emit(this, 'change', { value: this.value })
  }
}
