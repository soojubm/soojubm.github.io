import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { Link } from '../components/link'

// Lit 문서 페이지(link.html)의 예제와 같은 구성으로 맞춘다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

function Demo() {
  return (
    <main style={{ padding: 32, width: 480 }}>
      <Link href="#" external>
        고래잡이
      </Link>
      <div style={{ marginTop: 24 }}>
        <Link href="#">같은 탭 링크</Link>
      </div>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
