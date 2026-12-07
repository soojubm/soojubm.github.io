import { LitElement, css, html, nothing } from 'lit'
import { customElement, property, state } from 'lit/decorators.js'
import { ifDefined } from 'lit/directives/if-defined.js'

import { ICON_NAMES } from '@/components/common/icon/icon-names'
import { visuallyHiddenStyles, resetStyles, focusRingStyles } from '@/stylesheets/shared.styles'
import { emit } from '@/utils'
import '@/components/common/icon/icon'
import '@/components/common/text/semantics/caption'
import '@/components/common/text/text'

@customElement('fff-drop-area')
export class DropArea extends LitElement {
  static styles = [
    resetStyles,
    css`
      :host {
        display: flex;
        flex-direction: column;
        gap: var(--space-1);
        text-align: center;
      }

      label {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: var(--space-1);
        padding: var(--space-6);
        border: var(--border-width) dashed var(--border-base-color);
        border-radius: var(--border-radius);
        background-color: var(--background-subtle-color);
        cursor: pointer;
      }

      label:has(input:focus-visible) {
        ${focusRingStyles};
      }

      :host([dragging]) label {
        border-color: var(--primary-color);
        background-color: var(--primary-subtle-color);
      }

      input {
        ${visuallyHiddenStyles};
      }
    `,
  ]
  @property({ type: String }) label = '파일을 끌어다 놓거나 눌러서 선택하세요'
  @property({ type: String }) description?: string
  @property({ type: String }) accept = ''
  @property({ type: Boolean }) multiple = false
  /** @internal 끌고 있는 파일이 영역 위에 있는지 */
  @property({ type: Boolean, reflect: true }) dragging = false
  @state() private error = ''

  render() {
    return html`
      <label>
        <fff-icon name=${ICON_NAMES.ADD_CIRCLE}></fff-icon>
        <fff-text as="span" size="14" weight="medium">${this.label}</fff-text>
        ${this.description
          ? html`
              <fff-caption>${this.description}</fff-caption>
            `
          : nothing}
        <input
          type="file"
          accept=${ifDefined(this.accept || undefined)}
          ?multiple=${this.multiple}
          @change=${this.handleFilesChange}
        />
      </label>
      ${this.renderError()}
    `
  }

  private renderError() {
    if (!this.error) return nothing

    return html`
      <fff-text as="span" size="12" weight="medium" color="danger" role="alert">
        ${this.error}
      </fff-text>
    `
  }

  constructor() {
    super()
    // 영역 전체가 놓는 자리이므로 host에서 받는다.
    this.addEventListener('dragenter', this.handleDragOver)
    this.addEventListener('dragover', this.handleDragOver)
    this.addEventListener('dragleave', this.handleDragLeave)
    this.addEventListener('drop', this.handleDrop)
  }

  private handleDragOver = (event: DragEvent) => {
    if (!event.dataTransfer?.types.includes('Files')) return

    // 기본 동작을 막아야 drop이 발생하고, 브라우저가 파일을 열지 않는다.
    event.preventDefault()
    this.dragging = true
  }
  private handleDragLeave = (event: DragEvent) => {
    // 영역 안의 자식 사이를 옮길 때도 dragleave가 난다.
    if (this.contains(event.relatedTarget as Node | null)) return

    this.dragging = false
  }
  private handleDrop = (event: DragEvent) => {
    this.dragging = false
    const files = Array.from(event.dataTransfer?.files ?? [])
    if (!files.length) return

    event.preventDefault()
    this.receiveFiles(files)
  }

  private handleFilesChange(event: Event) {
    const input = event.target as HTMLInputElement
    this.receiveFiles(Array.from(input.files ?? []))
    // 비워야 같은 파일을 다시 골라도 change가 난다.
    input.value = ''
  }

  // 끌어다 놓은 파일은 input의 accept를 거치지 않으므로 여기서 거른다.
  private receiveFiles(files: File[]) {
    const accepted = files.filter(file => this.isAccepted(file))
    const rejected = files.filter(file => !this.isAccepted(file))
    const rejectedNames = rejected.map(file => file.name).join(', ')
    this.error = rejected.length ? `올릴 수 없는 형식입니다: ${rejectedNames}` : ''
    if (!accepted.length) return

    emit(this, 'change', { files: this.multiple ? accepted : accepted.slice(0, 1) })
  }

  private isAccepted(file: File) {
    const rules = this.accept
      .split(',')
      .map(rule => rule.trim().toLowerCase())
      .filter(Boolean)
    if (!rules.length) return true

    return rules.some(rule => {
      if (rule.startsWith('.')) return file.name.toLowerCase().endsWith(rule)
      if (rule.endsWith('/*')) return file.type.startsWith(rule.slice(0, -1))
      return file.type === rule
    })
  }
}
