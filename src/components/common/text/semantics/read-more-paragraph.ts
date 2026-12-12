import { LitElement, css, html, nothing } from 'lit'
import { customElement, property, query, state } from 'lit/decorators.js'

import '@/components/common/button/semantics/read-more-button'
import '@/components/common/text/text'
import { DisclosureController } from '@/controllers/disclosure-controller'
import { uniqueId } from '@/utils'
import '@/components/common/text/semantics/paragraph'

@customElement('fff-read-more-paragraph')
export class ReadMoreParagraph extends LitElement {
  static styles = css`
    :host {
      display: block;
    }

    fff-read-more-button {
      margin: 0;
      margin-left: var(--space-1);
    }

    fff-text {
      display: inline;
    }
  `
  @property({ type: Number, attribute: 'max-length' }) maxLength = 100
  @state() private expanded = false
  @query('fff-read-more-button') private trigger?: HTMLElement
  // 자식 텍스트를 읽어 잘라 보여 주므로 slot 없이 자식 노드의 변경을 관찰한다.
  private contentObserver = new MutationObserver(() => this.requestUpdate())
  private readonly contentId = uniqueId('read-more-content')
  private disclosure = new DisclosureController(this, {
    open: () => this.expanded,
    setOpen: open => {
      this.expanded = open
    },
    getTrigger: () => this.trigger ?? undefined,
  })

  connectedCallback() {
    super.connectedCallback()
    this.contentObserver.observe(this, { childList: true, characterData: true, subtree: true })
  }

  disconnectedCallback() {
    this.contentObserver.disconnect()
    super.disconnectedCallback()
  }

  render() {
    const content = (this.textContent ?? '').replace(/\s+/g, ' ').trim()
    const truncated = content.length > this.maxLength
    const displayText =
      truncated && !this.expanded ? content.slice(0, this.maxLength).trimEnd() + '...' : content

    return html`
      <fff-paragraph>
        <fff-text id=${this.contentId}>${displayText}</fff-text>
        ${this.renderToggleButton(truncated)}
      </fff-paragraph>
    `
  }

  private renderToggleButton(truncated: boolean) {
    if (!truncated) return nothing

    return html`
      <fff-read-more-button aria-controls=${this.contentId}></fff-read-more-button>
    `
  }
}
