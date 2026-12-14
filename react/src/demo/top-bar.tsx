import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { Button } from '../components/button'
import { Separator } from '../components/separator'
import { Text } from '../components/text'
import { TopBar } from '../components/top-bar'

// Lit 문서 페이지(top-bar.html)의 닫기·액션 예제와 같은 구성으로 맞춘다. 더보기 메뉴 예제는 옮기지 않았다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

const probe = window as unknown as { events: string[] }
probe.events = []

function Demo() {
  return (
    <main style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: 32, width: 640 }}>
      <TopBar nav="close" heading="상세 정보" onNavClick={() => probe.events.push('close')} />
      <Text>기존 흐름 위에 띄워 연 화면은 뒤로가기 대신 닫기 버튼으로 원래 흐름에 돌아갑니다.</Text>
      <Separator />
      <TopBar
        heading="컬렉션에 추가"
        onNavClick={() => probe.events.push('back')}
        action={<Button variant="tertiary">완료</Button>}
      />
      <Text>화면의 작업을 마치는 액션 하나는 텍스트 버튼으로 오른쪽 끝에 둡니다.</Text>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
