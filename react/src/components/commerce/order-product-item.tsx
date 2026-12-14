import { ListItem } from '../list-item'
import { orderBlockStyles } from './commerce.css'
import { ProductPrice } from './product-price'

export interface OrderProductItemProps {
  name?: string
  option?: string
  price?: string
  imageSrc?: string
}

export function OrderProductItem({
  name = '',
  option = '',
  price = '',
  imageSrc = '',
}: OrderProductItemProps) {
  return (
    <div className={orderBlockStyles}>
      <ListItem
        size="large"
        label={name}
        description={option}
        avatar={{ variant: 'secondary', src: imageSrc }}
        trailing={price ? <ProductPrice size="large" price={price} /> : undefined}
      />
    </div>
  )
}
