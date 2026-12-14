import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { BottomBar } from '../components/bottom-bar'

// Lit 문서 페이지(bottom-bar.html)의 예제와 같은 구성으로 맞춘다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

const probe = window as unknown as { events: unknown[] }
probe.events = []

function Demo() {
  return (
    <main style={{ padding: 32, width: 640 }}>
      <BottomBar
        items={[
          { label: '홈', href: '#', icon: 'house', active: true },
          { label: '검색', href: '#', icon: 'loop' },
          { label: '설정', href: '#', icon: 'gear' },
        ]}
        onChange={detail => probe.events.push(detail)}
      />
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
