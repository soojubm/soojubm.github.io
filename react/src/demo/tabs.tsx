import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { TabList, TabPanel, Tabs } from '../components/tabs'

// Lit 문서 페이지(tab-list.html)의 예제와 같은 라벨·구성으로 맞춘다. 비교 e2e가 이름으로 짝을 짓는다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

const probe = window as unknown as { changes: unknown[] }
probe.changes = []
const record = (name: string) => (detail: { value: string }) =>
  probe.changes.push({ name, ...detail })

const daily = [
  { value: 'daily', label: '일간' },
  { value: 'weekly', label: '주간' },
  { value: 'monthly', label: '월간' },
]
const posts = [
  { value: 'posts', label: '게시글' },
  { value: 'comments', label: '댓글' },
  { value: 'bookmarks', label: '북마크' },
]
const menus = [
  { value: 'menu1', label: '첫 번째 메뉴' },
  { value: 'menu2', label: '두 번째 메뉴' },
  { value: 'menu3', label: '세 번째 메뉴' },
]

const group = { display: 'flex', flexDirection: 'column', gap: 12 } as const

function Demo() {
  return (
    <main style={{ display: 'flex', flexDirection: 'column', gap: 32, padding: 32, width: 480 }}>
      <Tabs defaultValue="daily" onChange={record('daily')}>
        <div style={group}>
          <TabList variant="pill" tabs={daily} />
          <TabPanel value="daily">
            <span aria-hidden="true">📅</span> 오늘 생성된 데이터...
          </TabPanel>
          <TabPanel value="weekly">
            <span aria-hidden="true">🗓️</span> 이번 주 누적 데이터...
          </TabPanel>
          <TabPanel value="monthly">
            <span aria-hidden="true">📊</span> 이번 달 정산 데이터...
          </TabPanel>
        </div>
      </Tabs>
      <Tabs defaultValue="posts" onChange={record('posts')}>
        <div style={group}>
          <TabList variant="text" tabs={posts} />
          <TabPanel value="posts">
            <span aria-hidden="true">📝</span> 작성한 게시글...
          </TabPanel>
          <TabPanel value="comments">
            <span aria-hidden="true">💬</span> 작성한 댓글...
          </TabPanel>
          <TabPanel value="bookmarks">
            <span aria-hidden="true">🔖</span> 저장한 북마크...
          </TabPanel>
        </div>
      </Tabs>
      <Tabs defaultValue="menu1" onChange={record('menu1')}>
        <div style={group}>
          <TabList variant="line" tabs={menus} />
          <TabPanel value="menu1">
            <span aria-hidden="true">🍎</span> 1번 콘텐츠 영역입니다.
          </TabPanel>
          <TabPanel value="menu2">
            <span aria-hidden="true">🍌</span> 2번 콘텐츠 영역입니다.
          </TabPanel>
          <TabPanel value="menu3">
            <span aria-hidden="true">🍇</span> 3번 콘텐츠 영역입니다.
          </TabPanel>
        </div>
      </Tabs>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
