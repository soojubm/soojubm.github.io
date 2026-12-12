import { css, LitElement } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import { menuItemHostStyles, menuItemStyles } from '@/components/common/menu-item/menu-item.styles'
import {
  renderMenuItemCheckedRow,
  withMenuItemPresentation,
} from '@/components/common/menu-item/menu-item.utils'
import {
  radioCheckedStyles,
  radioIndicatorStyles,
  radioKeyframes,
  radioTokenStyles,
} from '@/components/common/radio/radio.styles'
import { emit } from '@/utils'

@customElement('fff-menu-item-radio')
export class MenuItemRadio extends withMenuItemPresentation(LitElement) {
  static styles = [
    css`
      :host {
        ${menuItemHostStyles}
      }

      div[role] {
        ${menuItemStyles}
      }

      .indicator {
        ${radioTokenStyles}
        ${radioIndicatorStyles}
      }

      [aria-checked='true'] .indicator {
        ${radioCheckedStyles}
      }

      ${radioKeyframes}
    `,
  ]
  @property({ type: Boolean }) disabled = false
  @property({ type: Boolean }) checked = false
  @property({ type: String }) value = ''
  @property({ type: String }) name = ''

  // menu 밖(radiogroup)에서 쓰이므로 menuitemradio가 아니라 radio로 둔다.
  render() {
    return renderMenuItemCheckedRow(this, {
      role: 'radio',
      activate: this.activate,
    })
  }

  private activate = () => {
    if (this.disabled) return
    if (this.checked) return
    this.checked = true
    emit(this, 'change', { checked: this.checked })
  }
}
