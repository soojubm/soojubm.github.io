import { cx } from '../../styles/cx'
import { Text } from '../text'
import { metaItemCenterStyles, metaItemLayoutStyles, metaItemStyles } from './meta-item.css'

export type MetaItemLayout = keyof typeof metaItemLayoutStyles

export interface MetaItemData {
  label: string
  value: string
  valueSize?: 'medium' | 'large'
}

export interface MetaItemProps extends MetaItemData {
  layout?: MetaItemLayout
  align?: 'start' | 'center'
}

export function MetaItem({
  layout = 'horizontal',
  align = 'start',
  label,
  value,
  valueSize = 'medium',
}: MetaItemProps) {
  // stacked는 값이 항목의 주인공이라 항상 크게 쓴다.
  const size = layout === 'stacked' ? 'large' : valueSize

  return (
    <div
      className={cx(
        metaItemStyles,
        metaItemLayoutStyles[layout],
        layout === 'stacked' && align === 'center' && metaItemCenterStyles,
      )}
    >
      <Text as="p" size="14" color="light">
        {label}
      </Text>
      <Text as="p" size={size === 'large' ? '18' : '14'}>
        {value}
      </Text>
    </div>
  )
}
