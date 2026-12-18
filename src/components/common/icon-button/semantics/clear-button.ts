import { LitElement, css } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import { ICON_NAMES } from '@/components/common/icon/icon-names'
import {
  iconButtonSizeSkin,
  iconButtonBaseStyles,
} from '@/components/common/icon-button/icon-button.styles'
import { renderIconButton } from '@/components/common/icon-button/icon-button.utils'
import { resetStyles } from '@/stylesheets/shared.styles'

@customElement('fff-clear-button')
export class ClearButton extends LitElement {
  static styles = [
    resetStyles,
    iconButtonBaseStyles,
    css`
      :host {
        ${iconButtonSizeSkin('small')};
        --icon-button-border-radius: var(--border-radius-full);
      }
    `,
  ]
  @property({ type: String, attribute: 'aria-label' }) ariaLabel = ''

  render() {
    return renderIconButton({
      icon: ICON_NAMES.CLOSE,
      ariaLabel: this.ariaLabel,
      // 입력 필드·썸네일의 오른쪽 끝에 놓이므로 툴팁이 밖으로 넘치지 않게 오른쪽을 맞춘다.
      tooltipPlacement: 'bottom-end',
    })
  }
}
