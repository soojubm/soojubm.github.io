import { useState, type CSSProperties, type ReactNode } from 'react'

import { cx } from '../../styles/cx'
import { Text } from '../text'
import {
  columnBarStyles,
  columnButtonStyles,
  columnChartStyles,
  columnContentStyles,
  columnStyles,
  columnTrackStyles,
} from './chart.css'

export interface ChartColumnItem {
  label: string
  share: number
  value?: string
}

export interface ChartColumnProps {
  items?: ChartColumnItem[]
  selectable?: boolean
  /** 정하면 선택을 바깥이 쥔다. 정하지 않으면 스스로 갖는다. */
  selected?: string
  defaultSelected?: string
  /** `--chart-column-height`·`--chart-column-width`·`--chart-column-color`를 바깥에서 정할 때 쓴다. */
  style?: CSSProperties
  onChange?: (detail: { value: string }) => void
}

export function ChartColumn({
  items = [],
  selectable = false,
  selected: controlledSelected,
  defaultSelected = '',
  style,
  onChange,
}: ChartColumnProps) {
  const [ownSelected, setOwnSelected] = useState(defaultSelected)
  const selected = controlledSelected ?? ownSelected

  const handleColumnClick = (label: string) => {
    const next = selected === label ? '' : label
    if (controlledSelected === undefined) setOwnSelected(next)
    onChange?.({ value: next })
  }

  const renderBody = ({ label, share, value }: ChartColumnItem): ReactNode => (
    <>
      {value && <Text size="12">{value}</Text>}
      <div className={columnTrackStyles}>
        <div className={columnBarStyles} style={{ height: `${share}%` }} />
      </div>
      <Text size="12">{label}</Text>
    </>
  )

  const renderContent = (item: ChartColumnItem) => {
    if (!selectable) return <div className={columnContentStyles}>{renderBody(item)}</div>

    return (
      <button
        type="button"
        className={cx(columnContentStyles, columnButtonStyles)}
        aria-pressed={selected === item.label}
        onClick={() => handleColumnClick(item.label)}
      >
        {renderBody(item)}
      </button>
    )
  }

  return (
    <div role="list" className={columnChartStyles} style={style}>
      {items.map(item => (
        <div key={item.label} role="listitem" className={columnStyles}>
          {renderContent(item)}
        </div>
      ))}
    </div>
  )
}
