import { LitElement, css, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import { dotStyles } from '@/components/common/dot/dot.styles'

@customElement('fff-typing-indicator')
export class TypingIndicator extends LitElement {
  static styles = css`
    :host {
      display: inline-flex;
      gap: var(--space-1);
    }

    /* 점의 크기는 dot 기본값을 따르고, 색은 놓인 자리의 글자색을 따른다. */
    span {
      ${dotStyles}
      --dot-background-color: currentColor;

      animation: chatting var(--transition-duration-loop) 0s var(--transition-easing) infinite;
    }

    span:nth-of-type(2) {
      animation-delay: var(--transition-delay-first);
    }
    span:nth-of-type(3) {
      animation-delay: var(--transition-delay-second);
    }

    @media (prefers-reduced-motion: reduce) {
      span {
        animation: none;
      }
    }

    @keyframes chatting {
      0% {
        transform: translateY(0);
      }
      50% {
        transform: translateY(0.125rem);
      }
      100% {
        transform: translateY(0);
      }
    }
  `
  @property({ type: String, attribute: 'aria-label', reflect: true }) ariaLabel = '입력 중'

  connectedCallback() {
    super.connectedCallback()
    this.setAttribute('role', 'status')
  }

  render() {
    return html`
      <span></span>
      <span></span>
      <span></span>
    `
  }
}
