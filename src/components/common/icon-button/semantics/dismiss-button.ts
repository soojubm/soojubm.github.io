import { css } from 'lit'
import { customElement } from 'lit/decorators.js'

import { ICON_NAMES } from '@/components/common/icon/icon-names'
import {
  iconButtonSizeSkin,
  iconButtonBaseStyles,
} from '@/components/common/icon-button/icon-button.styles'
import { fixedPlacementIconActionElement } from '@/components/common/icon-button/icon-button.utils'
import { resetStyles } from '@/stylesheets/shared.styles'

@customElement('fff-dismiss-button')
export class DismissButton extends fixedPlacementIconActionElement({
  event: 'dismiss',
  icon: ICON_NAMES.DISMISS,
  ariaLabel: '닫기',
  tooltipPlacement: 'bottom-end',
}) {
  static styles = [
    resetStyles,
    iconButtonBaseStyles,
    css`
      :host {
        ${iconButtonSizeSkin('small')}
      }
    `,
  ]
}
