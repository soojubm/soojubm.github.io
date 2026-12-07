import { LitElement, css, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { ifDefined } from 'lit/directives/if-defined.js'

@customElement('fff-progress-bar')
export class ProgressBar extends LitElement {
  static styles = css`
    :host {
      --progress-bar-height: var(--space-2);

      display: block;
      width: 100%;
    }

    progress {
      display: block;
      width: 100%;
      height: var(--progress-bar-height);
      border: 0;
      border-radius: var(--border-radius);
      background-color: var(--background-subtle-color);
      overflow: hidden;
      -webkit-appearance: none;
      appearance: none;
    }

    progress::-webkit-progress-bar {
      background-color: var(--background-subtle-color);
    }

    progress::-webkit-progress-value {
      background-color: var(--primary-color);
    }

    progress::-moz-progress-bar {
      background-color: var(--primary-color);
    }
  `
  /** 현재 진행 값. 비우면 진행 정도를 알 수 없는 상태(indeterminate)로 표시한다. */
  @property({ type: Number }) value?: number
  @property({ type: Number }) max = 100
  /** 스크린 리더가 읽을 진행 대상의 이름. */
  @property({ type: String }) label = ''

  render() {
    return html`
      <progress value=${ifDefined(this.value)} max=${this.max} aria-label=${this.label}></progress>
    `
  }
}
