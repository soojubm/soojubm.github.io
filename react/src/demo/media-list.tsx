import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { MediaList, type MediaItem, type MediaListFilter } from '../components/media-list'

// 도메인 컴포넌트는 Lit 쪽에 문서 페이지가 없어, 시험이 같은 구성을 Lit 페이지에 직접 만들어 견준다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

const countries = ['한국', '일본', '미국']

// 시험의 Lit 쪽과 같은 규칙으로 만든다.
const items: MediaItem[] = Array.from({ length: 130 }, (_, index) => ({
  releasedate: 1990 + (index % 30),
  titlekorean: `영화 ${index + 1}`,
  titleenglish: `Film ${index + 1}`,
  director: `감독 ${(index % 7) + 1}`,
  country: countries[index % 3],
  etc: '',
}))

const filters: MediaListFilter[] = [
  {
    label: '국가',
    options: countries.map(country => ({ value: country, label: country })),
    matches: (item, value) => item.country === value,
  },
  {
    label: '연대',
    options: [
      { value: '1990', label: '1990년대' },
      { value: '2000', label: '2000년대' },
    ],
    matches: (item, value) => Math.floor(item.releasedate / 10) * 10 === Number(value),
  },
]

function Demo() {
  return (
    <main style={{ display: 'flex', flexDirection: 'column', gap: 40, padding: 32, width: 640 }}>
      <div data-demo="list">
        <MediaList items={items} filters={filters} unit="편" />
      </div>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
