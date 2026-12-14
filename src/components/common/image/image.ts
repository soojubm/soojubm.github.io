import { LitElement, html, css, nothing, unsafeCSS } from 'lit'
import { customElement, property, state } from 'lit/decorators.js'

import '@/components/common/text/semantics/caption'
import { focusRingStyles, resetStyles } from '@/stylesheets/shared.styles'
import { buildAttributeRules, type AttributeTokens } from '@/utils'

export type ImageRatio = '1:1' | '16:9' | '4:3' | 'full'
export type ImageLoading = 'eager' | 'lazy'
export type ImageFetchPriority = 'high' | 'low' | 'auto'

const imageRatioTokens: AttributeTokens<Exclude<ImageRatio, '16:9'>> = {
  '1:1': { 'aspect-ratio': '1 / 1' },
  '4:3': { 'aspect-ratio': '4 / 3' },
  full: { 'aspect-ratio': 'auto' },
}

@customElement('fff-image')
export class Image extends LitElement {
  static styles = [
    resetStyles,
    css`
      :host {
        display: block;
        width: 100%;
        --image-border: var(--border-transparent);
        --image-border-radius: var(--border-radius);
        --image-empty-background-color: var(--background-subtle-color);
      }

      figure {
        display: flex;
        flex-direction: column;
        gap: var(--space-2);
        width: 100%;
      }
      img {
        height: 100%;
        object-fit: cover;
      }

      a:hover .image-wrapper {
        --image-border: var(--border);
      }

      .image-wrapper {
        width: 100%;
        position: relative;
        aspect-ratio: 16 / 9;
        border: var(--image-border);
        border-radius: var(--image-border-radius);
        box-sizing: border-box;
        background-color: var(--image-empty-background-color);
        overflow: hidden;
      }

      ${unsafeCSS(buildAttributeRules('ratio', imageRatioTokens, '.image-wrapper'))}

      :host([ratio='full']) img {
        height: auto;
      }

      a {
        display: block;
        width: 100%;
        /* 포커스 링이 이미지의 둥근 모서리를 따라가게 한다. */
        border-radius: var(--image-border-radius);
        transition: all var(--transition-duration) var(--transition-easing);
      }

      a:focus-visible {
        ${focusRingStyles};
      }
    `,
  ]
  @property({ type: String }) src = ''
  @property({ type: String }) alt = ''
  @property({ type: String, reflect: true }) ratio: ImageRatio = '16:9'
  @property({ type: String }) loading: ImageLoading = 'lazy'
  @property({ type: String, attribute: 'fetchpriority' }) fetchPriority: ImageFetchPriority = 'auto'
  @property({ type: String }) href = ''
  /** 출처나 촬영 정보처럼 이미지를 보조하는 짧은 설명. 본문으로 읽을 텍스트는 넣지 않는다. */
  @property({ type: String }) caption = ''
  @state() private hasError = false
  private fallbackImage =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Crect width='300' height='300' fill='%23e0e0e0'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='14' fill='%23999'%3ENo Image%3C/text%3E%3C/svg%3E"

  render() {
    return html`
      <figure>${this.renderImage()} ${this.renderCaption()}</figure>
    `
  }

  private renderImage() {
    const displaySrc = this.hasError ? this.fallbackImage : this.src || this.fallbackImage
    const image = html`
      <div class="image-wrapper">
        <img
          src=${displaySrc}
          alt=${this.alt}
          loading=${this.loading}
          decoding="async"
          fetchpriority=${this.fetchPriority}
          @error=${this.handleImageError}
        />
      </div>
    `

    if (this.href) {
      return html`
        <a href=${this.href}>${image}</a>
      `
    }

    return image
  }

  private renderCaption() {
    if (!this.caption) return nothing

    // figcaption은 figure의 자식일 때만 캡션으로 매핑된다. fff-caption의 shadow 안쪽에서는
    // 평탄화 트리상 figure의 자손이 되어버리므로, 같은 shadow root에서 직접 세운다.
    return html`
      <figcaption><fff-caption>${this.caption}</fff-caption></figcaption>
    `
  }

  private handleImageError() {
    this.hasError = true
  }
}
