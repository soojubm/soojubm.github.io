import { LitElement, css, html } from 'lit'
import { customElement, state } from 'lit/decorators.js'

import { FONTS, getPreferredFont, saveFont, type Font } from '@/utils/font'
import '@/components/common/toggle-button/toggle-button-group'

@customElement('fff-font-picker')
export class FontPicker extends LitElement {
  static styles = css`
    :host {
      display: block;
    }
  `
  @state() private font: Font = getPreferredFont()

  render() {
    return html`
      <fff-toggle-button-group
        stretch
        .options=${FONTS}
        .value=${this.font}
        @change=${this.handleFontChange}
      ></fff-toggle-button-group>
    `
  }

  private handleFontChange(e: CustomEvent<{ value: Font }>) {
    this.font = saveFont(e.detail.value)
  }
}
