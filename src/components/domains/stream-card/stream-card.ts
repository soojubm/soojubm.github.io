import { LitElement, css, html, nothing } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { ifDefined } from 'lit/directives/if-defined.js'

import {
  hoverSurfaceActiveStyles,
  hoverSurfaceLayerStyles,
  hoverSurfaceStyles,
} from '@/stylesheets/shared.styles'
import '@/components/common'

@customElement('fff-stream-card')
export class StreamCard extends LitElement {
  static styles = css`
    :host {
      display: flex;
      flex-direction: column;
      gap: var(--space-3);
      ${hoverSurfaceStyles};
    }

    :host::before {
      ${hoverSurfaceLayerStyles};
    }

    :host(:hover) {
      ${hoverSurfaceActiveStyles};
    }

    .channel {
      display: flex;
      gap: var(--space-3);
    }

    .detail {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }

    .keyword-tags {
      margin-top: var(--space-1);
    }
  `
  @property({ type: String }) thumbnail = ''
  @property({ type: String }) channel = ''
  @property({ type: String }) heading = ''
  @property({ type: Number, attribute: 'heading-level' }) headingLevel = 4
  @property({ attribute: false }) avatar?: { src?: string }
  @property({ attribute: false }) keywords: string[] = []

  render() {
    return html`
      <fff-image src=${this.thumbnail}></fff-image>
      <div class="channel">
        <fff-user-avatar
          name=${this.channel}
          src=${ifDefined(this.avatar?.src || undefined)}
        ></fff-user-avatar>
        <div class="detail">
          <fff-text color="light">${this.channel}</fff-text>
          <fff-heading level=${this.headingLevel}>${this.heading}</fff-heading>
          ${this.renderKeywords()}
        </div>
      </div>
    `
  }

  private renderKeywords() {
    if (!this.keywords.length) return nothing

    return html`
      <fff-keyword-tag-group
        class="keyword-tags"
        .keywords=${this.keywords}
      ></fff-keyword-tag-group>
    `
  }
}
