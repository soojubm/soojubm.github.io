import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import {
  RecentSearchList,
  SearchLink,
  SearchResultEmpty,
  SearchResultList,
  SearchSuggestion,
  SearchSuggestionGroup,
} from '../components/search'

// 도메인 컴포넌트는 Lit 쪽에 문서 페이지가 없어, 시험이 같은 구성을 Lit 페이지에 직접 만들어 견준다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

declare global {
  interface Window {
    events: unknown[]
  }
}
window.events = []
const log = (type: string, detail?: unknown) => window.events.push({ type, detail })

const results = [
  {
    href: '#button',
    label: 'Button',
    description: [
      { text: '양식 제출이나 저장처럼 ' },
      { text: '버튼', match: true },
      {
        text: '은 사용자 여정의 핵심 과업을 실행하는 컨트롤입니다. 레이블로 수행할 행동을 드러내고 누르는 즉시 작업을 실행하므로 사용자는 망설임 없이 다음 단계로 나아갑니다.',
      },
    ],
  },
  {
    href: '#icon-button',
    label: 'Icon Button',
    description: '아이콘 하나로 행동을 나타내는 버튼입니다.',
  },
  { href: '#plain', label: '설명 없는 결과' },
]

function Demo() {
  return (
    <main style={{ display: 'flex', flexDirection: 'column', gap: 40, padding: 32, width: 480 }}>
      <div data-demo="link">
        <SearchLink href="#search">컴포넌트, 패턴을 검색하세요</SearchLink>
      </div>
      <div data-demo="results">
        <SearchResultList heading="검색 결과" results={results} />
      </div>
      <div data-demo="empty">
        <SearchResultEmpty query="키워드">
          <SearchSuggestionGroup aria-label="추천 검색어">
            <SearchSuggestion onSearchSuggestionSelect={detail => log('suggestion', detail)}>
              버튼
            </SearchSuggestion>
            <SearchSuggestion
              value="button-group"
              onSearchSuggestionSelect={detail => log('suggestion', detail)}
            >
              버튼 그룹
            </SearchSuggestion>
            <SearchSuggestion onSearchSuggestionSelect={detail => log('suggestion', detail)}>
              아이콘 버튼
            </SearchSuggestion>
          </SearchSuggestionGroup>
        </SearchResultEmpty>
      </div>
      <div data-demo="recent">
        <RecentSearchList
          heading="최근 검색어"
          keywords={['버튼', '탭', '다이얼로그']}
          onRecentSearchSelect={detail => log('select', detail)}
          onRecentSearchRemove={detail => log('remove', detail)}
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
