import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { Switch } from '../components/switch'

// Lit 문서 페이지(switch.html)의 예제와 같은 라벨·구성으로 맞춘다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

const probe = window as unknown as { events: unknown[] }
probe.events = []

function Demo() {
  return (
    <main style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: 32, width: 480 }}>
      <Switch name="newsletter" onChange={detail => probe.events.push(detail)}>
        뉴스레터 받아보기
      </Switch>
      <Switch name="newsletter" defaultChecked disabled>
        Receive weekly newsletter
      </Switch>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
