import { LitElement, css, html, unsafeCSS } from 'lit'
import { customElement, property, queryAssignedElements } from 'lit/decorators.js'

import type { Space } from '@/stylesheets/shared.types'

import { spaces } from '@/stylesheets/shared.styles'
import { buildAttributeRules, type AttributeTokens } from '@/utils'

export type ListItemGroupRole = 'list' | 'group'

/** 행 사이 간격은 space 단계 중 이 셋만 쓴다. 기본 3은 :host가 선언한다. */
type ListItemGroupGap = Extract<Space, '0' | '2' | '3'>

const listItemGroupGapTokens: AttributeTokens<Exclude<ListItemGroupGap, '3'>> = {
  '0': { gap: spaces['0'] },
  '2': { gap: spaces['2'] },
}

@customElement('fff-list-item-group')
export class ListItemGroup extends LitElement {
  static styles = css`
    :host {
      display: flex;
      flex-direction: column;
      gap: ${unsafeCSS(spaces['3'])};
    }

    ${unsafeCSS(buildAttributeRules('gap', listItemGroupGapTokens))}
  `
  @property({ type: String, reflect: true }) role: ListItemGroupRole = 'list'
  @property({ type: String, reflect: true }) gap: ListItemGroupGap = '3'
  @queryAssignedElements({ flatten: true }) private slotElements!: HTMLElement[]

  render() {
    return html`
      <slot @slotchange=${this.handleSlotChange}></slot>
    `
  }

  // list는 자식이 listitem일 때만 목록으로 읽힌다. 행은 표현 전용이라 자기 role을 갖지 않으므로 그룹이 채운다.
  private handleSlotChange() {
    if (this.role !== 'list') return

    this.slotElements.forEach(element => {
      if (element.hasAttribute('role')) return

      element.setAttribute('role', 'listitem')
    })
  }
}
