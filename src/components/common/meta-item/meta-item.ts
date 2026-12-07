import { LitElement, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import { metaItemStyles } from '@/components/common/meta-item/meta-item.styles'
import '@/components/common/text/semantics/paragraph'

export type MetaItemLayout = 'horizontal' | 'stacked' | 'inline'

export interface MetaItemData {
  label: string
  value: string
  valueSize?: 'medium' | 'large'
}

@customElement('fff-meta-item')
export class MetaItem extends LitElement {
  static styles = [metaItemStyles]
  @property({ type: String, reflect: true }) layout: MetaItemLayout = 'horizontal'
  @property({ type: String, reflect: true }) align: 'start' | 'center' = 'start'
  @property({ type: String }) label = ''
  @property({ type: String }) value = ''
  @property({ type: String, attribute: 'value-size' }) valueSize: 'medium' | 'large' = 'medium'

  render() {
    // stacked는 값이 항목의 주인공이라 항상 크게 쓴다.
    const valueSize = this.layout === 'stacked' ? 'large' : this.valueSize

    return html`
      <fff-paragraph size="medium" color="light">${this.label}</fff-paragraph>
      <fff-paragraph size=${valueSize}>${this.value}</fff-paragraph>
    `
  }
}
