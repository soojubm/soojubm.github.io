import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { Tag, tagToneStyles, type TagTone } from '../components/tag'

// Lit 문서 페이지(tag.html)의 Tone·With Icon 예제와 같은 구성으로 맞춘다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

const tones = Object.keys(tagToneStyles) as TagTone[]
const row = { display: 'flex', flexWrap: 'wrap', gap: 4 } as const

function Demo() {
  return (
    <main style={{ display: 'flex', flexDirection: 'column', gap: 24, padding: 32, width: 480 }}>
      <div data-demo="tones" style={row}>
        {tones.map(tone => (
          <Tag key={tone} tone={tone}>
            {tone}
          </Tag>
        ))}
      </div>
      <div data-demo="icon">
        <Tag icon="checkmark-circle">Tag</Tag>
      </div>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
