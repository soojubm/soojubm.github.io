import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import temp from '../../../src/images/temp.png'
import { Image } from '../components/image'
import { Text } from '../components/text'

// Lit 문서 페이지(image.html)의 비율 예제·Caption 예제와 같은 구성으로 맞춘다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

const column = { display: 'flex', flexDirection: 'column', gap: 8 } as const

function Demo() {
  return (
    <main style={{ display: 'flex', flexDirection: 'column', gap: 48, padding: 32, width: 960 }}>
      <div
        data-demo="ratios"
        style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}
      >
        <div style={column}>
          <Text as="p" size="14">
            1:1
          </Text>
          <Image src={temp} alt="멋진 풍경" ratio="1:1" />
        </div>
        <div style={column}>
          <Text as="p" size="14">
            4:3
          </Text>
          <Image src={temp} alt="멋진 풍경" ratio="4:3" href="/video/1025" />
        </div>
        <div style={column}>
          <Text as="p" size="14">
            16:9
          </Text>
          <Image src={temp} alt="멋진 풍경" ratio="16:9" />
        </div>
        <div style={column}>
          <Text as="p" size="14">
            full
          </Text>
          <Image src={temp} alt="멋진 풍경" ratio="full" />
        </div>
      </div>
      <div data-demo="caption">
        <Image
          src={temp}
          alt="노을 지는 협재 해변"
          ratio="16:9"
          caption="제주 협재 해변, 2024년 봄"
        />
      </div>
      <div data-demo="missing">
        <Image alt="없는 이미지" />
      </div>
      <div data-demo="broken">
        <Image src="/nope.png" alt="깨진 이미지" />
      </div>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
