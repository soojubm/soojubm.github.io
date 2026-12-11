import { LitElement, css, html, nothing } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { ifDefined } from 'lit/directives/if-defined.js'

import type { AvatarSize } from '@/components/common/avatar/avatar'

import '@/components/common/avatar/avatar'

@customElement('fff-user-avatar')
export class UserAvatar extends LitElement {
  static styles = css`
    /* 겹쳐 놓을 때 소비자가 host에 두르는 ring이 아바타의 원을 따라가게 한다. */
    :host {
      display: inline-flex;
      flex-shrink: 0;
      width: fit-content;
      height: fit-content;
      border-radius: var(--border-radius-full);
    }
  `
  @property({ type: String }) name = ''
  @property({ type: String }) src?: string
  @property({ type: String, reflect: true, useDefault: true }) size: AvatarSize = '40'
  @property({ type: Boolean }) online = false
  @property({ type: String, attribute: 'aria-label' }) ariaLabel = ''

  render() {
    return html`
      <fff-avatar
        shape="circle"
        size=${this.size}
        src=${ifDefined(this.src)}
        aria-label=${this.ariaLabel}
        status=${ifDefined(this.online ? 'online' : undefined)}
      >
        ${this.renderInitials()}
      </fff-avatar>
    `
  }

  private renderInitials() {
    if (!this.initials) return nothing

    return this.initials
  }

  /** 사람 이름의 앞 글자. 공백으로 나뉘면 두 단어까지 딴다. */
  private get initials() {
    const words = this.name.trim().split(/\s+/).filter(Boolean)
    if (!words.length) return ''

    return words
      .slice(0, 2)
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
  }
}
