import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { Dot, dotSizes, dotToneColors, type DotSize, type DotTone } from '../components/dot'

// Lit 문서 페이지(dot.html)의 Tone·Size 예제와 같은 구성으로 맞춘다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

const tones = Object.keys(dotToneColors) as DotTone[]
const sizes = Object.keys(dotSizes) as DotSize[]

function Demo() {
  return (
    <main style={{ display: 'flex', flexDirection: 'column', gap: 24, padding: 32, width: 480 }}>
      <div data-demo="tones" style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        {tones.map(tone => (
          <Dot key={tone} tone={tone} />
        ))}
      </div>
      <div data-demo="sizes" style={{ display: 'flex', gap: 16, alignItems: 'flex-end' }}>
        {sizes.map(size => (
          <Dot key={size} tone="blue" size={size} />
        ))}
      </div>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
