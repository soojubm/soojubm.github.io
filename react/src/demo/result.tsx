import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { Result } from '../components/result'
import { Text } from '../components/text'

// Lit 문서 페이지(result.html)의 예제와 같은 구성으로 맞춘다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

const probe = window as unknown as { events: string[] }
probe.events = []

// fff-meta-item-group(direction column)과 같은 줄 모양.
const metaStyle = { display: 'flex', justifyContent: 'space-between' } as const

function Demo() {
  return (
    <main style={{ padding: 32, width: 640 }}>
      <Result
        avatarIcon="clipboard-check"
        heading="주문을 확인해주세요."
        description="헌법재판소 재판관의 임기는 6년으로 하며, 법률이 정하는 바에 의하여 연임할 수 있다."
        primaryAction={{ label: '주문내역 보기', onClick: () => probe.events.push('primary') }}
        secondaryAction={{ label: '홈으로', onClick: () => probe.events.push('secondary') }}
      >
        <div role="group" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div style={metaStyle}>
            <Text as="p" size="14" color="light">
              주문일자
            </Text>
            <Text as="p" size="14">
              2019.08.10.
            </Text>
          </div>
          <div style={metaStyle}>
            <Text as="p" size="14" color="light">
              결제금액
            </Text>
            <Text as="p" size="14">
              ₩ 54,000
            </Text>
          </div>
        </div>
      </Result>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
