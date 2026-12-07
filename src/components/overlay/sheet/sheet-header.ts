import { LitElement, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import { sheetHeaderStyles } from '@/components/overlay/overlay.styles'
import '@/components/common'

@customElement('fff-sheet-header')
export class SheetHeader extends LitElement {
  static styles = sheetHeaderStyles
  /** @internal */
  @property({ type: String }) heading = ''

  render() {
    return html`
      <fff-heading level="3">${this.heading}</fff-heading>
      <fff-close-button></fff-close-button>
    `
  }
}
