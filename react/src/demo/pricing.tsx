import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { Button } from '../components/button'
import { PricingCard, PricingCardGroup } from '../components/pricing'
import { Tag } from '../components/tag'

// 도메인 컴포넌트는 Lit 쪽에 문서 페이지가 없어, 시험이 같은 구성을 Lit 페이지에 직접 만들어 견준다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

function Demo() {
  return (
    <main style={{ padding: 32, width: 896 }}>
      <div data-demo="pricing">
        <PricingCardGroup>
          <PricingCard
            plan="Free"
            description="개인이 가볍게 시작합니다."
            price="₩0"
            features={['프로젝트 3개', '기본 지원']}
            action={
              <Button fullWidth aria-label="Free 시작하기">
                시작하기
              </Button>
            }
          />
          <PricingCard
            plan="Pro"
            description="혼자서 꾸준히 쓰는 분께 맞습니다."
            price="₩9,900"
            period="월 결제"
            features={['프로젝트 무제한', '우선 지원', '버전 기록']}
            badge={<Tag tone="blue">인기</Tag>}
            action={
              <Button variant="primary" fullWidth aria-label="Pro 업그레이드">
                업그레이드
              </Button>
            }
          />
          <PricingCard
            plan="Team"
            description="팀이 함께 씁니다."
            price="₩29,900"
            period="월 결제 · 좌석당"
            features={['모든 Pro 기능', '권한 관리']}
            action={
              <Button fullWidth aria-label="Team 문의하기">
                문의하기
              </Button>
            }
          />
        </PricingCardGroup>
      </div>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
