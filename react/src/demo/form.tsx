import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { Checkbox, CheckboxGroup } from '../components/checkbox'
import { Form, FormField } from '../components/form'
import { Passwordfield, Textarea, Textfield } from '../components/input'
import { RadioGroup } from '../components/radio'
import { Select } from '../components/select'

// Lit 문서 페이지(form.html)의 "제출과 검증" 예제와 같은 구성으로 맞춘다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

// 비교 e2e가 제출 값을 Lit과 같은 방식으로 읽도록 창에 건다.
const probe = window as unknown as { submitted: unknown[] }
probe.submitted = []

function Demo() {
  return (
    <main style={{ padding: 32, width: 480 }}>
      <Form
        aria-label="가입 정보"
        primaryAction={{ label: '저장' }}
        onSubmit={detail => probe.submitted.push(detail)}
      >
        <Textfield
          name="email"
          type="email"
          label="이메일"
          placeholder="soojubm@gmail.com"
          required
        />
        <Passwordfield name="password" label="비밀번호" minLength={8} required />
        <Select
          name="country"
          label="국가"
          options={[
            { value: 'kr', label: '대한민국' },
            { value: 'jp', label: '일본' },
          ]}
        />
        <FormField label="요금제">
          <RadioGroup
            name="plan"
            required
            options={[
              { value: 'basic', label: '베이직' },
              { value: 'premium', label: '프리미엄' },
            ]}
          />
        </FormField>
        <FormField label="관심 주제">
          <CheckboxGroup
            name="topics"
            required
            options={[
              { value: 'tech', label: '기술' },
              { value: 'design', label: '디자인' },
            ]}
          />
        </FormField>
        <Textarea name="bio" label="소개" minLength={10} required />
        <FormField>
          <Checkbox name="terms" required>
            이용약관에 동의합니다
          </Checkbox>
        </FormField>
      </Form>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
