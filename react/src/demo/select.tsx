import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { Select, type SelectVariant } from '../components/select'
import type { PopoverPlacement } from '../components/popover'

// Lit 문서 페이지(select.html)의 예제와 같은 라벨·옵션으로 맞춘다. 비교 e2e가 이름으로 짝을 짓는다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

const variants: SelectVariant[] = ['secondary', 'tertiary']
const placements: PopoverPlacement[] = ['bottom-start', 'bottom-end', 'top-start', 'top-end']
const placementOptions = placements.map(placement => ({ value: placement, label: placement }))

const releaseChannelOptions = [
  { value: 'stable', label: 'Stable' },
  { value: 'beta', label: 'Beta' },
  { value: 'alpha', label: 'Alpha' },
  { value: 'canary', label: 'Canary' },
  { value: 'nightly', label: 'Nightly' },
  { value: 'rc', label: 'Release Candidate' },
]

// 비교 e2e가 이벤트를 Lit과 같은 방식으로 읽도록 창에 건다.
const probe = window as unknown as { events: unknown[] }
probe.events = []

const rowStyle = { display: 'flex', gap: 8, alignItems: 'flex-start' } as const

function Demo() {
  return (
    <main style={{ display: 'flex', flexDirection: 'column', gap: 64, padding: '200px 32px' }}>
      <section aria-label="Variant" style={rowStyle}>
        {variants.map(variant => (
          <Select
            key={variant}
            onChange={detail => probe.events.push({ type: 'change', ...detail })}
            onToggle={detail => probe.events.push({ type: 'toggle', ...detail })}
            aria-label="릴리스 채널"
            variant={variant}
            defaultValue="stable"
            options={releaseChannelOptions}
          />
        ))}
      </section>
      <section aria-label="Placement" style={rowStyle}>
        {placements.map(placement => (
          <Select
            key={placement}
            aria-label="패널 위치"
            placement={placement}
            defaultValue={placement}
            options={placementOptions}
          />
        ))}
      </section>
      <section aria-label="With Label">
        <Select
          label="릴리스 채널"
          description="Stable 외 채널은 새 기능을 먼저 받는 대신 문제가 생길 수 있습니다."
          defaultValue="stable"
          options={releaseChannelOptions}
        />
      </section>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
