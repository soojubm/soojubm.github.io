import { cx } from '../../styles/cx'
import {
  dotSizeVariantStyles,
  dotStyles,
  dotToneVariantStyles,
  type DotSize,
  type DotTone,
} from './dot.css'

export interface DotProps {
  tone?: DotTone
  size?: DotSize
}

// 색 면만 그리고 이름은 옆 라벨이 맡으므로 보조 기술에는 드러내지 않는다.
export function Dot({ tone = 'default', size = '8' }: DotProps) {
  return (
    <span
      aria-hidden="true"
      className={cx(dotStyles, dotToneVariantStyles[tone], dotSizeVariantStyles[size])}
    />
  )
}
