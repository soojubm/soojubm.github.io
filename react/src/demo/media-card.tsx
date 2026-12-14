import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { MediaCard } from '../components/media-card'

// 도메인 컴포넌트는 Lit 쪽에 문서 페이지가 없어, 시험이 같은 구성을 Lit 페이지에 직접 만들어 견준다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

function Demo() {
  return (
    <main style={{ display: 'flex', gap: 16, padding: 32, width: 640 }}>
      <div data-demo="media-card" style={{ display: 'flex', gap: 16 }}>
        <MediaCard
          heading="기생충"
          subtitle="Parasite"
          director="봉준호"
          country="대한민국"
          year="2019"
        />
        <MediaCard heading="제목만 있는 카드" />
        <div style={{ width: 320 }}>
          <MediaCard
            heading="넓은 카드"
            subtitle="Wide"
            director="감독"
            country="일본"
            year="2001"
          />
        </div>
      </div>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
