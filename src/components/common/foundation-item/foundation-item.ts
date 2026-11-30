import { LitElement, css, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import { surfaceBaseStyles } from '@/components/common/surface/surface.styles'
import '@/components/common/text/semantics/text-block'
import { resetStyles } from '@/stylesheets/shared.styles'

@customElement('fff-foundation-item')
export class FoundationItem extends LitElement {
  static styles = [
    resetStyles,
    css`
      :host {
        display: block;
      }

      a {
        ${surfaceBaseStyles};
        --surface-height: 100%;
        --surface-border-radius: var(--border-radius-large);
        --surface-shadow: var(--material-elevated-shadow);
        --foundation-item-transform: none;

        transform: var(--foundation-item-transform);
        transition: box-shadow var(--transition-duration) var(--transition-easing),
          transform var(--transition-duration) var(--transition-easing);
      }

      a:hover {
        --foundation-item-transform: var(--interaction-hover-translate-y);
      }

      a:focus-visible {
        outline: var(--interaction-focus-outline);
        outline-offset: 2px;
      }
    `,
  ]
  @property({ type: String }) href = ''
  @property({ type: String }) heading = ''
  @property({ type: String }) description = ''

  render() {
    return html`
      <a href=${this.href}>
        <fff-text-block
          level="3"
          heading=${this.heading}
          description=${this.description}
        ></fff-text-block>
      </a>
    `
  }
}
