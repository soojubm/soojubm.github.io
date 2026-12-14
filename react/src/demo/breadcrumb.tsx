import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { Breadcrumb } from '../components/breadcrumb'

// Lit 문서 페이지(breadcrumb.html)의 예제와 같은 구성으로 맞춘다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

function Demo() {
  return (
    <main style={{ padding: 32, width: 640 }}>
      <Breadcrumb
        items={[
          { label: '홈', href: '/' },
          { label: '페이지 이름', href: '#' },
          { label: '현재 페이지' },
        ]}
      />
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
