import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { ToggleButton } from '../components/toggle-button'

// Lit 문서 페이지(toggle-button.html)의 예제와 같은 라벨·구성으로 맞춘다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

const probe = window as unknown as { events: unknown[] }
probe.events = []

function Demo() {
  return (
    <main style={{ padding: 32, width: 480 }}>
      <div style={{ display: 'flex', gap: 8 }}>
        <ToggleButton
          value="bookmark"
          icon="bookmark"
          defaultPressed
          onChange={detail => probe.events.push({ value: 'bookmark', ...detail })}
        >
          북마크
        </ToggleButton>
        <ToggleButton
          value="like"
          icon="heart"
          onChange={detail => probe.events.push({ value: 'like', ...detail })}
        >
          좋아요
        </ToggleButton>
        <ToggleButton value="notification" icon="bell">
          알림
        </ToggleButton>
        <ToggleButton
          value="disabled"
          disabled
          onChange={detail => probe.events.push({ value: 'disabled', ...detail })}
        >
          비활성
        </ToggleButton>
      </div>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
