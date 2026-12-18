import { LitElement } from 'lit'
import { customElement } from 'lit/decorators.js'

import { ICON_NAMES } from '@/components/common/icon/icon-names'
import {
  iconButtonElevatedSkinStyles,
  iconButtonBaseStyles,
} from '@/components/common/icon-button/icon-button.styles'
import { renderIconButton } from '@/components/common/icon-button/icon-button.utils'
import { MEDIA_QUERY } from '@/constants'
import { resetStyles } from '@/stylesheets/shared.styles'

@customElement('fff-to-top-button')
export class ToTopButton extends LitElement {
  static styles = [resetStyles, iconButtonBaseStyles, iconButtonElevatedSkinStyles]

  render() {
    return renderIconButton({
      icon: ICON_NAMES.SCROLL_TOP,
      ariaLabel: '맨 위로',
      onClick: this.handleClick,
    })
  }

  private handleClick() {
    const reduceMotion = matchMedia(MEDIA_QUERY.reducedMotion).matches
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  }
}
