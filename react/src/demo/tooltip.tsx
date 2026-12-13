import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { ICON_NAMES } from '../../../src/components/common/icon/icon-names'
import { Icon } from '../components/icon'
import { IconButton } from '../components/icon-button'
import { Tooltip } from '../components/tooltip'

// Lit 문서 페이지(tooltip.html)의 예제와 같은 라벨·구성으로 맞춘다. 비교 e2e가 이름으로 짝을 짓는다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

function Demo() {
  return (
    <main style={{ display: 'flex', flexDirection: 'column', gap: 32, padding: '120px 160px' }}>
      <div>
        <Tooltip content="제1항의 해임건의는 국회재적의원 3분의 1 이상의 발의에 의하여 국회재적의원 과반수의 찬성이 있어야 한다.">
          <span
            role="img"
            aria-label="해임건의 요건 도움말"
            tabIndex={0}
            style={{ display: 'inline-flex' }}
          >
            <Icon name="question-circle" />
          </span>
        </Tooltip>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <IconButton icon={ICON_NAMES.USER} aria-label="좌측 정렬" tooltipPlacement="bottom-start" />
        <IconButton icon={ICON_NAMES.USER} aria-label="가운데 정렬" tooltipPlacement="bottom" />
        <IconButton icon={ICON_NAMES.USER} aria-label="우측 정렬" tooltipPlacement="bottom-end" />
      </div>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
