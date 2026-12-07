import { LitElement, html, nothing } from 'lit'
import { customElement, property, query } from 'lit/decorators.js'

import type { ActionConfig, AriaBoolean } from '@/types'

import {
  sheetPositionStyles,
  overlaySurfaceStyles,
  sheetDragHandleStyles,
  type ViewportPlacementType,
} from '@/components/overlay/overlay.styles'
import '@/components/overlay/backdrop/backdrop'
import '@/components/overlay/sheet/sheet-header'
import '@/components/overlay/sheet/sheet-body'
import '@/components/overlay/sheet/sheet-footer'
import { SheetController } from '@/controllers/sheet-controller'
import { withOpenState } from '@/utils/open-state'

export type SheetPlacement = ViewportPlacementType
export type SheetWidth = 'small' | 'large'

// 드래그로 내린 거리가 패널 높이의 이 비율을 넘으면 닫힘으로 판정한다.
const DRAG_CLOSE_THRESHOLD_RATIO = 0.25

@customElement('fff-sheet')
export class Sheet extends withOpenState(LitElement) {
  static styles = [overlaySurfaceStyles, sheetPositionStyles, sheetDragHandleStyles]
  @property({ type: String, attribute: 'aria-modal', reflect: true }) ariaModal: AriaBoolean =
    'true'
  @property({ type: String, reflect: true }) placement: SheetPlacement = 'bottom'
  @property({ type: String, reflect: true }) width: SheetWidth = 'small'
  @property({ type: String }) height?: string
  @property({ type: String }) heading?: string
  @property({ attribute: false }) primaryAction?: ActionConfig
  @property({ attribute: false }) secondaryAction?: ActionConfig
  @property({ type: Boolean, reflect: true, attribute: 'full-width' }) fullWidth = false
  @query('.panel') private sheetEl!: HTMLElement
  private dragging = false
  private dragStartY = 0
  private sheet = new SheetController(this, {
    // 시트는 닫아도 잃는 것이 없는 내용을 담으므로 배경 클릭으로도 닫힌다.
    closeOnBackdrop: true,
  })

  connectedCallback() {
    super.connectedCallback()
    this.setAttribute('role', 'dialog')
  }

  render() {
    return html`
      <fff-backdrop></fff-backdrop>
      <aside class="panel" ?open=${this.open}>
        ${this.renderDragHandle()} ${this.renderHeader()}
        <fff-sheet-body><slot></slot></fff-sheet-body>
        ${this.renderFooter()}
      </aside>
    `
  }

  private renderDragHandle() {
    if (this.placement !== 'bottom') return nothing

    return html`
      <div
        class="drag-handle"
        aria-hidden="true"
        @pointerdown=${this.handleDragStart}
        @pointermove=${this.handleDragMove}
        @pointerup=${this.handleDragEnd}
        @pointercancel=${this.handleDragEnd}
      ></div>
    `
  }

  // 빈 제목도 닫기 버튼은 필요하므로, heading을 아예 주지 않은 sheet만 header를 뺀다.
  private renderHeader() {
    if (this.heading === undefined) return nothing

    return html`
      <fff-sheet-header heading=${this.heading} @close=${this.handleHeaderClose}></fff-sheet-header>
    `
  }

  private renderFooter() {
    if (!this.primaryAction && !this.secondaryAction) return nothing

    return html`
      <fff-sheet-footer
        .primaryAction=${this.primaryAction}
        .secondaryAction=${this.secondaryAction}
      ></fff-sheet-footer>
    `
  }

  private handleHeaderClose = (e: Event) => {
    e.stopPropagation()
    this.close()
  }
  private handleDragStart = (e: PointerEvent) => {
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    this.dragging = true
    this.dragStartY = e.clientY
    this.sheetEl.style.transition = 'none'
  }
  private handleDragMove = (e: PointerEvent) => {
    if (!this.dragging) return

    const deltaY = Math.max(0, e.clientY - this.dragStartY)
    this.sheetEl.style.transform = `translateY(${deltaY}px)`
  }
  private handleDragEnd = (e: PointerEvent) => {
    if (!this.dragging) return
    this.dragging = false

    const deltaY = Math.max(0, e.clientY - this.dragStartY)
    this.sheetEl.style.transition = ''
    this.sheetEl.style.transform = ''

    if (deltaY > this.sheetEl.offsetHeight * DRAG_CLOSE_THRESHOLD_RATIO) this.close()
  }

  protected updated(changedProperties: Map<string, unknown>) {
    if (changedProperties.has('height')) this.syncHeight()
  }

  // 임의 값이라 나열할 수 없고 host가 소비하므로 host에 직접 주입한다.
  private syncHeight() {
    if (!this.height) {
      this.style.removeProperty('--overlay-panel-height')
      return
    }

    this.style.setProperty('--overlay-panel-height', this.height)
  }
}
