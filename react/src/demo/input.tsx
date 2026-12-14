import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { Icon } from '../components/icon'
import { Textfield } from '../components/input'

// Lit 문서 페이지(input.html)의 Size·With Label·With Icon·State 예제와 같은 구성으로 맞춘다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

const probe = window as unknown as { events: unknown[] }
probe.events = []

const column = { display: 'flex', flexDirection: 'column', gap: 12 } as const

function Demo() {
  return (
    <main style={{ ...column, gap: 32, padding: 32, width: 480 }}>
      <div data-demo="size" style={column}>
        <Textfield placeholder="Default" onInput={detail => probe.events.push(detail)} />
        <Textfield size="small" placeholder="Small" />
      </div>
      <div data-demo="label" style={column}>
        <Textfield label="이메일" placeholder="name@example.com" />
        <Textfield
          label="이메일"
          description="가입 후에는 변경할 수 없어요."
          placeholder="name@example.com"
        />
        <Textfield label="배송 메시지" placeholder="직접 입력" optional />
      </div>
      <div data-demo="icon" style={column}>
        <Textfield placeholder="name@example.com" leading={<Icon name="letter" />} />
        <Textfield type="date" placeholder="YYYY. MM. DD." trailing={<Icon name="calendar" />} />
      </div>
      <div data-demo="state" style={column}>
        <Textfield placeholder="Placeholder" />
        <Textfield placeholder="Disabled" disabled />
        <Textfield
          defaultValue="Invalid"
          placeholder="Placeholder..."
          aria-invalid="true"
          validationText="이미 등록된 이메일입니다."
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
