import { css, LitElement } from 'lit'
import { customElement, state } from 'lit/decorators.js'

import type { MenuItemGroup } from '@/components/common/menu-item/menu-item-group'

import {
  checkboxCheckedStyles,
  checkboxIndicatorStyles,
  checkboxKeyframes,
  checkboxTokenStyles,
} from '@/components/common/checkbox/checkbox.styles'
import { menuItemHostStyles, menuItemStyles } from '@/components/common/menu-item/menu-item.styles'
import {
  renderMenuItemCheckedRow,
  withMenuItemPresentation,
  withMenuItemToggleState,
} from '@/components/common/menu-item/menu-item.utils'

@customElement('fff-menu-item-checkbox')
export class MenuItemCheckbox extends withMenuItemToggleState(
  withMenuItemPresentation(LitElement),
) {
  static styles = [
    css`
      :host {
        ${menuItemHostStyles}
      }

      div[role] {
        ${menuItemStyles}
      }

      .indicator {
        ${checkboxTokenStyles}
        ${checkboxIndicatorStyles}
      }

      [aria-checked='true'] .indicator {
        ${checkboxCheckedStyles}
      }

      ${checkboxKeyframes}
    `,
  ]
  @state() private rowRole: 'menuitemcheckbox' | 'checkbox' = 'checkbox'

  connectedCallback() {
    super.connectedCallback()
    const group = this.closest<MenuItemGroup>('fff-menu-item-group')
    this.rowRole = group?.role === 'menu' ? 'menuitemcheckbox' : 'checkbox'
  }

  render() {
    return renderMenuItemCheckedRow(this, {
      role: this.rowRole,
      activate: this.activate,
    })
  }
}
