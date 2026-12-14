import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { FaqItem, FaqList } from '../components/faq'
import { Text } from '../components/text'

// 도메인 컴포넌트는 Lit 쪽에 문서 페이지가 없어, 시험이 같은 구성을 Lit 페이지에 직접 만들어 견준다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

declare global {
  interface Window {
    events: unknown[]
  }
}
window.events = []

function Demo() {
  return (
    <main style={{ padding: 32, width: 896 }}>
      <div data-demo="faq">
        <FaqList>
          <FaqItem
            question="요금제는 언제든 바꿀 수 있나요?"
            headingLevel={4}
            onToggle={detail => window.events.push({ type: 'toggle', detail })}
          >
            <Text as="p">네, 설정에서 언제든 바꿀 수 있고 차액은 일할 계산됩니다.</Text>
            <a href="#faq-detail">자세히 보기</a>
          </FaqItem>
          <FaqItem question="환불은 가능한가요?" headingLevel={4} defaultOpen>
            <Text as="p">결제 후 7일 안에는 전액 환불됩니다.</Text>
          </FaqItem>
          <FaqItem question="팀 좌석은 어떻게 추가하나요?" headingLevel={4}>
            <Text as="p">관리 화면에서 좌석을 추가하면 다음 결제부터 반영됩니다.</Text>
          </FaqItem>
        </FaqList>
      </div>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
