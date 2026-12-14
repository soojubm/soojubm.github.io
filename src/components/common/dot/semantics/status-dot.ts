import { LitElement, css, unsafeCSS } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import { dotStyles } from '@/components/common/dot/dot.styles'
import { buildAttributeRules } from '@/utils'

// 작은 점 하나로 상태를 알려야 해서, 배경용 tone이 아니라 진한 색을 쓴다.
const statusDotColors = {
  live: 'var(--background-danger-color)',
  online: 'var(--background-success-color)',
  new: 'var(--accent-color)',
  unread: 'var(--background-info-color)',
} as const

export type StatusDotVariant = keyof typeof statusDotColors

/** variant가 곧 의미이므로 읽히는 이름도 함께 갖는다. */
const statusDotLabels: Record<StatusDotVariant, string> = {
  live: '실시간',
  online: '접속 중',
  new: '새 항목',
  unread: '읽지 않음',
}

const variantTokens = Object.fromEntries(
  Object.entries(statusDotColors).map(([variant, color]) => [
    variant,
    { '--dot-background-color': color },
  ]),
)

@customElement('fff-status-dot')
export class StatusDot extends LitElement {
  static styles = css`
    :host {
      ${dotStyles}
    }

    ${unsafeCSS(buildAttributeRules('variant', variantTokens))}
  `
  @property({ type: String, reflect: true, useDefault: true }) variant: StatusDotVariant = 'online'
  @property({ type: String, attribute: 'aria-label', reflect: true }) ariaLabel = ''

  connectedCallback() {
    super.connectedCallback()
    this.setAttribute('role', 'img')
  }

  willUpdate() {
    if (this.ariaLabel) return

    this.ariaLabel = statusDotLabels[this.variant]
  }
}
