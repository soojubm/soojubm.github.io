import { StrictMode, useRef } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { Button } from '../components/button'
import { Form } from '../components/form'
import { TermsAgreement, type TermsAgreementHandle } from '../components/terms-agreement'

// 도메인 컴포넌트는 Lit 쪽에 문서 페이지가 없어, 시험이 같은 구성을 Lit 페이지에 직접 만들어 견준다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

declare global {
  interface Window {
    events: unknown[]
  }
}
window.events = []

const options = [
  { value: 'terms', label: '이용약관 동의 (필수)', required: true },
  { value: 'privacy', label: '개인정보 수집/이용 동의' },
  { value: 'third', label: '개인정보 제3자 제공 동의' },
]

function Demo() {
  const handle = useRef<TermsAgreementHandle>(null)

  return (
    <main style={{ display: 'flex', flexDirection: 'column', gap: 32, padding: 32, width: 480 }}>
      <div data-demo="terms">
        <TermsAgreement
          ref={handle}
          name="terms"
          options={options}
          onChange={detail => window.events.push({ type: 'change', detail })}
          onValidationChange={detail => window.events.push({ type: 'validation-change', detail })}
        >
          모두 동의합니다 (선택동의 포함)
        </TermsAgreement>
        <Button onClick={() => handle.current?.validate()}>검증</Button>
      </div>
      <div data-demo="form">
        <Form aria-label="가입" onSubmit={detail => window.events.push({ type: 'submit', detail })}>
          <TermsAgreement name="agreed" options={options} />
          <Button type="submit">가입</Button>
        </Form>
      </div>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
