import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { Slider } from '../components/slider'

// Lit 문서 페이지(slider.html)의 예제와 같은 라벨·구성으로 맞춘다. 비교 e2e가 이름으로 짝을 짓는다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

const probe = window as unknown as { events: unknown[] }
probe.events = []

function Demo() {
  return (
    <main style={{ padding: 32, width: 480 }}>
      <Slider
        name="price"
        min={0}
        max={100000}
        step={1000}
        defaultValue={50000}
        unit="원"
        onInput={({ value }) => probe.events.push({ type: 'input', value })}
        onChange={({ value }) => probe.events.push({ type: 'change', value })}
      >
        최대 가격
      </Slider>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
