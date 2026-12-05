import { LitElement, css, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import '@/components/domains/commerce/order-product-item'
import '@/components/domains/commerce/product-price'

@customElement('fff-product-purchase-bar')
export class ProductPurchaseBar extends LitElement {
  static styles = css`
    :host {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: var(--space-4);
      padding: var(--space-3) var(--layout-padding-inline);
      border-top: var(--material-chrome-border);
      background: var(--material-chrome-background-color);
      box-shadow: var(--material-chrome-shadow);
      backdrop-filter: var(--material-chrome-backdrop-filter);
      -webkit-backdrop-filter: var(--material-chrome-backdrop-filter);
    }

    /* 상품 요약이 최소 폭을 지키며 남는 폭을 가져가, 담을 폭이 모자라면 가격과 구매 버튼이 아래 줄로 내려간다. */
    fff-order-product-item {
      flex: 1 1 calc(var(--size-80) * 3);
      min-width: 0;
    }

    /* 아래 줄로 내려가도 가격은 왼쪽에, 구매 버튼은 오른쪽에 둔다. */
    fff-product-price {
      margin-inline-end: auto;
    }
  `
  @property({ type: String }) name = ''
  @property({ type: String }) option = ''
  @property({ type: String, attribute: 'image-src' }) imageSrc = ''
  @property({ type: String }) price = ''
  @property({ type: String, attribute: 'original-price' }) originalPrice = ''
  @property({ type: String }) discount = ''

  render() {
    return html`
      <fff-order-product-item
        image-src=${this.imageSrc}
        name=${this.name}
        option=${this.option}
      ></fff-order-product-item>
      <fff-product-price
        size="large"
        price=${this.price}
        original-price=${this.originalPrice}
        discount=${this.discount}
      ></fff-product-price>
      <slot name="action"></slot>
    `
  }
}
