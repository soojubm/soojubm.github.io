import { html } from 'lit'

import { ICON_NAMES } from '@/components/common'
import { renderPage } from '@/components/layouts/base-layouts'

import './section-heading.css'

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

const faqCategories: FaqCategory[] = [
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
        question: '결제 영수증은 어디서 확인하나요?',
        answer: '마이페이지 → 결제 내역에서 영수증을 확인하고 다운로드할 수 있습니다.',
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

const renderFaqCategory = ({ icon, label, description, items }: FaqCategory) => html`
  <fff-flex direction="column" gap="2">
    <h2>
      <fff-list-item
        .avatar=${{ variant: 'tertiary' }}
        size="medium"
        icon=${icon}
        label=${label}
        description=${description}
      ></fff-list-item>
    </h2>
    <fff-faq-list>
      ${items.map(
        ({ question, answer }) => html`
          <fff-faq-item question=${question} heading-level="3">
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
  <fff-main width="small">
    <fff-flex direction="column" gap="8">
      <fff-page-header
        heading="자주 묻는 질문"
        description="원하는 답을 찾지 못했다면 고객센터로 문의해 주세요."
      ></fff-page-header>

      <fff-content-section-list size="small">
        ${faqCategories.map(renderFaqCategory)}
      </fff-content-section-list>

      <fff-flex direction="column" align-items="center" gap="2">
        <fff-paragraph>원하는 답을 찾지 못하셨나요?</fff-paragraph>
        <fff-button variant="primary" @click=${handleContactClick}>문의하기</fff-button>
      </fff-flex>
    </fff-flex>
  </fff-main>
`

renderPage(main, { closeSidebar: true })
