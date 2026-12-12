import type { CSSProperties } from 'react'

import { iconBaseStyles, iconSizeStyles } from './icon.css'

const ICONIFY_API_URL = 'https://api.iconify.design'
const DEFAULT_ICON_SET = 'pepicons-print'

export type IconSize = keyof typeof iconSizeStyles

export interface IconProps {
  /** 이름에 세트가 없으면 Pepicons Print를 쓴다. `simple-icons:github`처럼 세트를 붙일 수 있다. */
  name: string
  size?: IconSize
}

const maskOf = (name: string): CSSProperties => {
  if (!name) return {}

  const [set, icon] = name.includes(':') ? name.split(':') : [DEFAULT_ICON_SET, name]
  const mask = `url("${ICONIFY_API_URL}/${set}/${icon}.svg") center / contain no-repeat`

  return { WebkitMask: mask, mask }
}

// 아이콘은 이름이 따로 없는 장식이다. 의미는 감싸는 컨트롤의 이름이 말한다.
export function Icon({ name, size = 'medium' }: IconProps) {
  return (
    <i
      aria-hidden="true"
      className={`${iconBaseStyles} ${iconSizeStyles[size]}`}
      style={maskOf(name)}
    />
  )
}
