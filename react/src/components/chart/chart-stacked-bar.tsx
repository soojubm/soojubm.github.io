import { dotToneColors, type DotTone } from '../dot'
import { stackedBarSegmentStyles, stackedBarStyles } from './chart.css'

export interface ChartStackedBarItem {
  label: string
  tone: DotTone
  share: number
}

export interface ChartStackedBarProps {
  items?: ChartStackedBarItem[]
}

// 색 면만 그리고 이름은 범례가 맡으므로 보조 기술에는 드러내지 않는다.
export function ChartStackedBar({ items = [] }: ChartStackedBarProps) {
  return (
    <div aria-hidden="true" className={stackedBarStyles}>
      {items.map(({ label, tone, share }) => (
        <div
          key={label}
          className={stackedBarSegmentStyles}
          style={{ backgroundColor: dotToneColors[tone], width: `${share}%` }}
        />
      ))}
    </div>
  )
}
