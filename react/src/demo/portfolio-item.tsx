import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { PortfolioItem } from '../components/portfolio-item'

// 도메인 컴포넌트는 Lit 쪽에 문서 페이지가 없어, 시험이 같은 구성을 Lit 페이지에 직접 만들어 견준다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

declare global {
  interface Window {
    events: unknown[]
  }
}
window.events = []

const full = {
  label: '디자인 시스템',
  description: '컴포넌트와 토큰을 정리한 작업',
  src: '/test-photo.png',
  alt: '작업 화면',
  badge: 'NEW',
  datetime: '2026-03-05',
  keywords: ['Lit', 'React'],
}

function Demo() {
  return (
    <main style={{ display: 'flex', flexDirection: 'column', gap: 40, padding: 32, width: 360 }}>
      <div data-demo="grid">
        <PortfolioItem {...full} />
      </div>
      <div data-demo="list">
        <PortfolioItem {...full} layout="list" />
      </div>
      <div data-demo="plain">
        <PortfolioItem label="이미지 없는 항목">
          <span>덧붙이는 내용</span>
        </PortfolioItem>
      </div>
      <div
        data-demo="button"
        onClick={() => window.events.push({ type: 'click' })}
        onKeyDown={event => window.events.push({ type: 'keydown', detail: event.key })}
      >
        <PortfolioItem label="열리는 항목" aria-controls="sheet" aria-haspopup="dialog" />
      </div>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
