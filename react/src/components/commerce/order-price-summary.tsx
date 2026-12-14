import { MetaItemGroup, type MetaItemData } from '../meta-item'
import { orderBlockStyles } from './commerce.css'

export interface OrderPriceSummaryProps {
  subtotal?: string
  shipping?: string
  discount?: string
  total?: string
}

export function OrderPriceSummary({
  subtotal = '',
  shipping,
  discount,
  total = '',
}: OrderPriceSummaryProps) {
  const shippingItems: MetaItemData[] = shipping ? [{ label: '배송료', value: shipping }] : []
  const discountItems: MetaItemData[] = discount ? [{ label: '쿠폰 할인', value: discount }] : []
  const items: MetaItemData[] = [
    { label: '총 상품금액', value: subtotal },
    ...shippingItems,
    ...discountItems,
    { label: '최종 결제 금액', value: total, valueSize: 'large' },
  ]

  return (
    <div className={orderBlockStyles}>
      <MetaItemGroup direction="column" items={items} />
    </div>
  )
}
