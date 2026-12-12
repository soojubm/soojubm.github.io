import { LitElement, css, html, unsafeCSS } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import '@/components/common/text/text'
import type { TextAs } from '@/components/common/text/text'
import type { TextSize } from '@/components/common/text/text.styles'

import { buildAttributeRules, type AttributeTokens } from '@/utils'

export type HeadingLevel = 1 | 2 | 3 | 4 | 5

/** level(1–5)별 의미 단계(h1–h5)와 페어링하는 타입 스케일 크기 */
const LEVEL_TEXT: Record<HeadingLevel, { tag: TextAs; size: TextSize }> = {
  1: { tag: 'h1', size: '32' },
  2: { tag: 'h2', size: '24' },
  3: { tag: 'h3', size: '18' },
  4: { tag: 'h4', size: '14' },
  5: { tag: 'h5', size: '12' },
}

// 가장 낮은 단계는 그룹 라벨로 쓰여 본문보다 한 단계 물러난다.
const headingLevelTokens: AttributeTokens<Extract<HeadingLevel, 5>> = {
  5: { color: 'var(--foreground-subtle-color)' },
}

@customElement('fff-heading')
export class Heading extends LitElement {
  static styles = css`
    :host {
      display: block;
    }

    ${unsafeCSS(buildAttributeRules('level', headingLevelTokens))}
  `
  @property({ type: Number, reflect: true }) level: HeadingLevel = 2

  render() {
    const { tag, size } = LEVEL_TEXT[this.level] ?? LEVEL_TEXT[2]
    return html`
      <fff-text as=${tag} size=${size} weight="bold">
        <slot></slot>
      </fff-text>
    `
  }
}
