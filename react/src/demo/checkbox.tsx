import { StrictMode, useRef } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { Checkbox, CheckboxGroup, type CheckboxHandle } from '../components/checkbox'

// Lit 문서 페이지(checkbox.html)의 예제와 같은 라벨·구성으로 맞춘다. 비교 e2e가 이름으로 짝을 짓는다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

// 비교 e2e가 이벤트와 검증을 Lit과 같은 방식으로 읽도록 창에 건다.
interface Probe {
  recorded: unknown[]
  validations: unknown[]
  validate?: () => boolean
}
const probe = window as unknown as Probe
probe.recorded = []
probe.validations = []

const sizeOptionsDefault = [
  { value: 'a', label: '기본 크기' },
  { value: 'b', label: '기본 크기' },
]
const sizeOptionsLarge = [
  { value: 'a', label: 'large 크기' },
  { value: 'b', label: 'large 크기' },
]
const stateOptions = [
  { value: 'unchecked', label: 'Unchecked' },
  { value: 'checked', label: 'Checked' },
  { value: 'disabled', label: 'Disabled', disabled: true },
  { value: 'disabled-checked', label: 'Disabled checked', disabled: true },
]

function Demo() {
  const single = useRef<CheckboxHandle>(null)
  probe.validate = () => single.current?.validate() ?? true

  return (
    <main style={{ display: 'flex', flexDirection: 'column', gap: 32, padding: 32, width: 480 }}>
      <h1>Checkbox</h1>
      <section aria-label="Size" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <CheckboxGroup
          name="size-default"
          options={sizeOptionsDefault}
          onChange={detail => probe.recorded.push(detail)}
        />
        <CheckboxGroup name="size-large" size="large" options={sizeOptionsLarge} />
      </section>
      <section aria-label="Single">
        <Checkbox
          ref={single}
          name="remember"
          value="remember"
          required
          onChange={detail => probe.recorded.push(detail)}
          onValidationChange={detail => probe.validations.push(detail)}
        >
          로그인 상태 유지
        </Checkbox>
      </section>
      <section aria-label="State" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <CheckboxGroup
          name="state"
          options={stateOptions}
          defaultValues={['checked', 'disabled-checked']}
        />
        <Checkbox indeterminate>Indeterminate</Checkbox>
      </section>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
