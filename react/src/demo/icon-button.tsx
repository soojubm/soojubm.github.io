import { StrictMode, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { ICON_NAMES } from '../../../src/components/common/icon/icon-names'
import { IconButton } from '../components/icon-button'

// Lit 문서 페이지(icon-button.html)의 예제와 같은 라벨·구성으로 맞춘다. 비교 e2e가 이름으로 짝을 짓는다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

// 커스텀 엘리먼트 host가 flex 항목이던 자리와 맞춘다.
function Cell({ children }: { children: ReactNode }) {
  return <span>{children}</span>
}

const sectionStyle = { display: 'flex', gap: 8, alignItems: 'flex-start' } as const

function Demo() {
  return (
    <main style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: 32 }}>
      <h1>IconButton</h1>
      <section aria-label="Variant" style={sectionStyle}>
        <Cell>
          <IconButton
            variant="primary"
            icon={ICON_NAMES.FORWARD}
            aria-label="Primary"
            tooltipPlacement="bottom"
          />
        </Cell>
        <Cell>
          <IconButton
            variant="secondary"
            icon={ICON_NAMES.FORWARD}
            aria-label="Secondary"
            tooltipPlacement="bottom"
          />
        </Cell>
        <Cell>
          <IconButton
            variant="tertiary"
            icon={ICON_NAMES.FORWARD}
            aria-label="Tertiary"
            tooltipPlacement="bottom"
          />
        </Cell>
        <Cell>
          <IconButton
            variant="elevated"
            icon={ICON_NAMES.FORWARD}
            aria-label="Elevated"
            tooltipPlacement="bottom"
          />
        </Cell>
        <Cell>
          <IconButton
            variant="primary"
            destructive
            icon={ICON_NAMES.DELETE}
            aria-label="Destructive"
            tooltipPlacement="bottom"
          />
        </Cell>
      </section>
      <section aria-label="Size" style={sectionStyle}>
        <Cell>
          <IconButton icon={ICON_NAMES.CLOSE} size="medium" aria-label="medium" />
        </Cell>
        <Cell>
          <IconButton icon={ICON_NAMES.CLOSE} size="small" aria-label="small" />
        </Cell>
      </section>
      <section aria-label="State" style={sectionStyle}>
        <Cell>
          <IconButton
            variant="primary"
            icon={ICON_NAMES.FORWARD}
            aria-label="다음"
            tooltipPlacement="bottom"
            disabled
          />
        </Cell>
        <Cell>
          <IconButton
            icon={ICON_NAMES.LIKE}
            aria-label="좋아요"
            tooltipPlacement="bottom"
            disabled
          />
        </Cell>
        <Cell>
          <IconButton
            variant="elevated"
            icon={ICON_NAMES.BACK}
            aria-label="이전"
            tooltipPlacement="bottom"
            disabled
          />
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
