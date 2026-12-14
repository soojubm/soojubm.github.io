import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { CastList, type CastMember } from '../components/cast-list'

// 도메인 컴포넌트는 Lit 쪽에 문서 페이지가 없어, 시험이 같은 구성을 Lit 페이지에 직접 만들어 견준다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

const casts: CastMember[] = [
  { name: '김서연', credit: '감독', href: '#director', imageSrc: '/test-photo.png' },
  { name: '박도윤', credit: '주연 · 이준', href: '#lead', imageSrc: '/test-photo.png' },
  { name: '이하린', credit: '조연 · 수아', href: '#support' },
]

function Demo() {
  return (
    <main style={{ padding: 32, width: 480 }}>
      <div data-demo="cast-list">
        <CastList casts={casts} />
      </div>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
