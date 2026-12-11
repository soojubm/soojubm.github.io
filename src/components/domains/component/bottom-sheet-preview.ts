import { LitElement, css, html, nothing } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import '@/components/common/text/text'
import '@/components/domains/ui-placeholder/ui-placeholder'

@customElement('fff-bottom-sheet-preview')
export class BottomSheetPreview extends LitElement {
  static styles = css`
    :host {
      display: block;
    }

    .screen {
      position: relative;
      display: flex;
      flex-direction: column;
      gap: var(--space-3);
      width: calc(var(--size-80) * 3);
      height: calc(var(--size-80) * 4);
      padding: var(--space-4);
      box-sizing: border-box;
      border: var(--border);
      border-radius: var(--border-radius-large);
      overflow: hidden;
    }

    .screen::before {
      content: '';
      position: absolute;
      inset: 0;
      background: var(--foreground-subtle-color);
      opacity: 0.2;
    }

    .trigger {
      --ui-placeholder-width: 60%;
      --ui-placeholder-height: var(--size-32);
      --ui-placeholder-border-radius: var(--border-radius);
    }

    .sheet {
      position: absolute;
      inset-inline: 0;
      bottom: 0;
      display: flex;
      flex-direction: column;
      gap: var(--space-3);
      padding: var(--space-6) var(--space-4);
      border-radius: var(--border-radius-large) var(--border-radius-large) 0 0;
      background: var(--material-overlay-background-color);
      box-shadow: var(--material-elevated-shadow);
    }

    :host([safe-area]) .sheet {
      padding-bottom: 0;
    }

    /* 실제 safe area처럼 sheet의 좌우와 화면 아래 끝에 닿는다. */
    .safe-area {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: center;
      height: var(--size-48);
      margin-inline: calc(var(--space-4) * -1);
      padding-block: var(--space-2);
      box-sizing: border-box;
      background: var(--category-1-background-color);
      color: var(--gray800);
    }

    .home-indicator {
      width: var(--size-80);
      height: var(--space-1);
      border-radius: var(--border-radius-full);
      background: currentColor;
    }
  `
  @property({ type: Boolean, attribute: 'safe-area', reflect: true }) safeArea = false

  render() {
    return html`
      <div class="screen" aria-hidden="true">
        <fff-ui-placeholder variant="heading"></fff-ui-placeholder>
        <fff-ui-placeholder class="trigger"></fff-ui-placeholder>
        <div class="sheet">
          <fff-ui-placeholder variant="text"></fff-ui-placeholder>
          <fff-ui-placeholder variant="text"></fff-ui-placeholder>
          <fff-ui-placeholder variant="text"></fff-ui-placeholder>
          ${this.renderSafeArea()}
        </div>
      </div>
    `
  }

  private renderSafeArea() {
    if (!this.safeArea) return nothing

    return html`
      <div class="safe-area">
        <fff-text size="12" weight="bold">safe area</fff-text>
        <span class="home-indicator"></span>
      </div>
    `
  }
}
