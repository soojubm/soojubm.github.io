import { LitElement, css, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import { surfaceBaseStyles } from '@/components/common/surface/surface.styles'
import { resetStyles } from '@/stylesheets/shared.styles'
import '@/components/common/icon'

export interface IconSpecimenRole {
  /** ICON_NAMES의 키 */
  role: string
  /** 아이콘 라이브러리의 파일 이름 */
  name: string
}

@customElement('fff-icon-specimen')
export class IconSpecimen extends LitElement {
  static styles = [
    resetStyles,
    css`
      :host {
        display: flex;
        flex-direction: column;
        gap: var(--space-2);
      }

      .figure {
        ${surfaceBaseStyles};
        --surface-height: var(--size-48);
        --surface-padding: 0;
        --surface-border-radius: var(--border-radius-large);

        flex-direction: row;
        align-items: center;
        justify-content: center;
        gap: var(--space-4);
      }

      /* 이름은 태그 대신 작은 코드 글자로 달아 아이콘이 먼저 보이게 하고, 짝 이름이 한 이름처럼 붙어 읽히지 않게 줄을 나눈다. */
      .roles {
        display: flex;
        flex-direction: column;
      }

      code {
        font-family: var(--font-family-code);
        font-size: 10px;
        line-height: var(--font-line-height-16);
      }
    `,
  ]
  /** 한 카드에 함께 보일 역할. 짝을 이루는 역할은 나란히 놓인다. */
  @property({ attribute: false }) roles: IconSpecimenRole[] = []

  render() {
    return html`
      <div class="figure" aria-hidden="true">
        ${this.roles.map(
          ({ name }) => html`
            <fff-icon name=${name}></fff-icon>
          `,
        )}
      </div>
      <div class="roles">
        ${this.roles.map(
          ({ role }) => html`
            <code>${role}</code>
          `,
        )}
      </div>
    `
  }
}
