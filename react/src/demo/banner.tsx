import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { AuthLayout } from '../components/auth-layout'
import { Banner } from '../components/banner'
import { Button } from '../components/button'
import { TextBlock } from '../components/text'

// 도메인 컴포넌트는 Lit 쪽에 문서 페이지가 없어, 시험이 같은 구성을 Lit 페이지에 직접 만들어 견준다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

const column = { display: 'flex', flexDirection: 'column', gap: 32 } as const

function Demo() {
  return (
    <main style={{ ...column, padding: 32, width: 960 }}>
      <div data-demo="text-block" style={column}>
        {(['1', '2', '3', '4'] as const).map(level => (
          <TextBlock
            key={level}
            level={level}
            heading={`제목 ${level}`}
            description="설명 문구입니다. 제목 아래에 한두 문장으로 이어집니다."
          />
        ))}
        <TextBlock
          level="1"
          heading="긴 설명 1"
          description="긴 설명 문구입니다. 너비 제한이 있는 설명은 이 정도로 길어지면 줄이 바뀌어야 하고, 가운데 정렬이면 각 줄이 가운데에 놓입니다. 문장을 충분히 늘려 한 줄에 다 들어가지 않게 합니다."
        />
        <TextBlock
          level="2"
          heading="긴 설명 2"
          description="긴 설명 문구입니다. 너비 제한이 있는 설명은 이 정도로 길어지면 줄이 바뀌어야 하고, 가운데 정렬이면 각 줄이 가운데에 놓입니다. 문장을 충분히 늘려 한 줄에 다 들어가지 않게 합니다."
        />
        <TextBlock
          level="2"
          centered
          heading="긴 설명 가운데"
          description="긴 설명 문구입니다. 너비 제한이 있는 설명은 이 정도로 길어지면 줄이 바뀌어야 하고, 가운데 정렬이면 각 줄이 가운데에 놓입니다. 문장을 충분히 늘려 한 줄에 다 들어가지 않게 합니다."
        />
        <TextBlock
          level="2"
          centered
          heading={'가운데 정렬\n두 줄 제목'}
          description="가운데에 놓는 설명 문구입니다."
        />
      </div>
      <div data-demo="banner" style={column}>
        <Banner
          heading="배너 제목"
          description="배너 설명입니다."
          action={<Button variant="primary">시작하기</Button>}
        />
        <Banner
          variant="primary"
          heading="강조 배너"
          description="강조 배경입니다."
          action={<Button>더 알아보기</Button>}
        />
        <Banner variant="ghost" heading="면 없는 배너" description="면이 없습니다." />
      </div>
      <div data-demo="auth-layout">
        <AuthLayout
          heading="Sign in to your account"
          description="Lorem Ipsum is simply dummy text."
        >
          <Button fullWidth>본문</Button>
        </AuthLayout>
      </div>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
