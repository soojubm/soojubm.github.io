import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { Textarea } from '../components/input'

// Lit 문서 페이지(textarea.html)의 Default·With Label·State 예제와 같은 구성으로 맞춘다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

const probe = window as unknown as { events: unknown[] }
probe.events = []

const column = { display: 'flex', flexDirection: 'column', gap: 12 } as const

function Demo() {
  return (
    <main style={{ ...column, gap: 32, padding: 32, width: 480 }}>
      <div data-demo="default" style={column}>
        <Textarea placeholder="자유롭게 적어주세요" onInput={detail => probe.events.push(detail)} />
      </div>
      <div data-demo="label" style={{ ...column, gap: 24 }}>
        <Textarea
          label="자기소개"
          description="200자 이내로 입력하세요."
          maxLength={200}
          placeholder="자유롭게 적어주세요"
        />
        <Textarea label="요청 사항" placeholder="직접 입력" optional />
      </div>
      <div data-demo="state" style={column}>
        <Textarea placeholder="Placeholder" />
        <Textarea placeholder="Disabled" disabled />
        <Textarea defaultValue="Invalid" aria-invalid="true" />
      </div>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
