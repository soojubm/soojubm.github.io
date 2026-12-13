import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { Button } from '../components/button'
import { MenuItemAction, MenuItemGroup } from '../components/menu-item'
import { Sheet } from '../components/sheet'

// Lit 문서 페이지(sheet.html)의 예제와 같은 라벨·구성으로 맞춘다. 비교 e2e가 이름으로 짝을 짓는다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

const probe = window as unknown as { toggles: boolean[] }
probe.toggles = []

const paragraphStyle = {
  margin: 0,
  fontSize: 'var(--font-size-14)',
  lineHeight: 'var(--font-line-height-24)',
} as const

const actions = ['검색', '저장', '공유', '보관', '숨기기', '신고']

function Demo() {
  return (
    <main style={{ display: 'flex', gap: 8, padding: 32 }}>
      <Button aria-controls="top-sheet" aria-haspopup="dialog">
        Top
      </Button>
      <Button aria-controls="bottom-sheet" aria-haspopup="dialog">
        Bottom
      </Button>
      <Button aria-controls="left-sheet" aria-haspopup="dialog">
        Left
      </Button>
      <Button aria-controls="right-sheet" aria-haspopup="dialog">
        Right
      </Button>

      <Sheet id="top-sheet" placement="top" heading="Top Sheet">
        <p style={paragraphStyle}>
          상단 트리거에서 여는 검색·알림처럼 시작점이 위쪽인 흐름에 씁니다.
        </p>
      </Sheet>
      <Sheet
        id="bottom-sheet"
        placement="bottom"
        height="360px"
        heading="Bottom Sheet"
        primaryAction={{ label: '저장' }}
        secondaryAction={{ label: '취소' }}
        onToggle={({ open }) => probe.toggles.push(open)}
      >
        <MenuItemGroup size="large">
          {actions.map(label => (
            <MenuItemAction key={label} size="medium" label={label} />
          ))}
          <MenuItemAction size="medium" label="삭제" destructive />
        </MenuItemGroup>
      </Sheet>
      <Sheet id="left-sheet" placement="left" heading="Left Sheet">
        <p style={paragraphStyle}>왼쪽 패널 콘텐츠</p>
      </Sheet>
      <Sheet id="right-sheet" placement="right" heading="Right Sheet">
        <p style={paragraphStyle}>오른쪽 패널 콘텐츠</p>
      </Sheet>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
