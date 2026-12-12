import { StrictMode, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { Button } from '../components/button'

// Lit 문서 페이지(button.html)의 예제와 같은 라벨·구성으로 맞춘다. 비교 e2e가 이름으로 짝을 짓는다.
const THEME_STORAGE_KEY = 'theme'
document.body.dataset.theme = localStorage.getItem(THEME_STORAGE_KEY) ?? 'light'

// 커스텀 엘리먼트 host가 flex 항목이 되던 것과 맞춘다. button이 직접 flex 항목이 되면 display가 blockify된다.
function Cell({ children }: { children: ReactNode }) {
  return <span>{children}</span>
}

function Demo() {
  return (
    <main style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: 32 }}>
      <h1>Button</h1>
      <section
        aria-label="Variant"
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 8 }}
      >
        <Cell>
          <Button variant="primary">primary</Button>
        </Cell>
        <Cell>
          <Button variant="secondary">secondary</Button>
        </Cell>
        <Cell>
          <Button variant="tertiary">tertiary</Button>
        </Cell>
        <Cell>
          <Button variant="primary" destructive>
            destructive
          </Button>
        </Cell>
      </section>
      <section
        aria-label="Size"
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 8 }}
      >
        <Cell>
          <Button variant="primary" size="large">
            large
          </Button>
        </Cell>
        <Cell>
          <Button variant="primary">medium</Button>
        </Cell>
      </section>
      <section
        aria-label="State"
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 8 }}
      >
        <Cell>
          <Button disabled>disabled</Button>
        </Cell>
      </section>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
