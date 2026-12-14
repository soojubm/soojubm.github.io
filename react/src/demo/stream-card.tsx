import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { StreamCard } from '../components/stream-card'

// 도메인 컴포넌트는 Lit 쪽에 문서 페이지가 없어, 시험이 같은 구성을 Lit 페이지에 직접 만들어 견준다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

function Demo() {
  return (
    <main style={{ display: 'flex', flexDirection: 'column', gap: 48, padding: 32, width: 360 }}>
      <div data-demo="full">
        <StreamCard
          thumbnail="/test-photo.png"
          channel="듀단."
          heading="메이플 쇼케이스 다시보기 ㄷㄷ"
          avatar={{ src: '/test-photo.png' }}
          keywords={['한국어', '메이플스토리', 'CC', '듀단']}
        />
      </div>
      <div data-demo="plain">
        <StreamCard
          thumbnail="/test-photo.png"
          channel="kim seo yeon"
          heading="이미지 없는 채널과 아주 길어서 줄바꿈이 일어나야 하는 제목입니다 정말로 길어요"
          headingLevel={2}
        />
      </div>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
