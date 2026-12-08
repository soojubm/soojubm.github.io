import { LitElement, css, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import { ICON_NAMES } from '@/components/common/icon/icon-names'
import '@/components/common/icon'
import { inputBaseStyles } from '@/components/common/input/input.styles'
import { resetStyles } from '@/stylesheets/shared.styles'

@customElement('fff-search-link')
export class SearchLink extends LitElement {
  static styles = [
    resetStyles,
    inputBaseStyles,
    css`
      .textfield-control {
        color: inherit;

        /* 링크는 마우스로 눌러도 포커스가 남아, 돌아왔을 때 입력 중인 필드처럼 보이지 않게 한다. */
        &:not(:focus-visible) {
          outline: none;
        }
      }

      slot {
        color: var(--foreground-subtle-color);
      }
    `,
  ]
  @property({ type: String }) href = ''

  render() {
    return html`
      <a class="textfield-control" href=${this.href}>
        <fff-icon name=${ICON_NAMES.SEARCH}></fff-icon>
        <slot></slot>
      </a>
    `
  }
}
