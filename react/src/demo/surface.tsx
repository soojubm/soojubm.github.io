import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import {
  Surface,
  type SurfaceBleed,
  type SurfaceRadius,
  type SurfaceVariant,
} from '../components/surface'

// Lit 문서 페이지(surface.html)의 Variant·Radius·Bleed 예제와 같은 구성으로 맞춘다. 안쪽 내용은 면의 스타일과 무관하므로 글만 둔다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

const variants: SurfaceVariant[] = ['outlined', 'filled', 'elevated', 'ghost']
const radii: SurfaceRadius[] = ['default', 'large']
const bleeds: SurfaceBleed[] = ['narrow', 'full']
const column = { display: 'flex', flexDirection: 'column', gap: 12 } as const

function Demo() {
  return (
    <main style={{ ...column, gap: 24, padding: '0 5vw', width: 480 }}>
      <div data-demo="variant" style={column}>
        {variants.map(variant => (
          <Surface key={variant} variant={variant}>
            {variant}
          </Surface>
        ))}
      </div>
      <div data-demo="radius" style={column}>
        {radii.map(radius => (
          <Surface key={radius} radius={radius}>
            {radius} radius
          </Surface>
        ))}
      </div>
      <div data-demo="bleed" style={column}>
        <Surface variant="paper" radius="large" bleed="narrow">
          narrow
        </Surface>
        <Surface variant="filled" bleed="full">
          full
        </Surface>
      </div>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
