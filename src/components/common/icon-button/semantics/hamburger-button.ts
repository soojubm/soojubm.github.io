import { LitElement, css } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import type { AriaBoolean, AriaIdRef } from '@/types'

import { ICON_NAMES } from '@/components/common/icon/icon-names'
import {
  iconButtonBaseStyles,
  iconButtonVariantSkin,
} from '@/components/common/icon-button/icon-button.styles'
import { renderIconButton } from '@/components/common/icon-button/icon-button.utils'
import { resetStyles } from '@/stylesheets/shared.styles'

@customElement('fff-hamburger-button')
export class HamburgerButton extends LitElement {
  static styles = [
    resetStyles,
    iconButtonBaseStyles,
    css`
      :host {
        ${iconButtonVariantSkin('tertiary')}
      }
    `,
  ]
  @property({ type: String, attribute: 'aria-label' }) ariaLabel = '전체 메뉴'
  @property({ type: String, attribute: 'aria-expanded' }) ariaExpanded: AriaBoolean = 'false'
  @property({ type: String, attribute: 'aria-controls' }) ariaControls: AriaIdRef = null

  render() {
    return renderIconButton({
      icon: ICON_NAMES.MENU,
      ariaLabel: this.ariaLabel,
      ariaExpanded: this.ariaExpanded,
      ariaControls: this.ariaControls,
    })
  }
}
