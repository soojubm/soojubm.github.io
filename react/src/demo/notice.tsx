import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { Notice } from '../components/notice'

// Lit 문서 페이지(notice.html)의 Variant·Action 예제와 같은 구성으로 맞춘다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

const probe = window as unknown as { events: string[] }
probe.events = []

const column = { display: 'flex', flexDirection: 'column', gap: 8 } as const

function Demo() {
  return (
    <main style={{ ...column, gap: 32, padding: 32, width: 640 }}>
      <div data-demo="variant" style={column}>
        <Notice variant="info" description="새 기능이 추가되었습니다." />
        <Notice
          variant="warning"
          description="바시니의 작품은 페라라 부르주아사회의 유대인 박해라는 깊은 상처에 기인한다는 점에서 정치적이다."
        />
        <Notice variant="error" description="인터넷에 연결되어 있지 않습니다." />
      </div>
      <div data-demo="action" style={column}>
        <Notice
          variant="warning"
          description="구독이 곧 만료됩니다. 결제 수단을 확인해 주세요."
          primaryAction={{ label: '갱신하기', onClick: () => probe.events.push('primary') }}
          secondaryAction={{ label: '나중에', onClick: () => probe.events.push('secondary') }}
          onDismiss={() => probe.events.push('dismiss-warning')}
        />
        <Notice
          variant="info"
          description="새 기능이 추가되었습니다."
          onDismiss={() => probe.events.push('dismiss-info')}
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
