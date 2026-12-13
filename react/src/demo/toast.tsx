import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { Button } from '../components/button'
import { Toast } from '../components/toast'

// Lit 문서 페이지(toast.html)의 예제와 같은 라벨·구성으로 맞춘다. 비교 e2e가 이름으로 짝을 짓는다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

const probe = window as unknown as { toggles: boolean[] }
probe.toggles = []

function Demo() {
  return (
    <main style={{ padding: 32 }}>
      <Button aria-controls="toast-saved">토스트 띄우기</Button>
      <Toast id="toast-saved" onToggle={({ open }) => probe.toggles.push(open)}>
        저장되었습니다.
      </Toast>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
