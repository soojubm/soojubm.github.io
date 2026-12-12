import { LitElement, css, html, nothing } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { ifDefined } from 'lit/directives/if-defined.js'

import type { AriaBoolean, AriaHasPopup, AriaIdRef } from '@/types'

import { focusRingStyles } from '@/stylesheets/shared.styles'
import '@/components/common'

export type PortfolioItemLayout = 'grid' | 'list'

@customElement('fff-portfolio-item')
export class PortfolioItem extends LitElement {
  static styles = css`
    :host {
      display: flex;
      width: 100%;
      cursor: pointer;
    }

    article {
      --portfolio-item-transform: none;

      display: flex;
      flex-direction: column;
      width: 100%;
      gap: var(--space-2);
      position: relative;
      transform: var(--portfolio-item-transform);
      transition: transform var(--transition-duration) var(--transition-easing);
    }

    article[role='button']:hover {
      --portfolio-item-transform: var(--interaction-hover-translate-y);
    }

    article[role='button']:focus-visible {
      ${focusRingStyles};
    }

    .badge,
    .action {
      position: absolute;
      z-index: var(--material-zindex-elevated);
    }

    .badge {
      top: calc(var(--space-1) * -1);
      left: calc(var(--space-1) * -1);
    }

    .action {
      top: var(--space-2);
      right: var(--space-2);
    }

    .content {
      display: flex;
      flex-direction: column;
      gap: var(--space-1);
    }

    .keyword-tags {
      margin-top: var(--space-2);
    }

    time {
      color: var(--foreground-subtle-color);
      font-size: var(--font-size-12);
      line-height: var(--font-size-12);
    }

    :host([layout='list']) article {
      flex-direction: row;
    }

    :host([layout='list']) fff-image {
      width: 156px;
      flex: none;
    }
  `
  @property({ type: String, reflect: true }) layout: PortfolioItemLayout = 'grid'
  @property({ type: String }) label = ''
  @property({ type: String }) description = ''
  @property({ type: String }) src = ''
  @property({ type: String }) alt = ''
  @property({ type: String }) badge = ''
  @property({ type: String }) datetime = ''
  @property({ type: String, attribute: 'aria-expanded' }) ariaExpanded: AriaBoolean = null
  @property({ type: String, attribute: 'aria-haspopup' }) ariaHasPopup: AriaHasPopup = null
  @property({ type: String, attribute: 'aria-controls' }) ariaControls: AriaIdRef = null
  @property({ attribute: false }) keywords: string[] = []

  render() {
    return html`
      <article
        role=${this.ariaControls ? 'button' : 'article'}
        tabindex=${this.ariaControls ? '0' : '-1'}
        aria-expanded=${ifDefined(this.ariaExpanded ?? undefined)}
        aria-haspopup=${ifDefined(this.ariaHasPopup ?? undefined)}
        aria-controls=${ifDefined(this.ariaControls ?? undefined)}
        @keydown=${this.handleKeyDown}
      >
        ${this.renderBadge()}
        <fff-more-button class="action"></fff-more-button>
        ${this.renderImage()}
        <div class="content">
          ${this.renderLabel()} ${this.renderDescription()} ${this.renderDatetime()}
          ${this.renderKeywords()}
          <slot></slot>
        </div>
      </article>
    `
  }

  private renderBadge() {
    if (!this.badge) return nothing

    return html`
      <fff-accent-tag class="badge">${this.badge}</fff-accent-tag>
    `
  }

  private renderImage() {
    if (!this.src) return nothing

    return html`
      <fff-image src=${this.src} alt=${this.alt}></fff-image>
    `
  }

  private renderLabel() {
    if (!this.label) return nothing

    return html`
      <fff-heading level="4">${this.label}</fff-heading>
    `
  }

  private renderDescription() {
    if (!this.description) return nothing

    return html`
      <fff-caption>${this.description}</fff-caption>
    `
  }

  private renderDatetime() {
    if (!this.datetime) return nothing

    return html`
      <time hidden datetime=${this.datetime}>${this.formattedDatetime}</time>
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

  // 클릭은 컴포넌트까지 올라가 aria-controls가 가리키는 표면이 받는다. 키보드는 네이티브 button처럼 클릭으로 바꿔 보낸다.
  private handleKeyDown(event: KeyboardEvent) {
    if (!this.ariaControls) return
    if (event.key !== 'Enter' && event.key !== ' ') return

    event.preventDefault()
    ;(event.currentTarget as HTMLElement).click()
  }

  private get formattedDatetime() {
    if (!this.datetime) return ''
    return this.datetime.replaceAll('-', '. ')
  }
}
