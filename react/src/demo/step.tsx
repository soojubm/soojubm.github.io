import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { Button } from '../components/button'
import { Step } from '../components/step'
import { Text } from '../components/text'

// Lit 문서 페이지(step.html)의 Horizontal·Vertical 예제와 같은 구성으로 맞춘다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

function Demo() {
  return (
    <main style={{ display: 'flex', flexDirection: 'column', gap: 48, padding: 32, width: 640 }}>
      <div data-demo="horizontal">
        <Step
          items={[
            { label: '장바구니', active: true, 'aria-current': 'step' },
            { label: '결제' },
            { label: '주문완료' },
          ]}
        />
      </div>
      <div data-demo="vertical">
        <Step
          orientation="vertical"
          items={[
            {
              label: "I'm an engineer",
              active: true,
              content: (
                <div style={{ maxWidth: 'var(--layout-width-small)' }}>
                  <Text as="p" size="14">
                    대통령은 국가의 원수이며, 외국에 대하여 국가를 대표한다. 국가원로자문회의의
                    조직·직무범위 기타 필요한 사항은 법률로 정한다. 국가는 대외무역을 육성하며, 이를
                    규제·조정할 수 있다.
                  </Text>
                </div>
              ),
            },
            { label: 'I want to design from scratch', active: true, 'aria-current': 'step' },
            {
              label: 'One last thing ㅡ how will you use your prototpe?',
              content: (
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 12,
                    alignItems: 'flex-start',
                  }}
                >
                  <Text size="12" color="light">
                    (You can pick more than one)
                  </Text>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                    <Button>Share for feedback</Button>
                    <Button>Present live</Button>
                    <Button>Test with users</Button>
                  </div>
                </div>
              ),
            },
          ]}
        />
      </div>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
