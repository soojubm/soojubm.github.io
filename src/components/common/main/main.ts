import { LitElement, css, html, unsafeCSS } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import { MEDIA } from '@/constants'
import { buildAttributeRules, type AttributeTokens } from '@/utils'

type MainWidth = 'large' | 'small' | 'narrow' | ''
type MainBackground = 'subtle' | ''

const mainBackgroundTokens: AttributeTokens<Exclude<MainBackground, ''>> = {
  subtle: {
    'background-color': 'var(--background-subtle-color)',
    'box-shadow': '0 0 0 100vmax var(--background-subtle-color)',
    'clip-path': 'inset(0 -100vmax)',
  },
}

const mainWidthTokens: AttributeTokens<Exclude<MainWidth, ''>> = {
  large: { 'max-width': 'var(--layout-width-large)' },
  small: { 'max-width': 'var(--layout-width-small)' },
  narrow: { 'max-width': 'var(--layout-width-narrow)' },
}

@customElement('fff-main')
export class Main extends LitElement {
  static styles = css`
    :host {
      --main-padding-left: var(--sidebar-content-shift);
      --main-padding-right: var(--toc-content-shift);

      display: block;
      min-height: calc(100vh - var(--navbar-height));
      max-width: var(--layout-width-full);
      padding: var(--layout-main-space-top) var(--layout-padding-inline) calc(var(--space-4) * 6);
      padding-right: var(--main-padding-right);
      padding-left: var(--main-padding-left);
      box-sizing: border-box;
      background-color: var(--background-base-color);
      position: relative;
      /* 본문 안의 sticky 요소가 z-index와 관계없이 navbar·sidebar 같은 앱 chrome 아래에 그려지게 한다. */
      isolation: isolate;
      /* 본문 바로가기로 이동했을 때 고정된 navbar가 본문 위쪽을 가리지 않게 한다. */
      scroll-margin-top: var(--navbar-height);
      transition: padding-left var(--sidebar-transition-duration) var(--sidebar-transition-easing);
    }

    ${unsafeCSS(buildAttributeRules('background', mainBackgroundTokens))}

    :host([full-width]) {
      --main-padding-left: 0;

      padding-right: 0;
    }

    :host([width='large']),
    :host([width='small']),
    :host([width='narrow']) {
      --main-padding-left: var(--layout-padding-inline);

      margin: 0 auto;
      box-sizing: content-box;
    }

    ${unsafeCSS(buildAttributeRules('width', mainWidthTokens))}

    :host([layout='chat']) {
      display: flex;
      flex-direction: column;
      height: calc(100vh - var(--navbar-height));
      padding: 0;
      overflow: hidden;
    }

    :host([layout='chat']) ::slotted(fff-chat-room) {
      flex: 1;
      min-height: 0;
    }

    :host([layout='split']) {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
      gap: var(--layout-padding-inline);
    }

    :host([layout='split']) ::slotted(:first-child) {
      align-self: start;
      position: sticky;
      top: calc(var(--navbar-height) + var(--layout-main-space-top));
    }

    @media ${MEDIA.narrow} {
      :host([layout='split']) {
        grid-template-columns: minmax(0, 1fr);
      }

      :host([layout='split']) ::slotted(:first-child) {
        position: static;
      }
    }
  `
  @property({ type: String, reflect: true }) width: MainWidth = ''
  @property({ type: String, reflect: true }) layout: 'chat' | 'split' | '' = ''
  @property({ type: String, reflect: true }) background: MainBackground = ''
  @property({ type: Boolean, attribute: 'full-width', reflect: true }) fullWidth = false

  connectedCallback() {
    super.connectedCallback()
    this.setAttribute('role', 'main')
    // index.html의 본문 바로가기 링크가 이 id로 이동한다.
    if (!this.id) this.id = 'main'
  }

  render() {
    return html`
      <slot></slot>
    `
  }
}
