import { LitElement, css, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import '@/components/overlay/backdrop/backdrop'
import '@/components/overlay/sheet/sheet-body'
import '@/components/overlay/sheet/sheet-footer'
import '@/components/common'
import type { ActionConfig, AriaBoolean } from '@/types'

import { sheetPositionStyles, overlaySurfaceStyles } from '@/components/overlay/overlay.styles'
import { SheetController } from '@/controllers/sheet-controller'
import { withOpenState } from '@/utils/open-state'

@customElement('fff-dialog')
export class Dialog extends withOpenState(LitElement) {
  static styles = [
    overlaySurfaceStyles,
    sheetPositionStyles,
    css`
      :host {
        --overlay-panel-min-width: var(--layout-width-narrow);
        --overlay-panel-max-width: var(--layout-width-narrow);
      }
    `,
  ]
  @property({ type: String, attribute: 'aria-modal', reflect: true }) ariaModal: AriaBoolean =
    'true'
  @property({ type: String }) heading = ''
  @property({ type: String }) description = ''
  @property({ attribute: false }) primaryAction?: ActionConfig
  @property({ attribute: false }) secondaryAction?: ActionConfig
  private sheet = new SheetController(this, {
    // 확인이 필요한 작업에 쓰므로 의도가 불분명한 배경 클릭으로는 닫지 않는다.
    // ESC는 키보드 사용자의 탈출 수단으로 남기되, 어느 액션도 실행하지 않고 닫기만 한다.
    // 보조 액션이 파괴적인 쪽(예: 나가기)일 수 있어 취소로 간주하지 않기 때문이다.
    closeOnBackdrop: false,
  })

  connectedCallback() {
    super.connectedCallback()
    this.setAttribute('role', 'alertdialog')
  }

  // 제목이 shadow 안에 있어 aria-labelledby가 닿지 않으므로 이름을 host에 옮긴다.
  protected willUpdate(changed: Map<string, unknown>) {
    if (!changed.has('heading')) return

    if (this.heading) {
      this.setAttribute('aria-label', this.heading)
      return
    }

    // 처음부터 제목이 없으면 사용하는 쪽이 준 aria-label을 그대로 둔다.
    if (changed.get('heading')) this.removeAttribute('aria-label')
  }

  render() {
    return html`
      <fff-backdrop></fff-backdrop>
      <div class="panel" ?open=${this.open}>
        <fff-sheet-body>
          <fff-status-message
            heading=${this.heading}
            message=${this.description}
          ></fff-status-message>
          <slot></slot>
        </fff-sheet-body>
        <fff-sheet-footer
          .primaryAction=${this.primaryAction}
          .secondaryAction=${this.secondaryAction}
        ></fff-sheet-footer>
      </div>
    `
  }
}
