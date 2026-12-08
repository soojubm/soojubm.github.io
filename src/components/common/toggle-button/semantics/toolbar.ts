import { LitElement, css, html } from 'lit'
import { customElement, queryAssignedElements } from 'lit/decorators.js'

import type { ToggleButtonGroup } from '@/components/common/toggle-button/toggle-button-group'

import { RovingFocusController } from '@/controllers/roving-focus-controller'

@customElement('fff-toolbar')
export class Toolbar extends LitElement {
  static styles = css`
    :host {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      gap: var(--space-4);
    }
  `
  @queryAssignedElements({ selector: 'fff-toggle-button-group' })
  private groups!: ToggleButtonGroup[]
  private rovingFocus = new RovingFocusController(this, {
    getItems: () => this.groups.flatMap(group => group.items),
  })

  connectedCallback() {
    super.connectedCallback()
    this.setAttribute('role', 'toolbar')
  }

  render() {
    return html`
      <slot @slotchange=${this.handleSlotChange}></slot>
    `
  }

  // 그룹이 버튼을 그린 뒤에 tab stop을 맞춰야 버튼마다 Tab에 걸리지 않는다.
  private async handleSlotChange() {
    await Promise.all(this.groups.map(group => group.updateComplete))
    this.rovingFocus.refresh()
  }
}
