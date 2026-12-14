import { LitElement, css, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import { postLinkStyles } from '@/components/domains/post/post.styles'
import { resetStyles } from '@/stylesheets/shared.styles'
import '@/components/common'

const postDateFormat = new Intl.DateTimeFormat('ko-KR', { dateStyle: 'long' })

@customElement('fff-post-item')
export class PostItem extends LitElement {
  static styles = [
    resetStyles,
    postLinkStyles,
    css`
      :host {
        display: block;
      }

      .link {
        flex-direction: column;
        gap: var(--space-4);
      }

      .detail {
        display: flex;
        flex-direction: column;
        gap: var(--space-2);
      }
    `,
  ]
  @property({ type: String }) href = ''
  @property({ type: String }) thumbnail = ''
  @property({ type: String }) heading = ''
  @property({ type: String }) category = ''
  @property({ type: String }) datetime = ''
  @property({ type: Number, attribute: 'heading-level' }) headingLevel = 3

  render() {
    const body = html`
      <fff-image src=${this.thumbnail} ratio="1:1"></fff-image>
      <div class="detail">
        <fff-heading level=${this.headingLevel}>${this.heading}</fff-heading>
        <fff-meta-item-group layout="inline">
          <fff-text>${this.category}</fff-text>
          <time datetime=${this.datetime}>
            <fff-text color="light">${this.formattedDatetime}</fff-text>
          </time>
        </fff-meta-item-group>
      </div>
    `

    if (!this.href) {
      return html`
        <div class="link">${body}</div>
      `
    }

    return html`
      <a class="link" href=${this.href}>${body}</a>
    `
  }

  private get formattedDatetime() {
    if (!this.datetime) return ''
    // 날짜만 있는 값은 UTC가 아니라 로컬 자정으로 읽는다.
    return postDateFormat.format(new Date(`${this.datetime}T00:00`))
  }
}
