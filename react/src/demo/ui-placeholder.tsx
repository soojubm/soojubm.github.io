import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { UiPlaceholder } from '../components/ui-placeholder'

// 도메인 컴포넌트는 Lit 쪽에 문서 페이지가 없어, 시험이 같은 구성을 Lit 페이지에 직접 만들어 견준다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

function Demo() {
  return (
    <main style={{ display: 'flex', flexDirection: 'column', gap: 40, padding: 32, width: 400 }}>
      <div data-demo="variants">
        <UiPlaceholder />
        <UiPlaceholder variant="avatar" />
        <UiPlaceholder variant="heading" />
        <UiPlaceholder variant="text" />
        <UiPlaceholder variant="slot">
          <span>여기에 내용</span>
        </UiPlaceholder>
      </div>
      <div data-demo="spaces">
        <UiPlaceholder space="0" />
        <UiPlaceholder space="4" />
        <UiPlaceholder space="12" />
        <UiPlaceholder space="section" />
      </div>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
