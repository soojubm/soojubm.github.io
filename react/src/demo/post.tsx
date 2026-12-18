import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { PostItem, PostList, PostPager, PostPaywall } from '../components/post'

// 도메인 컴포넌트는 Lit 쪽에 문서 페이지가 없어, 시험이 같은 구성을 Lit 페이지에 직접 만들어 견준다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

const posts = [
  { href: '#a', heading: '첫 번째 글', category: '제품', datetime: '2026-03-05' },
  { href: '#b', heading: '두 번째 글은 제목이 조금 더 길어서 두 줄이 됩니다', category: '디자인' },
  { heading: '링크 없는 글', category: '공지', datetime: '2026-01-01' },
]

function Demo() {
  return (
    <main style={{ display: 'flex', flexDirection: 'column', gap: 40, padding: 32, width: 900 }}>
      <div data-demo="paywall">
        <p style={{ margin: 0, height: 320 }}>본문의 마지막 단락입니다.</p>
        <PostPaywall>
          <p style={{ margin: 0 }}>계속 읽으려면 구독하세요.</p>
        </PostPaywall>
      </div>
      <div data-demo="list">
        <PostList>
          {posts.map(post => (
            <PostItem key={post.heading} thumbnail="/test-photo.png" {...post} />
          ))}
        </PostList>
      </div>
      <div data-demo="pager">
        <PostPager
          previous={{ href: '#prev', title: '지난 글의 제목' }}
          next={{ href: '#next', title: '다음 글의 제목' }}
        />
      </div>
      <div data-demo="pager-next">
        <PostPager next={{ href: '#next', title: '다음 글만 있을 때' }} />
      </div>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
