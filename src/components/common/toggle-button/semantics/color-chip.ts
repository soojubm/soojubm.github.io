import { LitElement, css, html, nothing } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { styleMap } from 'lit/directives/style-map.js'

import { withTogglePressed } from '@/components/common/button/button.utils'
import { disabledStyles, focusRingStyles, resetStyles } from '@/stylesheets/shared.styles'

@customElement('fff-color-chip')
export class ColorChip extends withTogglePressed(LitElement) {
  static styles = [
    resetStyles,
    css`
      :host {
        display: inline-flex;
      }

      button {
        display: inline-flex;
        align-items: center;
        gap: var(--space-3);
        border-radius: var(--border-radius-full);
      }

      button:focus-visible {
        ${focusRingStyles};
      }

      button:disabled {
        ${disabledStyles};
      }

      .swatch {
        flex-shrink: 0;
        width: var(--size-32);
        height: var(--size-32);
        border: var(--border);
        border-radius: var(--border-radius-full);
      }

      /* 레이블을 눌러도 같은 칩이므로 hover 표시는 버튼 전체가 아니라 색 원에 둔다. */
      button:hover:not(:disabled, [aria-pressed='true']) .swatch {
        border-color: var(--border-base-color);
      }

      /* radio처럼 안쪽에 배경색 링을 둘러 칠한 색과 선택 테두리 사이를 띄운다. */
      button[aria-pressed='true'] .swatch {
        border-color: var(--interaction-selected-border-color);
        box-shadow: 0 0 0 calc(var(--size-32) / 16) var(--background-base-color) inset;
      }
    `,
  ]
  @property({ type: String }) color = ''
  @property({ type: String, attribute: 'aria-label' }) ariaLabel = ''

  render() {
    return html`
      <button
        type="button"
        aria-pressed=${this.pressed ? 'true' : 'false'}
        aria-label=${this.ariaLabel || nothing}
        ?disabled=${this.disabled}
        @click=${this.handleToggleClick}
      >
        <span class="swatch" style=${styleMap({ backgroundColor: this.color })}></span>
        <slot></slot>
      </button>
    `
  }
}
