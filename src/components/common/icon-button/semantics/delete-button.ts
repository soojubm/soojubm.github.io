import { customElement } from 'lit/decorators.js'

import { ICON_NAMES } from '@/components/common/icon/icon-names'
import { iconButtonBaseStyles } from '@/components/common/icon-button/icon-button.styles'
import { iconActionElement } from '@/components/common/icon-button/icon-button.utils'
import { resetStyles } from '@/stylesheets/shared.styles'

@customElement('fff-delete-button')
export class DeleteButton extends iconActionElement({
  event: 'delete',
  icon: ICON_NAMES.DELETE,
  ariaLabel: '삭제',
}) {
  static styles = [resetStyles, iconButtonBaseStyles]

  // 스킨은 iconButtonBaseStyles의 destructive primary 규칙이 맡으므로 같은 속성으로 알린다.
  override connectedCallback() {
    super.connectedCallback()
    this.setAttribute('variant', 'primary')
    this.setAttribute('destructive', '')
  }

  // 파괴적 행동이라 확인을 거친 뒤에만 알린다.
  override handleActionClick() {
    if (!window.confirm('정말 삭제하시겠어요?')) return

    super.handleActionClick()
  }
}
