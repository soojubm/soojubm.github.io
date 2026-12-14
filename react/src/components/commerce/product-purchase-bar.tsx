import type { ReactNode } from 'react'

import { ProductPrice } from './product-price'
import { OrderProductItem } from './order-product-item'
import { purchaseBarPriceStyles, purchaseBarProductStyles, purchaseBarStyles } from './commerce.css'

export interface ProductPurchaseBarProps {
  name?: string
  option?: string
  imageSrc?: string
  price?: string
  originalPrice?: string
  discount?: string
  /** 구매 버튼 자리. Lit의 `slot="action"`이다. */
  action?: ReactNode
}

export function ProductPurchaseBar({
  name = '',
  option = '',
  imageSrc = '',
  price = '',
  originalPrice = '',
  discount = '',
  action,
}: ProductPurchaseBarProps) {
  return (
    <div className={purchaseBarStyles}>
      <div className={purchaseBarProductStyles}>
        <OrderProductItem imageSrc={imageSrc} name={name} option={option} />
      </div>
      <ProductPrice
        className={purchaseBarPriceStyles}
        size="large"
        price={price}
        originalPrice={originalPrice}
        discount={discount}
      />
      {action}
    </div>
  )
}
