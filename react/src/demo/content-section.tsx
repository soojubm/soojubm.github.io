import { StrictMode, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { ContentSection, ContentSectionList } from '../components/content-section'
import { Link } from '../components/link'
import { Text } from '../components/text'

// Lit 문서 페이지(content-section.html)의 예제와 같은 구성으로 맞춘다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

// 문서 페이지의 slot 자리 표시(fff-ui-placeholder variant="slot")와 같은 모양.
function Slot({ children }: { children: ReactNode }) {
  return (
    <div
      aria-hidden="true"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        height: 80,
        boxSizing: 'border-box',
        border: 'var(--border-width) dashed var(--foreground-subtle-color)',
        borderRadius: 'var(--border-radius)',
      }}
    >
      {children}
    </div>
  )
}

function Demo() {
  return (
    <main style={{ display: 'flex', flexDirection: 'column', gap: 48, padding: 32, width: 640 }}>
      <div data-demo="section">
        <ContentSection
          headingLevel={3}
          heading="섹션 제목"
          description="설명 아래에 목록과 본문이 이어집니다."
          texts={['항목마다 한 가지만 씁니다.', '순서가 중요하면 number를 씁니다.']}
          action={<Link href="./post.html">모두 보기</Link>}
        >
          <Slot>
            <Text size="12" weight="bold">
              slot: default — 본문
            </Text>
          </Slot>
        </ContentSection>
      </div>
      <div data-demo="list">
        <ContentSectionList>
          <ContentSection headingLevel={3} heading="구획">
            <ContentSectionList size="small">
              <ContentSection
                headingLevel={4}
                heading="하위 구획"
                description="좁은 간격으로 이어집니다."
              />
              <ContentSection
                headingLevel={4}
                heading="하위 구획"
                description="좁은 간격으로 이어집니다."
              />
            </ContentSectionList>
          </ContentSection>
          <ContentSection
            headingLevel={3}
            heading="다음 구획"
            description="넓은 간격으로 나뉩니다."
          />
        </ContentSectionList>
      </div>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
