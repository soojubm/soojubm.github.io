import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import {
  ChartColumn,
  ChartLegend,
  ChartProgressRing,
  ChartStackedBar,
  type ChartLegendItem,
} from '../components/chart'

// 도메인 컴포넌트는 Lit 쪽에 문서 페이지가 없어, 시험이 같은 구성을 Lit 페이지에 직접 만들어 견준다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

declare global {
  interface Window {
    events: unknown[]
  }
}
window.events = []

const groups: (ChartLegendItem & { share: number })[] = [
  { label: '버튼', value: '12개', tone: 'blue', share: 40 },
  { label: '입력', value: '9개', tone: 'green', share: 30 },
  { label: '탐색', value: '6개', tone: 'gold', share: 20 },
  { label: '기타', tone: 'gray', share: 10 },
]

const columns = [
  { label: '월', share: 30, value: '3' },
  { label: '화', share: 80, value: '8' },
  { label: '수', share: 55 },
  { label: '목', share: 100, value: '10' },
]

function Demo() {
  return (
    <main style={{ display: 'flex', flexDirection: 'column', gap: 40, padding: 32, width: 480 }}>
      <div data-demo="ring">
        <div style={{ display: 'flex', gap: 24 }}>
          <ChartProgressRing value={0} />
          <ChartProgressRing value={42} />
          <ChartProgressRing value={100} />
        </div>
      </div>
      <div data-demo="stacked">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <ChartStackedBar items={groups} />
          <ChartLegend items={groups} />
        </div>
      </div>
      <div data-demo="columns">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <ChartColumn items={columns} />
          <ChartColumn
            items={columns}
            style={
              {
                '--chart-column-width': '48px',
                '--chart-column-height': '120px',
                '--chart-column-color': 'var(--primary-color)',
              } as React.CSSProperties
            }
          />
        </div>
      </div>
      <div data-demo="selectable">
        <ChartColumn
          items={columns}
          selectable
          onChange={detail => window.events.push({ type: 'change', detail })}
        />
      </div>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
