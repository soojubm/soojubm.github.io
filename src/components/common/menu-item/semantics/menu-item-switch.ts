import { css, LitElement } from 'lit'
import { customElement, state } from 'lit/decorators.js'

import type { MenuItemGroup } from '@/components/common/menu-item/menu-item-group'

import { menuItemHostStyles, menuItemStyles } from '@/components/common/menu-item/menu-item.styles'
import {
  renderMenuItemCheckedRow,
  withMenuItemPresentation,
  withMenuItemToggleState,
} from '@/components/common/menu-item/menu-item.utils'
import {
  switchCheckedStyles,
  switchThumbStyles,
  switchTokenStyles,
  switchTrackStyles,
} from '@/components/common/switch/switch.styles'

@customElement('fff-menu-item-switch')
export class MenuItemSwitch extends withMenuItemToggleState(withMenuItemPresentation(LitElement)) {
  static styles = [
    css`
      :host {
        ${menuItemHostStyles}
      }

      div[role] {
        ${menuItemStyles}
      }

      .indicator {
        ${switchTokenStyles}
        position: relative;
        ${switchTrackStyles}
      }

      .indicator::after {
        ${switchThumbStyles}
      }

      [aria-checked='true'] .indicator {
        ${switchCheckedStyles}
      }
    `,
  ]
  @state() private rowRole: 'menuitemcheckbox' | 'switch' = 'switch'

  connectedCallback() {
    super.connectedCallback()
    const group = this.closest<MenuItemGroup>('fff-menu-item-group')
    this.rowRole = group?.role === 'menu' ? 'menuitemcheckbox' : 'switch'
  }

  render() {
    return renderMenuItemCheckedRow(this, {
      role: this.rowRole,
      activate: this.activate,
    })
  }
}
