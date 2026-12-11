import { LitElement, css, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { ifDefined } from 'lit/directives/if-defined.js'

import type { AriaBoolean, AriaHasPopup, AriaIdRef } from '@/types'

import { ICON_NAMES } from '@/components/common/icon/icon-names'
import '@/components/common/list-item/list-item'
import { listItemInteractiveStyles } from '@/components/common/list-item/list-item.styles'
import {
  surfaceBaseStyles,
  surfaceElevatedStyles,
} from '@/components/common/surface/surface.styles'
import { resetStyles } from '@/stylesheets/shared.styles'

@customElement('fff-add-button')
export class AddButton extends LitElement {
  static styles = [
    resetStyles,
    css`
      :host {
        display: block;
      }

      /* 면의 여백까지 눌리도록 버튼이 면을 갖는다. 여백이 살아남게 surface를 뒤에 펼친다. */
      button {
        ${listItemInteractiveStyles};
        ${surfaceBaseStyles};
        ${surfaceElevatedStyles};
        --surface-padding: var(--space-2);

        flex-direction: row;
      }
    `,
  ]
  @property({ type: String }) label = ''
  @property({ type: String, attribute: 'aria-expanded' }) ariaExpanded: AriaBoolean = null
  @property({ type: String, attribute: 'aria-haspopup' }) ariaHasPopup: AriaHasPopup = null
  @property({ type: String, attribute: 'aria-controls' }) ariaControls: AriaIdRef = null

  render() {
    return html`
      <button
        type="button"
        aria-expanded=${ifDefined(this.ariaExpanded ?? undefined)}
        aria-haspopup=${ifDefined(this.ariaHasPopup ?? undefined)}
        aria-controls=${ifDefined(this.ariaControls ?? undefined)}
      >
        <fff-list-item
          icon=${ICON_NAMES.ADD_CIRCLE}
          label=${this.label}
          .avatar=${{ variant: 'tertiary' }}
        ></fff-list-item>
      </button>
    `
  }
}
