import { LitElement, css, html, nothing, unsafeCSS } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import '@/components/common/text/text'
import { buildAttributeRules, type AttributeTokens } from '@/utils'

export type SpinnerVariant = 'element' | 'section'

const spinnerVariantTokens: AttributeTokens<Exclude<SpinnerVariant, 'element'>> = {
  section: {
    '--spinner-width': 'var(--size-32)',
    '--spinner-height': 'var(--size-32)',
    '--spinner-track-color': 'var(--border-base-color)',
    '--spinner-indicator-color': 'var(--primary-color)',
    'flex-direction': 'column',
  },
}

@customElement('fff-spinner')
export class Spinner extends LitElement {
  static styles = css`
    :host {
      --spinner-width: 1em;
      --spinner-height: 1em;
      --spinner-track-color: transparent;
      --spinner-indicator-color: currentColor;

      display: inline-flex;
      align-items: center;
      gap: var(--space-2);
    }

    ${unsafeCSS(buildAttributeRules('variant', spinnerVariantTokens))}

    .spinner {
      width: var(--spinner-width);
      height: var(--spinner-height);
      flex-shrink: 0;
      border: calc(var(--border-width) * 2) solid var(--spinner-track-color);
      border-top-color: var(--spinner-indicator-color);
      border-radius: 50%;
      box-sizing: border-box;
      animation: spin var(--transition-duration-loop) linear infinite;
    }

    .label {
      font-size: var(--font-size-14);
      color: var(--foreground-subtle-color);
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }
  `
  @property({ type: String, reflect: true }) variant: SpinnerVariant = 'element'
  @property({ type: String }) label?: string = '로딩 중'

  render() {
    return html`
      <span class="spinner" role="status" aria-label=${this.label}></span>
      ${this.renderLabel()}
    `
  }

  private renderLabel() {
    if (this.variant !== 'section') return nothing

    return html`
      <fff-text class="label" aria-hidden="true">${this.label}</fff-text>
    `
  }
}
