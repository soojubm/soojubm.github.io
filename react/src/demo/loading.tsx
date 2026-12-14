import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { Spinner } from '../components/spinner'

// Lit 문서 페이지(loading.html)의 예제와 같은 구성으로 맞춘다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

function Demo() {
  return (
    <main style={{ padding: 32, width: 480 }}>
      <div style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
        <Spinner />
        <Spinner variant="section" label="불러오는 중" />
      </div>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
