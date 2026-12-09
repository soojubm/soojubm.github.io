import { LitElement, css, html, type PropertyValues } from 'lit'
import { customElement, state } from 'lit/decorators.js'
import { createRef, ref } from 'lit/directives/ref.js'

import type { SearchField } from '@/components/common/input/semantics/searchfield'

import { ICON_NAMES } from '@/components/common'
import '@/components/common'
import '@/components/domains/search/search-result-empty'
import '@/components/domains/search/search-result-list'
import '@/components/domains/search/search-suggestion'
import { PagefindSearchController } from '@/components/layouts/navbar-search/pagefind-search-controller'
import '@/components/overlay/sheet'
import { uniqueId } from '@/utils'

// 팝오버·시트 같은 한글 음차는 문서 본문에 없어 결과가 비므로, 페이지 제목인 영어 컴포넌트명을 쓴다.
const POPULAR_KEYWORDS = ['Button', 'Input', 'Popover', 'Sheet', 'Tooltip', 'Toast']

function hasValue(target: EventTarget | null): target is HTMLInputElement | HTMLTextAreaElement {
  return target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement
}

@customElement('fff-navbar-search')
export class NavbarSearch extends LitElement {
  static styles = css`
    :host {
      display: inline-flex;
    }
  `
  @state() private open = false
  private search = new PagefindSearchController(this, { isActive: () => this.open })
  // 시트가 portal로 옮겨져 renderRoot 조회로는 닿지 않으므로 ref로 잡는다.
  private searchFieldRef = createRef<SearchField>()
  private readonly popularHeadingId = uniqueId('popular-search-heading')

  /* eslint-disable lit-a11y/no-autofocus -- 시트가 열릴 때 검색 입력으로 바로 들어가는 것이 이 표면의 목적이다. */
  render() {
    return html`
      <fff-icon-button
        icon=${ICON_NAMES.SEARCH}
        aria-label="검색"
        aria-expanded=${this.open ? 'true' : 'false'}
        @click=${this.handleSearchButtonClick}
      ></fff-icon-button>

      <fff-sheet
        placement="top"
        style="--backdrop-filter: blur(2px)"
        ?open=${this.open}
        @toggle=${this.handleSheetToggle}
      >
        <form role="search" style="display: flex; flex-direction: column; gap: var(--space-2)">
          <fff-searchfield
            ${ref(this.searchFieldRef)}
            autofocus
            placeholder="컴포넌트, 패턴을 검색하세요"
            .value=${this.search.query}
            @input=${this.handleSearchInput}
          ></fff-searchfield>
          ${this.search.query ? this.renderResults() : this.renderPopularKeywords()}
        </form>
      </fff-sheet>
    `
  }

  /* eslint-enable lit-a11y/no-autofocus */
  protected updated(changed: PropertyValues) {
    if (!changed.has('open')) return

    if (this.open) this.search.load()
    else this.search.reset(true)
  }

  private handleSearchButtonClick = () => {
    this.open = !this.open
  }
  // 시트가 배경·ESC·닫기 버튼으로 스스로 닫힌 경우도 이 이벤트로 상태를 맞춘다.
  private handleSheetToggle = (e: CustomEvent<{ open: boolean }>) => {
    this.open = e.detail.open
  }
  private handleSearchInput = (e: Event) => {
    this.search.setQuery(this.getInputValue(e))
  }
  // 누른 검색어 버튼은 결과로 바뀌며 사라지므로, 포커스를 검색 입력으로 옮겨 이어서 고칠 수 있게 한다.
  private handlePopularKeywordSelect = (e: CustomEvent<{ value: string }>) => {
    this.search.setQuery(e.detail.value)
    this.searchFieldRef.value?.focus()
  }

  private getInputValue(e: Event) {
    const detailValue = e instanceof CustomEvent ? e.detail?.value : undefined
    return detailValue ?? (hasValue(e.target) ? e.target.value : '')
  }

  private renderPopularKeywords() {
    return html`
      <fff-flex direction="column" gap="1">
        <fff-heading level="5" id=${this.popularHeadingId}>인기 검색어</fff-heading>
        <fff-search-suggestion-group
          aria-labelledby=${this.popularHeadingId}
          @search-suggestion-select=${this.handlePopularKeywordSelect}
        >
          ${POPULAR_KEYWORDS.map(
            keyword => html`
              <fff-search-suggestion>${keyword}</fff-search-suggestion>
            `,
          )}
        </fff-search-suggestion-group>
      </fff-flex>
    `
  }

  private renderResults() {
    if (this.search.searching) {
      return html`
        <fff-paragraph color="light">검색 중...</fff-paragraph>
      `
    }
    if (this.search.results.length === 0) {
      return html`
        <fff-search-result-empty query=${this.search.query}></fff-search-result-empty>
      `
    }
    return html`
      <fff-search-result-list
        heading="검색 결과"
        .results=${this.search.results}
      ></fff-search-result-list>
    `
  }
}
