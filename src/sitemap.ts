// webpack.config.js가 ts-node로 직접 로드하므로 @/ alias 대신 상대경로를 유지한다.
import { ICON_NAMES, type IconName } from './components/common/icon/icon-names'

export interface SitemapItem {
  id: string
  name: string
  badge?: string
  /** true면 페이지에서 navbar를 렌더하지 않는다 */
  hideNavbar?: boolean
  /** true면 사이드바 목록에서 숨긴다. 페이지는 그대로 빌드된다 */
  hideSidebar?: boolean
}

interface SitemapStandaloneNode {
  type: 'standalone'
  id: string
  title: string
  icon: IconName
  badge?: string
  /** 하위 페이지. 있으면 노드는 자기 페이지 없이 묶음 이름만 갖는다 */
  children?: SitemapItem[]
}

interface SitemapGroupNode {
  type: 'group'
  id: string
  title: string
  icon: IconName
  items: SitemapItem[]
}

export type SitemapNode = SitemapStandaloneNode | SitemapGroupNode

/** 사이드바 레일의 한 칸. 레일이 섹션을 보이고, 패널이 고른 섹션의 페이지를 보인다 */
export interface SitemapSection {
  id: string
  title: string
  icon: IconName
  nodes: SitemapNode[]
}

// 홈은 펼칠 페이지 목록이 없어 섹션에 넣지 않고, 레일이 바로 링크한다.
export const HOME_NODE: SitemapNode = {
  type: 'standalone',
  id: 'index',
  title: '홈',
  icon: ICON_NAMES.HOME_PAGE,
}

export const SITEMAP_SECTIONS: SitemapSection[] = [
  {
    id: 'foundations',
    title: 'Foundations',
    icon: ICON_NAMES.BOOK,
    nodes: [
      {
        type: 'standalone',
        id: 'foundations',
        title: 'Foundations',
        icon: ICON_NAMES.BOOK,
        children: [
          { id: 'layout', name: 'Layout' },
          { id: 'interaction', name: 'Interaction' },
          { id: 'pattern', name: 'Pattern' },
          { id: 'content', name: 'Content' },
        ],
      },
      {
        type: 'standalone',
        id: 'tokens',
        title: 'Tokens',
        icon: ICON_NAMES.PALETTE,
      },
      {
        type: 'standalone',
        id: 'word-list',
        title: 'Word list',
        icon: ICON_NAMES.DOCUMENT,
      },
      // 임시 숨김: Conventions 페이지 (src/pages/conventions)
      // {
      //   type: 'standalone',
      //   id: 'conventions',
      //   title: 'Conventions',
      //   icon: ICON_NAMES.DOCUMENT,
      // },
    ],
  },
  {
    id: 'components',
    title: 'Components',
    icon: ICON_NAMES.COMPONENTS,
    nodes: [
      {
        type: 'group',
        id: 'visual-information',
        title: 'Visual Information',
        icon: ICON_NAMES.FLOWER,
        items: [
          { id: 'avatar', name: 'Avatar' },
          { id: 'dot', name: 'Dot' },
          { id: 'text', name: 'Text' },
          { id: 'tag', name: 'Tag' },
          { id: 'image', name: 'Image' },
        ],
      },
      {
        type: 'group',
        id: 'structures',
        title: 'Structures',
        icon: ICON_NAMES.BOX,
        items: [
          { id: 'surface', name: 'Surface' },
          { id: 'separator', name: 'Separator' },
          { id: 'list-item', name: 'List Item' },
          { id: 'table', name: 'Table' },
          { id: 'content-section', name: 'Content Section' },
        ],
      },
      {
        type: 'group',
        id: 'actions',
        title: 'Actions',
        icon: ICON_NAMES.MOUSE_BUTTON,
        items: [
          { id: 'button', name: 'Button' },
          { id: 'icon-button', name: 'Icon Button' },
          { id: 'toggle-button', name: 'Toggle Button' },
          { id: 'menu-item', name: 'Menu Item' },
          { id: 'link', name: 'Link' },
        ],
      },
      {
        type: 'group',
        id: 'navigation',
        title: 'Navigation',
        icon: ICON_NAMES.MENU,
        items: [
          { id: 'tab-list', name: 'Tab List' },
          { id: 'top-bar', name: 'Top Bar' },
          { id: 'bottom-bar', name: 'Bottom Bar' },
          { id: 'breadcrumb', name: 'Breadcrumb' },
          { id: 'step', name: 'Step' },
        ],
      },
      {
        type: 'group',
        id: 'forms',
        title: 'Forms',
        icon: ICON_NAMES.DOCUMENT_CHECK,
        items: [
          { id: 'form', name: 'Form' },
          { id: 'checkbox', name: 'Checkbox' },
          { id: 'radio', name: 'Radio' },
          { id: 'switch', name: 'Switch' },
          { id: 'slider', name: 'Slider' },
          { id: 'input', name: 'Input' },
          { id: 'textarea', name: 'Textarea' },
          { id: 'file-uploader', name: 'File Uploader' },
        ],
      },
      {
        type: 'group',
        id: 'overlays',
        title: 'Overlays',
        icon: ICON_NAMES.COMMENT,
        items: [
          { id: 'tooltip', name: 'Tooltip' },
          { id: 'popover', name: 'Popover', badge: 'pattern' },
          { id: 'select', name: 'Select' },
          { id: 'sheet', name: 'Sheet', badge: 'pattern' },
          { id: 'dialog', name: 'Dialog' },
          { id: 'toast', name: 'Toast' },
        ],
      },
      {
        type: 'group',
        id: 'feedback',
        title: 'Feedback',
        icon: ICON_NAMES.NOTIFICATION,
        items: [
          { id: 'notice', name: 'Notice' },
          { id: 'loading', name: 'Loading' },
          { id: 'result', name: 'Result' },
        ],
      },
    ],
  },
  {
    id: 'pages',
    title: 'Pages',
    icon: ICON_NAMES.DOCUMENT,
    nodes: [
      {
        type: 'group',
        id: 'patterns',
        title: 'Pages',
        icon: ICON_NAMES.DOCUMENT,
        items: [
          { id: 'profile', name: 'User Profile' },
          { id: 'setting', name: 'Setting', hideNavbar: true },
          { id: 'class', name: 'Class' },
          { id: 'movie-detail', name: 'Movie Detail', hideSidebar: true },
          { id: 'chat', name: 'Chat', hideNavbar: true },
          { id: 'dashboard', name: 'Dashboard' },
          { id: 'product', name: 'Product' },
          { id: 'auth', name: 'Auth' },
          { id: 'post', name: 'Post' },
          { id: 'post-detail', name: 'Post Detail', hideSidebar: true },
          { id: 'checkout', name: 'Checkout', hideNavbar: true },
          { id: 'pricing', name: 'Pricing' },
          { id: 'contact', name: 'Contact' },
        ],
      },
    ],
  },
]

export const SITEMAP: SitemapNode[] = [
  HOME_NODE,
  ...SITEMAP_SECTIONS.flatMap(section => section.nodes),
]

/** 노드가 담은 페이지. children이 없는 standalone은 노드 자신이 페이지다. */
export const getNodePages = (node: SitemapNode): SitemapItem[] => {
  if (node.type === 'group') return node.items

  return node.children ?? [{ id: node.id, name: node.title }]
}

export const findSitemapItem = (id: string): SitemapItem | undefined => {
  for (const node of SITEMAP) {
    const item = getNodePages(node).find(item => item.id === id)
    if (item) return item
  }
  return undefined
}

/** 문서 페이지의 읽기 순서. 홈과 패턴 예시(Pages)는 문서 흐름에서 제외한다. */
const DOC_SEQUENCE: SitemapItem[] = SITEMAP.flatMap(node => {
  if (node.id === 'index' || node.id === 'patterns') return []

  return getNodePages(node)
})

export const findAdjacentDocs = (id: string) => {
  const index = DOC_SEQUENCE.findIndex(item => item.id === id)
  if (index < 0) return {}

  return { previous: DOC_SEQUENCE[index - 1], next: DOC_SEQUENCE[index + 1] }
}
