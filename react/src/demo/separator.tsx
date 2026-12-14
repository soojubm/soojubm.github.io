import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { Separator } from '../components/separator'

// Lit 문서 페이지(separator.html)의 예제와 같은 구성으로 맞춘다. 앞뒤 블록은 UiPlaceholder의 높이만 흉내 낸다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

const block = { height: 80, background: 'var(--background-subtle-color)' } as const

function Demo() {
  return (
    <main style={{ padding: 32, width: 480 }}>
      <div data-demo="element">
        <div style={block} />
        <Separator level="element">또는</Separator>
        <div style={block} />
      </div>
      <div data-demo="section">
        <div style={block} />
        <Separator level="section" />
        <div style={block} />
      </div>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
