import { html, nothing } from 'lit'

import type { TableColumn } from '@/components/common'
import type { PricingCard } from '@/components/domains/pricing/pricing-card'

import { ICON_NAMES } from '@/components/common'
import { renderPage } from '@/components/layouts/base-layouts'

import './section-heading.css'

type BillingCycle = 'monthly' | 'yearly'
type PlanName = 'Free' | 'Pro' | 'Team'

interface PlanPrice {
  price: string
  period: string
}

interface PricingPlan {
  plan: PlanName
  description: string
  prices: Record<BillingCycle, PlanPrice>
  badge?: string
  features: string[]
  actionLabel: string
}

interface ComparisonRow {
  feature: string
  // true는 포함, false는 미포함, 문자열은 요금제마다 다른 값이다.
  values: Record<PlanName, boolean | string>
}

interface FaqItem {
  question: string
  answer: string
}

interface FaqCategory {
  icon: string
  label: string
  description: string
  items: FaqItem[]
}

const defaultCycle: BillingCycle = 'monthly'

// 무료 요금제는 청구하지 않으므로 결제 주기를 표시하지 않는다.
const freePrice: PlanPrice = { price: '₩ 0', period: '' }

// 연간은 월 환산가를 보여 월간과 바로 비교하게 하고, 실제 청구액은 주기 줄에 적는다.
const pricingPlans: PricingPlan[] = [
  {
    plan: 'Free',
    description: '기본 컴포넌트로 가볍게 시작',
    prices: { monthly: freePrice, yearly: freePrice },
    features: ['기본 컴포넌트 전체', '다크 모드', '상업 프로젝트에 사용'],
    actionLabel: '무료로 시작',
  },
  {
    plan: 'Pro',
    description: '완성된 화면으로 더 빠르게',
    prices: {
      monthly: { price: '₩ 12,000', period: '매월 청구' },
      yearly: { price: '₩ 10,000', period: '월 환산 · 매년 ₩ 120,000 청구' },
    },
    badge: 'Most Popular',
    features: [
      'Free의 모든 기능',
      '페이지 템플릿 14종',
      'Figma 디자인 키트',
      'Glass·Brutal 프리미엄 테마',
    ],
    actionLabel: '구독하기',
  },
  {
    plan: 'Team',
    description: '팀 전체가 같은 디자인 시스템으로',
    prices: {
      monthly: { price: '₩ 48,000', period: '매월 청구' },
      yearly: { price: '₩ 40,000', period: '월 환산 · 매년 ₩ 480,000 청구' },
    },
    features: ['Pro의 모든 기능', '최대 10명 사용', '브랜드 테마 만들기', '채팅으로 우선 지원'],
    actionLabel: '구독하기',
  },
]

// 기능 열만 너비를 정해 두면 요금제 열이 남는 폭을 똑같이 나눠 값끼리 나란히 비교된다.
// 좁은 화면에서도 칸마다 한 줄에 들어가도록 이름과 값을 짧게 쓴다. 한글은 음절 사이에서도 줄이 바뀐다.
const comparisonColumns: TableColumn[] = [
  { label: '기능', width: '33%' },
  ...pricingPlans.map(({ plan }) => ({ label: plan })),
]

const comparisonRows: ComparisonRow[] = [
  { feature: '기본 컴포넌트', values: { Free: true, Pro: true, Team: true } },
  { feature: '페이지 템플릿', values: { Free: false, Pro: '14종', Team: '14종' } },
  { feature: '디자인 키트', values: { Free: false, Pro: true, Team: true } },
  { feature: '다크 모드', values: { Free: true, Pro: true, Team: true } },
  { feature: '프리미엄 테마', values: { Free: false, Pro: true, Team: true } },
  { feature: '브랜드 테마', values: { Free: false, Pro: false, Team: true } },
  { feature: '상업적 사용', values: { Free: true, Pro: true, Team: true } },
  { feature: '사용 인원', values: { Free: '1명', Pro: '1명', Team: '10명' } },
  { feature: '지원', values: { Free: '커뮤니티', Pro: '이메일', Team: '채팅' } },
  { feature: '답변 시간', values: { Free: false, Pro: '2영업일', Team: '1영업일' } },
]

const faqCategories: FaqCategory[] = [
  {
    icon: ICON_NAMES.DOCUMENT_CHECK,
    label: '요금제',
    description: '이용 범위와 변경',
    items: [
      {
        question: '무료 요금제로 만든 서비스도 상업적으로 써도 되나요?',
        answer:
          '네. 기본 컴포넌트는 요금제와 관계없이 상업 프로젝트에 쓸 수 있습니다. 다만 유료 요금제의 템플릿과 디자인 키트를 그대로 다시 판매하거나 배포할 수는 없습니다.',
      },
      {
        question: '구독을 해지하면 이미 만든 화면은 어떻게 되나요?',
        answer:
          '구독 기간에 받은 템플릿과 디자인 키트로 만든 화면은 해지한 뒤에도 계속 쓸 수 있습니다. 새로 나오는 템플릿과 업데이트, 지원만 받을 수 없게 됩니다.',
      },
      {
        question: '쓰던 요금제를 중간에 바꿀 수 있나요?',
        answer:
          '상위 요금제로 바꾸면 바로 적용되고, 남은 기간만큼 차액을 계산해 청구합니다. 하위 요금제로 바꾸면 다음 결제일부터 적용됩니다.',
      },
    ],
  },
  {
    icon: ICON_NAMES.USER,
    label: '계정',
    description: '이메일과 비밀번호',
    items: [
      {
        question: '이메일 주소를 변경하고 싶어요.',
        answer: '마이페이지 → 계정 설정 → 이메일 변경에서 인증 후 변경할 수 있습니다.',
      },
      {
        question: '비밀번호를 잊어버렸어요.',
        answer: '로그인 화면의 비밀번호 찾기에서 가입한 이메일로 재설정 링크를 받을 수 있습니다.',
      },
    ],
  },
  {
    icon: ICON_NAMES.CREDIT_CARD,
    label: '주문·결제',
    description: '주문 취소와 영수증',
    items: [
      {
        question: '주문을 취소하고 싶어요.',
        answer:
          '배송 준비 전까지는 마이페이지 → 주문 내역에서 직접 취소할 수 있습니다. 이후에는 고객센터로 문의해 주세요.',
      },
      {
        question: '결제한 뒤에도 환불받을 수 있나요?',
        answer: '결제 후 7일 안에 템플릿이나 디자인 키트를 내려받지 않았다면 전액 환불해 드립니다.',
      },
      {
        question: '결제 영수증은 어디서 확인하나요?',
        answer: '마이페이지 → 결제 내역에서 영수증을 확인하고 다운로드할 수 있습니다.',
      },
      {
        question: '세금계산서를 발행받을 수 있나요?',
        answer: '결제 설정에 사업자 정보를 등록하면 결제할 때마다 세금계산서가 발행됩니다.',
      },
    ],
  },
  {
    icon: ICON_NAMES.DELIVERY,
    label: '배송',
    description: '배송 기간과 배송지',
    items: [
      {
        question: '배송은 얼마나 걸리나요?',
        answer:
          '결제 완료 후 평균 2~3일 이내에 배송됩니다. 도서산간 지역은 1~2일 추가될 수 있습니다.',
      },
      {
        question: '배송지를 변경할 수 있나요?',
        answer: '상품 준비 중 상태까지는 마이페이지에서 배송지를 변경할 수 있습니다.',
      },
    ],
  },
]

const renderBadge = (badge?: string) => {
  if (!badge) return nothing

  return html`
    <fff-tag slot="badge">
      <span aria-hidden="true">🔥</span>
      ${badge}
    </fff-tag>
  `
}

const renderPricingCard = (pricingPlan: PricingPlan) => {
  const { plan, description, prices, badge, features, actionLabel } = pricingPlan
  const { price, period } = prices[defaultCycle]
  // 배지를 단 추천 요금제만 primary로 두어 강조가 한곳에 모이게 한다.
  const actionVariant = badge ? 'primary' : 'secondary'

  return html`
    <fff-pricing-card
      plan=${plan}
      description=${description}
      price=${price}
      period=${period}
      .features=${features}
    >
      ${renderBadge(badge)}
      <fff-button
        slot="action"
        variant=${actionVariant}
        full-width
        aria-label="${plan} ${actionLabel}"
      >
        ${actionLabel}
      </fff-button>
    </fff-pricing-card>
  `
}

const renderComparisonValue = (value: boolean | string) => {
  if (value === true) {
    return html`
      <fff-icon name=${ICON_NAMES.CHECK} role="img" aria-label="포함"></fff-icon>
    `
  }

  if (value === false) {
    return html`
      <fff-text color="light" role="img" aria-label="미포함">—</fff-text>
    `
  }

  return value
}

const renderComparisonRow = ({ feature, values }: ComparisonRow) => html`
  <tr>
    <th scope="row">${feature}</th>
    ${pricingPlans.map(
      ({ plan }) => html`
        <td>${renderComparisonValue(values[plan])}</td>
      `,
    )}
  </tr>
`

// 섹션 제목 "자주 묻는 질문"이 h2라서 분류는 h3, 질문은 h4로 한 단계씩 내린다.
const renderFaqCategory = ({ icon, label, description, items }: FaqCategory) => html`
  <fff-flex direction="column" gap="2">
    <h3>
      <fff-list-item
        .avatar=${{ variant: 'tertiary' }}
        size="medium"
        icon=${icon}
        label=${label}
        description=${description}
      ></fff-list-item>
    </h3>
    <fff-faq-list>
      ${items.map(
        ({ question, answer }) => html`
          <fff-faq-item question=${question} heading-level="4">
            <fff-paragraph>${answer}</fff-paragraph>
          </fff-faq-item>
        `,
      )}
    </fff-faq-list>
  </fff-flex>
`

const handleContactClick = () => {
  window.location.href = './contact.html'
}

const main = html`
  <fff-main width="large">
    <fff-content-section-list>
      <fff-flex direction="column" align-items="center" gap="8">
        <fff-page-header
          centered
          heading="요금제"
          description="기본 컴포넌트는 무료로 쓰고, 완성된 화면과 디자인 키트가 필요할 때 구독하세요. 요금제는 언제든 바꿀 수 있습니다."
        ></fff-page-header>

        <fff-toggle-button-group
          id="billing-cycle"
          aria-label="결제 주기"
          value=${defaultCycle}
          .options=${[
            { value: 'monthly', label: '월간' },
            { value: 'yearly', label: '연간 · 2개월 무료' },
          ]}
        ></fff-toggle-button-group>

        <fff-pricing-card-group>${pricingPlans.map(renderPricingCard)}</fff-pricing-card-group>
      </fff-flex>

      <fff-flex direction="column" gap="4">
        <fff-text-block level="2" heading="요금제 비교"></fff-text-block>
        <fff-table
          caption="요금제별 기능 비교"
          .columns=${comparisonColumns}
          .rows=${comparisonRows.map(renderComparisonRow)}
        ></fff-table>
      </fff-flex>

      <fff-flex direction="column" gap="4">
        <fff-text-block level="2" heading="자주 묻는 질문"></fff-text-block>
        <fff-content-section-list size="small">
          ${faqCategories.map(renderFaqCategory)}
        </fff-content-section-list>
      </fff-flex>

      <fff-banner
        heading="10명이 넘는 팀이신가요?"
        description="사용 인원과 지원 범위를 조직에 맞춰 정해 드립니다."
      >
        <fff-button slot="action" variant="primary" @click=${handleContactClick}>
          도입 문의하기
        </fff-button>
      </fff-banner>
    </fff-content-section-list>
  </fff-main>
`

renderPage(main, { closeSidebar: true, initialize: setupBillingCycle })

function setupBillingCycle() {
  const toggle = document.querySelector('#billing-cycle')
  const cards = document.querySelectorAll<PricingCard>('fff-pricing-card')

  toggle?.addEventListener('change', event => {
    const cycle = (event as CustomEvent<{ value: BillingCycle }>).detail.value

    cards.forEach(card => {
      const pricingPlan = pricingPlans.find(({ plan }) => plan === card.plan)
      if (!pricingPlan) return

      const { price, period } = pricingPlan.prices[cycle]
      card.price = price
      card.period = period
    })
  })
}
