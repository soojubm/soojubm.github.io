import { customElement } from 'lit/decorators.js'

import { ICON_NAMES } from '@/components/common/icon/icon-names'
import { fixedPlacementIconActionElement } from '@/components/common/icon-button/icon-button.utils'

@customElement('fff-close-button')
export class CloseButton extends fixedPlacementIconActionElement({
  event: 'close',
  icon: ICON_NAMES.CLOSE,
  ariaLabel: '닫기',
  tooltipPlacement: 'bottom-end',
}) {}
