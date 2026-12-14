import { useState, type ImgHTMLAttributes } from 'react'

import { cx } from '../../styles/cx'
import { Text } from '../text'
import {
  imageElementStyles,
  imageFullElementStyles,
  imageLinkStyles,
  imageRatioVariantStyles,
  imageStyles,
  imageWrapperStyles,
  type ImageRatio,
} from './image.css'

const FALLBACK_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Crect width='300' height='300' fill='%23e0e0e0'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='14' fill='%23999'%3ENo Image%3C/text%3E%3C/svg%3E"

export interface ImageProps {
  src?: string
  alt?: string
  ratio?: ImageRatio
  loading?: ImgHTMLAttributes<HTMLImageElement>['loading']
  fetchPriority?: 'high' | 'low' | 'auto'
  /** 정하면 이미지를 링크로 감싼다. */
  href?: string
  /** 이미지 아래에 덧붙이는 짧은 설명. */
  caption?: string
}

export function Image({
  src = '',
  alt = '',
  ratio = '16:9',
  loading = 'lazy',
  fetchPriority = 'auto',
  href = '',
  caption = '',
}: ImageProps) {
  const [hasError, setHasError] = useState(false)
  const displaySrc = hasError ? FALLBACK_IMAGE : src || FALLBACK_IMAGE

  const image = (
    <div className={cx(imageWrapperStyles, imageRatioVariantStyles[ratio])}>
      <img
        src={displaySrc}
        alt={alt}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        className={cx(imageElementStyles, ratio === 'full' && imageFullElementStyles)}
        onError={() => setHasError(true)}
      />
    </div>
  )

  return (
    <figure className={imageStyles}>
      {href ? (
        <a href={href} className={imageLinkStyles}>
          {image}
        </a>
      ) : (
        image
      )}
      {caption && (
        <figcaption>
          <Text size="12" color="light">
            {caption}
          </Text>
        </figcaption>
      )}
    </figure>
  )
}
