import { LitElement, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { styleMap } from 'lit/directives/style-map.js'

import { iconStyles, type IconSize } from '@/components/common/icon/icon.styles'
import { resetStyles } from '@/stylesheets/shared.styles'

const ICONIFY_API_URL = 'https://api.iconify.design'
const DEFAULT_ICON_SET = 'pepicons-print'

@customElement('fff-icon')
export class Icon extends LitElement {
  static styles = [resetStyles, iconStyles]
  @property({ type: String }) name = ''
  @property({ type: String, reflect: true }) size: IconSize = 'medium'

  render() {
    return html`
      <i class="icon" style=${styleMap(this.iconStyle)}></i>
    `
  }

  // 이름에 세트가 없으면 Pepicons Print를 쓴다. Pepicons에 없는 브랜드 마크는 `simple-icons:github`처럼 세트를 붙인다.
  private get iconStyle() {
    if (!this.name) return {}

    const [set, name] = this.name.includes(':')
      ? this.name.split(':')
      : [DEFAULT_ICON_SET, this.name]
    const mask = `url("${ICONIFY_API_URL}/${set}/${name}.svg") center / contain no-repeat`

    return { '-webkit-mask': mask, mask }
  }
}
