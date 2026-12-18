import { LitElement } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import type { AriaBoolean, AriaHasPopup, AriaIdRef } from '@/types'

import { ICON_NAMES } from '@/components/common/icon/icon-names'
import {
  iconButtonElevatedSkinStyles,
  iconButtonBaseStyles,
} from '@/components/common/icon-button/icon-button.styles'
import { renderIconButton } from '@/components/common/icon-button/icon-button.utils'
import { resetStyles } from '@/stylesheets/shared.styles'

@customElement('fff-more-button')
export class MoreButton extends LitElement {
  static styles = [resetStyles, iconButtonBaseStyles, iconButtonElevatedSkinStyles]
  @property({ type: String, attribute: 'aria-label' }) ariaLabel = '더보기'
  @property({ type: String, attribute: 'aria-expanded' }) ariaExpanded: AriaBoolean = 'false'
  @property({ type: String, attribute: 'aria-controls' }) ariaControls: AriaIdRef = null
  @property({ type: String, attribute: 'aria-haspopup' }) ariaHasPopup: AriaHasPopup = 'menu'
  @property({ type: Boolean }) disabled = false

  render() {
    return renderIconButton({
      icon: ICON_NAMES.MORE_ACTIONS,
      ariaLabel: this.ariaLabel,
      tooltipPlacement: 'bottom-end',
      disabled: this.disabled,
      ariaHasPopup: this.ariaHasPopup,
      ariaExpanded: this.ariaExpanded,
      ariaControls: this.ariaControls,
    })
  }
}
