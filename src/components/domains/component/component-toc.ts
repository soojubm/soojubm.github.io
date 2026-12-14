import { LitElement, css, html, nothing } from 'lit'
import { customElement, state } from 'lit/decorators.js'
import { repeat } from 'lit/directives/repeat.js'

import '@/components/common'
import { MEDIA_QUERY } from '@/constants'
import { MediaQueryController } from '@/controllers/media-query-controller'
import { focusRingStyles, resetStyles } from '@/stylesheets/shared.styles'

interface ComponentTocItem {
  id: string
  heading: string
  isSemantic: boolean
}

// 자기 제목이 없는 본문 블록은 이 이름으로 목차에 올린다.
const BLOCK_HEADINGS: Record<string, string> = {
  'fff-component-feature-list': 'Features',
  'fff-component-guide': 'Guide',
  'fff-component-related': 'Related',
  'fff-component-references': 'References',
}
// 시멘틱 컴포넌트는 그룹을 만들지 않고 항목 이름 앞에 붙여 구분한다.
const SEMANTIC_PREFIX = 'Semantic - '
const TARGET_SELECTOR = [
  'fff-main > fff-component-feature-list',
  'fff-main > fff-component-guide',
  'fff-main > fff-component-section[heading]',
  'fff-main > fff-component-related',
  'fff-main > fff-component-references',
].join(', ')
// 페이지 맨 위(헤더·예시·props)로 이동하는 항목. 본문 바로가기와 같은 id를 쓴다.
const OVERVIEW_ITEM: ComponentTocItem = { id: 'main', heading: 'Overview', isSemantic: false }
// 목차로 이동한 섹션의 제목 위치(navbar 아래)에 걸친 섹션 중 가장 아래 것을 지금 읽는 섹션으로 본다.
const ACTIVE_ROOT_MARGIN = '-10% 0px -80% 0px'

@customElement('fff-component-toc')
export class ComponentToc extends LitElement {
  static styles = [
    resetStyles,
    css`
      :host {
        display: block;
        width: var(--layout-toc-width);
        position: fixed;
        top: calc(var(--navbar-height) + var(--layout-main-space-top));
        right: var(--layout-padding-inline);
        z-index: var(--material-zindex-chrome);
      }

      :host([hidden]) {
        display: none;
      }

      nav {
        display: flex;
        flex-direction: column;
        gap: var(--space-3);
      }

      ul {
        display: flex;
        list-style: none;
        flex-direction: column;
        gap: var(--space-1);
      }

      a {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--space-1);
        border-radius: var(--border-radius);
        color: var(--foreground-subtle-color);
      }

      /* 인디케이터 자리를 항상 차지해 선택이 바뀌어도 항목의 높이와 줄바꿈이 변하지 않게 한다. */
      a:not([aria-current]) fff-current-indicator {
        visibility: hidden;
      }

      a:hover,
      a[aria-current] {
        color: var(--foreground-base-color);
      }

      a:focus-visible {
        ${focusRingStyles};
      }
    `,
  ]
  @state() private items: ComponentTocItem[] = []
  @state() private activeId = OVERVIEW_ITEM.id
  private observer?: IntersectionObserver
  private media = new MediaQueryController(this, MEDIA_QUERY.laptop, matchesLaptop => {
    this.hidden = matchesLaptop
  })

  connectedCallback() {
    super.connectedCallback()
    this.collectSections()
  }

  disconnectedCallback() {
    super.disconnectedCallback()
    this.observer?.disconnect()
  }

  render() {
    return html`
      <nav aria-label="목차">
        <fff-text size="12" weight="bold" color="light" aria-hidden="true">목차</fff-text>
        <ul>
          ${repeat(
            this.items,
            item => item.id,
            item => this.renderItem(item),
          )}
        </ul>
      </nav>
    `
  }

  private renderItem({ id, heading, isSemantic }: ComponentTocItem) {
    const isActive = id === this.activeId

    return html`
      <li>
        <a
          href="#${id}"
          aria-current=${isActive ? 'location' : nothing}
          @click=${() => this.handleLinkClick(id)}
        >
          <fff-text size="12">${isSemantic ? SEMANTIC_PREFIX : ''}${heading}</fff-text>
          <fff-current-indicator></fff-current-indicator>
        </a>
      </li>
    `
  }

  private handleLinkClick(id: string) {
    this.activeId = id
  }

  private collectSections() {
    const targets = Array.from(document.querySelectorAll<HTMLElement>(TARGET_SELECTOR)).filter(
      target => !this.isEmptyReferences(target),
    )
    const usedIds = new Set<string>([OVERVIEW_ITEM.id])
    const items = targets.map(target => this.toItem(target, usedIds))
    this.items = [OVERVIEW_ITEM, ...items]
    this.observeSections(targets)
  }

  // 항목이 없으면 아무것도 그리지 않으므로 목차에서도 뺀다.
  private isEmptyReferences(target: HTMLElement) {
    if (target.localName !== 'fff-component-references') return false

    return !(target as HTMLElement & { items: unknown[] }).items.length
  }

  private toItem(target: HTMLElement, usedIds: Set<string>): ComponentTocItem {
    const heading = BLOCK_HEADINGS[target.localName] ?? target.getAttribute('heading') ?? ''
    target.id ||= this.createUniqueId(heading, usedIds)
    usedIds.add(target.id)
    const isSemantic = target.getAttribute('category') === 'semantic'
    return { id: target.id, heading, isSemantic }
  }

  private createUniqueId(heading: string, usedIds: Set<string>) {
    const base = heading.trim().toLowerCase().replace(/\s+/g, '-')
    const isTaken = (id: string) => usedIds.has(id) || !!document.getElementById(id)
    let id = base
    let count = 2
    while (isTaken(id)) {
      id = `${base}-${count}`
      count += 1
    }
    return id
  }

  private observeSections(targets: HTMLElement[]) {
    const intersecting = new Set<string>()
    this.observer = new IntersectionObserver(
      entries => {
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting) intersecting.add(target.id)
          else intersecting.delete(target.id)
        })
        const current = [...this.items].reverse().find(item => intersecting.has(item.id))
        if (current) {
          this.activeId = current.id
          return
        }
        // 첫 대상 위쪽, 즉 헤더·예시·props 구간으로 돌아오면 Overview가 현재 위치다.
        const isAboveFirst = targets[0].getBoundingClientRect().top > window.innerHeight * 0.2
        if (isAboveFirst) this.activeId = OVERVIEW_ITEM.id
      },
      { rootMargin: ACTIVE_ROOT_MARGIN },
    )
    targets.forEach(target => this.observer?.observe(target))
  }
}
