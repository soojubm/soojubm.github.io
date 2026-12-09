import { LitElement, css, html, unsafeCSS } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import { ICON_NAMES } from '@/components/common'
import '@/components/common'
import { buildAttributeRules, type AttributeTokens } from '@/utils'

export type ReviewSummaryLayout = 'inline' | 'stacked'

const reviewSummaryLayoutTokens: AttributeTokens<ReviewSummaryLayout> = {
  inline: { 'flex-direction': 'row' },
  stacked: { 'flex-direction': 'column' },
}

@customElement('fff-review-summary')
export class ReviewSummary extends LitElement {
  static styles = css`
    :host {
      display: flex;
      align-items: center;
      gap: var(--space-2);
    }

    ${unsafeCSS(buildAttributeRules('layout', reviewSummaryLayoutTokens))}

    .score {
      display: flex;
      align-items: center;
      gap: var(--space-2);
    }

    .stars {
      display: flex;
      gap: var(--space-1);
      color: var(--accent-color);
    }
  `
  @property({ type: Number }) rating = 0
  @property({ type: Number, attribute: 'review-count' }) reviewCount = 0
  // stacked는 리뷰 수를 점수 아래 줄에 둔다.
  @property({ type: String, reflect: true }) layout: ReviewSummaryLayout = 'inline'

  render() {
    const rating = Math.min(5, Math.max(0, this.rating))
    const filledStars = Math.round(rating)

    return html`
      <div class="score">
        <div class="stars" role="img" aria-label="5점 만점에 ${rating}점">
          ${Array.from(
            { length: 5 },
            (_, index) => html`
              <fff-icon
                name=${index < filledStars ? ICON_NAMES.FAVORITE_SELECTED : ICON_NAMES.FAVORITE}
              ></fff-icon>
            `,
          )}
        </div>
        <fff-text weight="bold">${rating.toFixed(1)}</fff-text>
      </div>
      <fff-text>리뷰 ${this.reviewCount.toLocaleString('ko-KR')}개</fff-text>
    `
  }
}
