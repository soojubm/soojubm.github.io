import { Fragment, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { Button } from '../components/button'
import { Popover, type PopoverPlacement } from '../components/popover'

// Lit 문서 페이지(popover.html)의 예제와 같은 라벨·구성으로 맞춘다. 비교 e2e가 이름으로 짝을 짓는다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

const probe = window as unknown as { toggles: boolean[] }
probe.toggles = []

const placements: PopoverPlacement[] = ['bottom-start', 'bottom-end', 'top-start', 'top-end']

// fff-paragraph(medium)와 같은 글자 모양
const paragraphStyle = {
  margin: 0,
  fontSize: 'var(--font-size-14)',
  lineHeight: 'var(--font-line-height-24)',
} as const

function Demo() {
  return (
    <main
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 8,
        alignItems: 'flex-start',
        padding: '300px 32px',
      }}
    >
      {placements.map(placement => (
        <Fragment key={placement}>
          <Button aria-controls={`popover-${placement}`}>{placement}</Button>
          <Popover
            id={`popover-${placement}`}
            placement={placement}
            onToggle={({ open }) => placement === 'bottom-start' && probe.toggles.push(open)}
          >
            <p style={paragraphStyle}>{placement}에 붙는 패널입니다.</p>
          </Popover>
        </Fragment>
      ))}
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
