import { css } from 'lit'
import { customElement } from 'lit/decorators.js'

import { ICON_NAMES } from '@/components/common/icon/icon-names'
import {
  iconButtonBaseStyles,
  iconButtonVariantSkin,
} from '@/components/common/icon-button/icon-button.styles'
import { iconActionElement } from '@/components/common/icon-button/icon-button.utils'
import { resetStyles } from '@/stylesheets/shared.styles'

@customElement('fff-share-button')
export class ShareButton extends iconActionElement({
  event: 'share',
  icon: ICON_NAMES.SHARE,
  ariaLabel: '공유',
}) {
  static styles = [
    resetStyles,
    iconButtonBaseStyles,
    css`
      :host {
        ${iconButtonVariantSkin('tertiary')}
      }
    `,
  ]
}
