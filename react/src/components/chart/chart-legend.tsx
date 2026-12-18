import { Dot, type DotTone } from '../dot'
import { Text } from '../text'
import { legendItemStyles, legendStyles, legendValueStyles } from './chart.css'

export interface ChartLegendItem {
  label: string
  value?: string
  tone: DotTone
}

export interface ChartLegendProps {
  items?: ChartLegendItem[]
}

export function ChartLegend({ items = [] }: ChartLegendProps) {
  return (
    <div role="list" className={legendStyles}>
      {items.map(({ label, value, tone }) => (
        <div key={label} role="listitem" className={legendItemStyles}>
          <Dot tone={tone} />
          <Text>{label}</Text>
          {value && (
            <span className={legendValueStyles}>
              <Text>{value}</Text>
            </span>
          )}
        </div>
      ))}
    </div>
  )
}
