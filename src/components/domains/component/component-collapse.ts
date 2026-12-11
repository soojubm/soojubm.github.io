import { LitElement, css, html, nothing } from 'lit'
import { customElement, property, query, state } from 'lit/decorators.js'

import '@/components/common'
import { ResizeController } from '@/controllers/resize-controller'
import { emit, uniqueId } from '@/utils'

@customElement('fff-component-collapse')
export class ComponentCollapse extends LitElement {
  static styles = css`
    :host {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: var(--space-3);
    }

    .content {
      align-self: stretch;
      max-height: calc(var(--size-80) * 1.5);
    }

    /* 면 색이 달라도 이어지는 내용이 있음이 보이도록 아래를 흐린다. */
    :host(:not([open])) .content.clipped {
      overflow: hidden;
      mask-image: linear-gradient(to bottom, black 50%, transparent);
    }

    :host([open]) .content {
      max-height: none;
    }
  `
  @property({ type: Boolean, reflect: true }) open = false
  @state() private clipped = false
  @query('.content') private content?: HTMLElement
  @query('slot') private slotElement?: HTMLSlotElement
  private readonly contentId = uniqueId('component-collapse')
  // 숨은 탭 안에서는 높이가 0이라, 보이게 되는 시점의 크기 변화로 다시 잰다.
  private resize: ResizeController = new ResizeController(this, {
    getTargets: () => this.slotElement?.assignedElements() ?? [],
    onResize: () => this.measure(),
  })

  render() {
    return html`
      <div id=${this.contentId} class=${this.clipped ? 'content clipped' : 'content'}>
        <slot @slotchange=${this.handleSlotChange}></slot>
      </div>
      ${this.renderMoreButton()}
    `
  }

  private renderMoreButton() {
    if (!this.clipped || this.open) return nothing

    return html`
      <fff-read-more-button
        more-label="...펼쳐서 더보기"
        aria-controls=${this.contentId}
        aria-expanded="false"
        @click=${this.handleMoreClick}
      ></fff-read-more-button>
    `
  }

  private measure() {
    if (this.open || !this.content) return

    // 낮은 내용 밖으로 나오는 복사 버튼까지 잘림으로 세지 않도록 접기 높이와 비교한다.
    const collapsedHeight = parseFloat(getComputedStyle(this.content).maxHeight)
    this.clipped = this.content.scrollHeight > collapsedHeight
  }

  private handleSlotChange() {
    this.resize.refresh()
  }

  private handleMoreClick() {
    this.open = true
    emit(this, 'toggle', { open: true })
  }
}
