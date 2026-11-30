import { LitElement, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import {
  surfaceStyles,
  type SurfaceVariant,
  type SurfaceRadius,
  type SurfaceBleed,
} from '@/components/common/surface/surface.styles'

@customElement('fff-surface')
export class Surface extends LitElement {
  static styles = surfaceStyles
  /** `filled`는 상호작용 가능한 액션이 있는 맥락에서만 사용한다. */
  @property({ type: String, reflect: true }) variant?: SurfaceVariant
  @property({ type: String, reflect: true }) radius?: SurfaceRadius
  /** `narrow`는 좁은 화면에서만 면을 페이지 좌우 여백까지, `full`은 화면 크기와 무관하게 화면 좌우 끝까지 넓힌다. */
  @property({ type: String, reflect: true }) bleed?: SurfaceBleed

  render() {
    return html`
      <slot></slot>
    `
  }
}
