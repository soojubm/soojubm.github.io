import { Text, type TextSize } from '../text'
import {
  productPriceCurrentStyles,
  productPriceOriginalStyles,
  productPriceStyles,
} from './commerce.css'

export type ProductPriceSize = 'small' | 'medium' | 'large'

export interface ProductPriceProps {
  size?: ProductPriceSize
  price?: string
  originalPrice?: string
  discount?: string
  className?: string
}

const TEXT_SIZE: Record<ProductPriceSize, TextSize> = { small: '12', medium: '14', large: '18' }

export function ProductPrice({
  size = 'medium',
  price = '',
  originalPrice = '',
  discount = '',
  className,
}: ProductPriceProps) {
  const textSize = TEXT_SIZE[size]
  const current = (
    <Text size={textSize} weight="bold">
      {price}
    </Text>
  )

  return (
    <div className={[productPriceStyles, className].filter(Boolean).join(' ')}>
      {originalPrice && (
        <del className={productPriceOriginalStyles}>
          <Text size={textSize} color="light">
            {originalPrice}
          </Text>
        </del>
      )}
      {originalPrice ? <ins className={productPriceCurrentStyles}>{current}</ins> : current}
      {discount && <Text size={textSize}>({discount})</Text>}
    </div>
  )
}
