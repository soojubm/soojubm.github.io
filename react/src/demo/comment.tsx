import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { CommentInput, CommentItem, CommentList } from '../components/comment'
import { Text } from '../components/text'

// 도메인 컴포넌트는 Lit 쪽에 문서 페이지가 없어, 시험이 같은 구성을 Lit 페이지에 직접 만들어 견준다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

declare global {
  interface Window {
    events: unknown[]
  }
}
window.events = []
const log = (type: string, detail?: unknown) => window.events.push({ type, detail })

function Demo() {
  return (
    <main style={{ display: 'flex', flexDirection: 'column', gap: 32, padding: 32, width: 560 }}>
      <div data-demo="list">
        <CommentList>
          <CommentItem
            avatar={{ src: '/test-photo.png' }}
            author="김서연"
            datetime="2026-01-14 18:20"
            replyLabel="답글"
            editable
            onReply={() => log('reply')}
            onEdit={() => log('edit')}
            onDelete={() => log('delete')}
            replies={
              <CommentItem
                avatar={{ src: '/test-photo.png' }}
                author="박도윤"
                datetime="2026-01-14 19:02"
              >
                <Text as="p">저도 같은 생각이에요.</Text>
              </CommentItem>
            }
          >
            <Text as="p">이 글 덕분에 많은 도움을 받았습니다. 정리해 주셔서 감사합니다.</Text>
          </CommentItem>
          <CommentItem
            avatar={{ src: '/test-photo.png' }}
            author="이하린"
            datetime="2026-01-15 08:41"
          >
            <Text as="p">좋은 글 잘 읽었습니다.</Text>
          </CommentItem>
        </CommentList>
      </div>
      <div data-demo="input">
        <CommentInput placeholder="댓글을 입력하세요" onSubmit={detail => log('submit', detail)} />
      </div>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
