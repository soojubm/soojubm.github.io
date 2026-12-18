import { LitElement, css } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import type { ButtonVariant } from '@/components/common/button/button'
import type { IconName } from '@/components/common/icon/icon-names'
import type { TooltipPlacement } from '@/components/overlay/tooltip/tooltip'
import type { ComponentSize } from '@/stylesheets/shared.types'
import type { AriaBoolean, AriaCurrent, AriaHasPopup, AriaIdRef } from '@/types'

import {
  iconButtonSelectedStyles,
  iconButtonBaseStyles,
} from '@/components/common/icon-button/icon-button.styles'
import { renderIconButton } from '@/components/common/icon-button/icon-button.utils'
import { resetStyles } from '@/stylesheets/shared.styles'

export type IconButtonVariant = ButtonVariant | 'elevated'
export type IconButtonSize = Extract<ComponentSize, 'small' | 'medium'>

@customElement('fff-icon-button')
export class IconButton extends LitElement {
  static styles = [
    resetStyles,
    iconButtonBaseStyles,
    iconButtonSelectedStyles,
    // 범용 아이콘 버튼은 선택돼도 아이콘이 그대로라 색만으로는 눌린 상태가 약하다. 면도 함께 채운다.
    css`
      :host button[aria-pressed='true'] {
        --icon-button-background-color: var(--interaction-selected-background-color);
      }

      /* 현재 위치는 아래 점 대신 색으로 알린다. 아이콘 버튼은 세로로도 쌓여, 점이 다음 버튼과 겹친다.
         primary는 면 색이 선택 글자색과 같거나 비슷해 아이콘이 묻히므로 뺀다. */
      :host(:not([variant='primary'])) button[aria-current]:not([aria-current='false']) {
        --icon-button-text-color: var(--interaction-selected-foreground-color);
      }
    `,
  ]
  @property({ type: String }) icon?: IconName
  @property({ type: String, reflect: true }) variant: IconButtonVariant = 'secondary'
  @property({ type: Boolean, reflect: true }) destructive = false
  @property({ type: String, reflect: true }) size: IconButtonSize = 'medium'
  @property({ type: String, attribute: 'aria-label' }) ariaLabel = ''
  @property({ type: String, attribute: 'tooltip-placement' })
  tooltipPlacement: TooltipPlacement = 'bottom-start'
  @property({ type: Boolean }) disabled = false
  @property({ type: String, attribute: 'aria-haspopup' }) ariaHasPopup: AriaHasPopup = null
  @property({ type: String, attribute: 'aria-expanded' }) ariaExpanded: AriaBoolean = null
  @property({ type: String, attribute: 'aria-pressed' }) ariaPressed: AriaBoolean = null
  @property({ type: String, attribute: 'aria-controls' }) ariaControls: AriaIdRef = null
  @property({ type: String, attribute: 'aria-current', reflect: true }) ariaCurrent: AriaCurrent =
    null

  render() {
    return renderIconButton({
      icon: this.icon,
      ariaLabel: this.ariaLabel,
      tooltipPlacement: this.tooltipPlacement,
      disabled: this.disabled,
      ariaHasPopup: this.ariaHasPopup,
      ariaExpanded: this.ariaExpanded,
      ariaPressed: this.ariaPressed,
      ariaControls: this.ariaControls,
      ariaCurrent: this.ariaCurrent,
    })
  }
}
