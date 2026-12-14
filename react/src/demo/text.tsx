import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { Text, type TextColor, type TextSize, type TextWeight } from '../components/text'

// Lit 문서 페이지(text.html)의 Size·Weight·Color·Max Lines 예제와 같은 문구로 맞춘다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

const sizes: TextSize[] = ['32', '24', '18', '14', '12']
const weights: TextWeight[] = ['medium', 'bold']
const colors: TextColor[] = ['inherit', 'light', 'danger']

const lines = {
  '1': '한 줄에서 말줄임되는 텍스트입니다. 목록의 제목이나 카드의 이름처럼 한 줄 높이를 유지해야 하는 자리에 사용하며, 영역을 넘치는 나머지 내용은 말줄임으로 생략됩니다.',
  '2': '두 줄까지 노출되는 텍스트입니다. 사용자는 핵심 내용을 빠르게 훑을 수 있고, 세부 내용은 상세 화면에서 확인할 수 있습니다. 반복되는 목록 안에서 설명 길이가 제각각일 때 높이를 맞추는 데 유용합니다. 사용자는 핵심 내용을 빠르게 훑을 수 있고, 세부 내용은 상세 화면에서 확인할 수 있습니다. 넘치는 내용은 말줄임으로 생략됩니다.',
  '3': '세 줄까지 노출되는 텍스트입니다. 너무 짧게 자르면 맥락이 사라지는 소개글이나 요약문에 적합합니다. 화면 안의 리듬은 유지하면서도 충분한 정보를 제공해야 할 때 사용합니다. 너무 짧게 자르면 맥락이 사라지는 소개글이나 요약문에 적합합니다. 화면 안의 리듬은 유지하면서도 충분한 정보를 제공해야 할 때 사용합니다.',
} as const

const column = { display: 'flex', flexDirection: 'column', gap: 4 } as const

function Demo() {
  return (
    <main style={{ ...column, gap: 24, padding: 32, width: 480 }}>
      <div data-demo="size" style={column}>
        {sizes.map(size => (
          <Text key={size} size={size}>
            font size {size}px
          </Text>
        ))}
      </div>
      <div data-demo="weight" style={column}>
        {weights.map(weight => (
          <Text key={weight} weight={weight}>
            font weight {weight}
          </Text>
        ))}
      </div>
      <div data-demo="color" style={column}>
        {colors.map(color => (
          <Text key={color} color={color}>
            color {color}
          </Text>
        ))}
      </div>
      <div data-demo="max-lines" style={{ ...column, gap: 12 }}>
        <Text as="p" maxLines="1">
          {lines['1']}
        </Text>
        <Text as="p" maxLines="2">
          {lines['2']}
        </Text>
        <Text as="p" maxLines="3">
          {lines['3']}
        </Text>
      </div>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
