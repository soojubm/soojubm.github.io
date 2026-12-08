import { LitElement, html, nothing } from 'lit'
import { customElement, property, query, state } from 'lit/decorators.js'
import { ifDefined } from 'lit/directives/if-defined.js'
import { repeat } from 'lit/directives/repeat.js'

import type { IconButton } from '@/components/common/icon-button/icon-button'
import type { Scroll } from '@/components/common/scroll/scroll'

import '@/components/common'
import { ICON_NAMES } from '@/components/common/icon/icon-names'
import '@/components/layouts/app-sidebar/sidebar-page-link'
import '@/components/layouts/app-sidebar/sidebar-section'
import '@/components/layouts/app-sidebar/sidebar-user-menu'
import { sidebarStyles } from '@/components/layouts/app-sidebar/sidebar.styles'
import { MEDIA_QUERY } from '@/constants'
import { DisclosureController } from '@/controllers/disclosure-controller'
import { EscapeKeyController } from '@/controllers/escape-key-controller'
import { MediaQueryController } from '@/controllers/media-query-controller'
import { OutsideClickController } from '@/controllers/outside-click-controller'
import {
  HOME_NODE,
  SITEMAP,
  SITEMAP_SECTIONS,
  getNodePages,
  type SitemapItem,
  type SitemapNode,
  type SitemapSection,
} from '@/sitemap'
import { resetStyles } from '@/stylesheets/shared.styles'
import { getCurrentPageId, isCurrentPage } from '@/utils'
import { withOpenState } from '@/utils/open-state'
import { readStorage, writeStorage } from '@/utils/storage'

type SidebarGroup = Extract<SitemapNode, { type: 'group' }>
type SidebarStandalone = Extract<SitemapNode, { type: 'standalone' }>
/** sections: 레일에서 고른 섹션만 패널에 보인다. tree: 레일 없이 전체 목록을 한 줄로 보인다 */
type SidebarLayout = 'sections' | 'tree'

const LAYOUT_STORAGE_KEY = 'sidebarLayout'

const isGroup = (node: SitemapNode): node is SidebarGroup => node.type === 'group'
const isStandalone = (node: SitemapNode): node is SidebarStandalone => node.type === 'standalone'
const isVisibleItem = (item: SitemapItem) => !item.hideSidebar
const getPanelId = (section: SitemapSection) => `sidebar-panel-${section.id}`

const containsPage = (node: SitemapNode, pageId: string) =>
  getNodePages(node).some(item => item.id === pageId)

const findSectionOf = (pageId: string) =>
  SITEMAP_SECTIONS.find(section => section.nodes.some(node => containsPage(node, pageId)))

const readStoredLayout = (): SidebarLayout => {
  if (readStorage(LAYOUT_STORAGE_KEY) === 'tree') return 'tree'

  return 'sections'
}

@customElement('fff-sidebar')
export class Sidebar extends withOpenState(LitElement) {
  static styles = [resetStyles, sidebarStyles]
  /** 닫혀도 넓은 화면에서 레일을 남겨 본문을 그만큼 민다. 꺼 두면 닫힐 때 레일까지 숨는다 */
  @property({ type: Boolean, reflect: true }) rail = false
  // 레이아웃은 방문자가 고르는 표시 방식이라, 페이지를 옮겨도 유지되게 저장한다.
  @state() private layout = readStoredLayout()
  @query('fff-scroll') private scrollEl?: Scroll
  @query('fff-icon-button[aria-pressed]') private layoutToggle?: IconButton
  private currentPageId = getCurrentPageId()
  private currentSection = findSectionOf(this.currentPageId)
  @state() private selectedSectionId = this.currentSection?.id ?? SITEMAP_SECTIONS[0].id
  private disclosure = new DisclosureController(this)
  private escapeKey = new EscapeKeyController(this)
  // 이 너비 이하에서는 패널이 본문 위에 뜨므로, 연결될 때와 좁아질 때 닫는다.
  private overlayQuery = new MediaQueryController(this, MEDIA_QUERY.default, matches => {
    if (matches) this.close()
  })
  // 이 너비 이하에서는 레일도 패널과 함께 서랍으로 숨는다.
  private drawerQuery = new MediaQueryController(this, MEDIA_QUERY.narrow)
  private outsideClick = new OutsideClickController(this, () => this.close(), {
    open: () => this.open && this.overlayQuery.matches,
    getTrigger: () => this.disclosure.trigger,
  })

  render() {
    return html`
      <nav aria-label="전체 메뉴">
        ${this.renderRail()}
        <div class="panel" ?inert=${!this.open}>
          <fff-scroll direction="column">${this.renderPanelContent()}</fff-scroll>
          ${this.renderPanelLayoutToggle()}
          <fff-sidebar-user-menu
            name="soojubm"
            description="soojubm.github.io"
            .avatar=${{ src: '/src/images/soojubm.png' }}
          ></fff-sidebar-user-menu>
        </div>
      </nav>
    `
  }

  private renderRail() {
    if (this.layout === 'tree') return nothing

    return html`
      <div class="rail" ?inert=${this.isRailHidden}>
        <fff-list-item-group gap="2">
          ${this.renderHomeLink()}
          ${repeat(SITEMAP_SECTIONS, section => section.id, this.renderRailItem)}
        </fff-list-item-group>
        ${this.renderLayoutToggle()}
      </div>
    `
  }
  // 홈은 펼칠 패널이 없어 레일에서 바로 이동하는 링크다. 아이콘 링크 컴포넌트가 없어 섹션 버튼과 같은 모양을 직접 입힌다.
  private renderHomeLink() {
    const href = `${HOME_NODE.id}.html`

    return html`
      <fff-tooltip content=${HOME_NODE.title} placement="bottom-start">
        <a
          slot="trigger"
          class="home-link"
          href=${href}
          aria-label=${HOME_NODE.title}
          aria-current=${ifDefined(isCurrentPage(href) ? 'page' : undefined)}
        >
          <fff-icon name=${HOME_NODE.icon}></fff-icon>
        </a>
      </fff-tooltip>
    `
  }
  private renderRailItem = (section: SitemapSection) => {
    const isExpanded = this.open && section.id === this.selectedSectionId
    const isCurrent = section === this.currentSection

    return html`
      <fff-icon-button
        icon=${section.icon}
        aria-label=${section.title}
        aria-controls=${getPanelId(section)}
        aria-expanded=${String(isExpanded)}
        aria-current=${ifDefined(isCurrent ? 'true' : undefined)}
        data-section=${section.id}
        @click=${this.handleRailItemClick}
      ></fff-icon-button>
    `
  }
  private renderLayoutToggle() {
    return html`
      <fff-icon-button
        icon=${ICON_NAMES.LIST_VIEW}
        aria-label="전체 목록 보기"
        aria-pressed=${String(this.layout === 'tree')}
        @click=${this.handleLayoutToggleClick}
      ></fff-icon-button>
    `
  }
  // 전체 목록에서는 레일이 없어 전환 버튼이 패널 바닥으로 내려온다.
  private renderPanelLayoutToggle() {
    if (this.layout !== 'tree') return nothing

    return this.renderLayoutToggle()
  }
  private renderPanelContent() {
    if (this.layout === 'tree') return this.renderTree()

    return repeat(SITEMAP_SECTIONS, section => section.id, this.renderPanelSection)
  }
  private renderTree() {
    const standaloneNodes = SITEMAP.filter(isStandalone)
    const groupNodes = SITEMAP.filter(isGroup)

    return html`
      <div class="section">
        <fff-list-item-group gap="0">
          ${repeat(standaloneNodes, node => node.id, this.renderStandalone)}
        </fff-list-item-group>
        ${repeat(
          groupNodes,
          group => group.id,
          group => this.renderGroup(group, true),
        )}
      </div>
    `
  }
  private renderStandalone = (node: SidebarStandalone) => {
    if (node.children?.length) return this.renderStandaloneSection(node)

    return html`
      <fff-sidebar-page-link
        href="${node.id}.html"
        label=${node.title}
        icon=${node.icon}
        @click=${this.handlePageLinkClick}
      ></fff-sidebar-page-link>
    `
  }
  private renderStandaloneSection(node: SidebarStandalone) {
    const children = (node.children ?? []).filter(isVisibleItem)

    return html`
      <fff-sidebar-section
        label=${node.title}
        icon=${node.icon}
        ?open=${containsPage(node, this.currentPageId)}
      >
        ${repeat(children, item => item.id, this.renderItemLink)}
      </fff-sidebar-section>
    `
  }
  private renderPanelSection = (section: SitemapSection) => {
    const pages = section.nodes.filter(node => !isGroup(node)).flatMap(getNodePages)
    const groups = section.nodes.filter(isGroup)
    // 그룹이 하나뿐이면 레일의 섹션 이름이 그 이름을 겸한다.
    const labelsGroups = groups.length > 1

    return html`
      <div
        id=${getPanelId(section)}
        class="section"
        ?hidden=${section.id !== this.selectedSectionId}
      >
        ${this.renderPageList(pages)}
        ${repeat(
          groups,
          group => group.id,
          group => this.renderGroup(group, labelsGroups),
        )}
      </div>
    `
  }
  private renderGroup(group: SidebarGroup, labelled: boolean) {
    if (!labelled) return this.renderPageList(group.items)

    const headingId = `sidebar-group-${group.id}`

    return html`
      <div class="group">
        <fff-heading level="5" id=${headingId}>${group.title}</fff-heading>
        ${this.renderPageList(group.items, headingId)}
      </div>
    `
  }
  private renderPageList(items: SitemapItem[], labelledBy?: string) {
    const visibleItems = items.filter(isVisibleItem)
    if (!visibleItems.length) return nothing

    return html`
      <fff-list-item-group gap="0" aria-labelledby=${ifDefined(labelledBy)}>
        ${repeat(visibleItems, item => item.id, this.renderItemLink)}
      </fff-list-item-group>
    `
  }
  private renderItemLink = (item: SitemapItem) => html`
    <fff-sidebar-page-link
      icon=${ICON_NAMES.SIDEBAR_PAGE}
      href="${item.id}.html"
      label=${item.name}
      @click=${this.handlePageLinkClick}
    ></fff-sidebar-page-link>
  `

  // 좁은 화면에서는 서랍이, 레일을 남기지 않는 사이드바는 닫힐 때 레일까지 화면 밖으로 나간다.
  private get isRailHidden() {
    if (this.open) return false

    return !this.rail || this.drawerQuery.matches
  }

  // 바깥 스타일(본문을 미는 폭)이 레이아웃을 알 수 있게 host에 드러낸다.
  willUpdate(changedProperties: Map<string, unknown>) {
    if (changedProperties.has('layout')) this.setAttribute('layout', this.layout)
  }

  firstUpdated() {
    this.restoreScrollPosition()
  }

  private restoreScrollPosition() {
    const saved = readStorage('sidebarScroll')
    if (saved && this.scrollEl) this.scrollEl.scrollTop = Number(saved)
  }

  // 펼친 섹션을 다시 누르면 패널을 닫고, 다른 섹션을 누르면 그 섹션으로 바꿔 연다.
  private handleRailItemClick(event: Event) {
    const sectionId = (event.currentTarget as HTMLElement).dataset.section
    if (!sectionId) return

    if (this.open && sectionId === this.selectedSectionId) {
      this.close()
      return
    }

    this.selectSection(sectionId)
    this.show()
  }

  private selectSection(sectionId: string) {
    if (sectionId === this.selectedSectionId) return

    this.selectedSectionId = sectionId
    if (this.scrollEl) this.scrollEl.scrollTop = 0
  }

  // 바뀐 목록을 바로 보이도록 사이드바를 연다.
  private handleLayoutToggleClick() {
    const nextLayout: SidebarLayout = this.layout === 'tree' ? 'sections' : 'tree'

    this.layout = nextLayout
    writeStorage(LAYOUT_STORAGE_KEY, nextLayout)
    if (this.scrollEl) this.scrollEl.scrollTop = 0
    this.show()
    this.focusLayoutToggle()
  }

  // 버튼이 레일과 패널 사이를 옮겨 새로 그려지므로, 새 버튼이 자기 안을 다 그린 뒤 포커스를 옮긴다.
  private async focusLayoutToggle() {
    await this.updateComplete
    await this.layoutToggle?.updateComplete
    this.layoutToggle?.shadowRoot?.querySelector('button')?.focus()
  }

  private handlePageLinkClick() {
    this.saveScrollPosition()
  }

  private saveScrollPosition() {
    writeStorage('sidebarScroll', String(this.scrollEl?.scrollTop ?? 0))
  }
}
