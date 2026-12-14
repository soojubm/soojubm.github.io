import { Image } from '../image'
import { productImageStyles } from './commerce.css'

export interface ProductImageProps {
  src?: string
  alt?: string
}

export function ProductImage({ src = '', alt = '' }: ProductImageProps) {
  return (
    <div className={productImageStyles}>
      <Image src={src} alt={alt} ratio="1:1" />
    </div>
  )
}
