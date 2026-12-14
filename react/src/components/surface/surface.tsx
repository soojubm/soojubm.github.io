import type { ReactNode } from 'react'

import { cx } from '../../styles/cx'
import {
  surfaceBleedStyles,
  surfaceRadiusStyles,
  surfaceStyles,
  surfaceVariantStyles,
  type SurfaceBleed,
  type SurfaceRadius,
  type SurfaceVariant,
} from './surface.css'

export interface SurfaceProps {
  /** `filled`는 상호작용 가능한 액션이 있는 맥락에서만 사용한다. */
  variant?: SurfaceVariant
  radius?: SurfaceRadius
  /** `narrow`는 좁은 화면에서만 면을 페이지 좌우 여백까지, `full`은 화면 크기와 무관하게 화면 좌우 끝까지 넓힌다. */
  bleed?: SurfaceBleed
  children?: ReactNode
}

export function Surface({ variant, radius, bleed, children }: SurfaceProps) {
  return (
    <div
      className={cx(
        surfaceStyles,
        radius && surfaceRadiusStyles[radius],
        variant && surfaceVariantStyles[variant],
        bleed && surfaceBleedStyles[bleed],
      )}
    >
      {children}
    </div>
  )
}
