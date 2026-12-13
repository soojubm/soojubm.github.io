/**
 * 제품에서 뜻이 고정된 아이콘의 의미 이름과 Pepicons Print 이름의 대응표.
 * 카테고리 묶음이 원본이고 ICON_NAMES는 이를 펼친 조회용 맵이므로,
 * 새 아이콘을 맞는 카테고리에 넣으면 문서 페이지의 목록에도 함께 나온다.
 */
export const ICON_CATALOG = {
  actions: {
    ADD: 'plus',
    ADD_CIRCLE: 'plus-circle-filled',
    DISMISS: 'times',
    CLOSE: 'times',
    COPY: 'duplicate',
    COPY_SUCCESS: 'checkmark',
    DELETE: 'trash',
    FILTER: 'sliders',
    IMPORT: 'cloud-down',
    MORE_ACTIONS: 'dots-y',
    SHOW_MORE: 'dots-x',
    RETRY: 'arrows-spin',
    SUBMIT: 'arrow-up',
    STOP: 'square',
    SHARE: 'share-android',
    CAMERA: 'camera',
    HIDE: 'eye-closed',
    VIEW: 'eye',
    GRID_VIEW: 'grid',
    LIST_VIEW: 'list',
  },

  navigations: {
    BACK: 'arrow-left',
    EXPAND: 'angle-down',
    FORWARD: 'arrow-right',
    HOME_PAGE: 'house',
    MENU: 'menu',
    PREVIOUS: 'arrow-left',
    NEXT: 'arrow-right',
    SIDEBAR_PAGE: 'hash',
    SCROLL_TOP: 'arrow-up',
    SCROLL_BOTTOM: 'arrow-down',
  },

  status: {
    ERROR: 'times-circle',
    DONE: 'checkmark-circle',
    INFO: 'info-circle',
    SUCCESS: 'checkmark-circle',
    WARNING: 'exclamation-circle',
    FAILURE: 'times-circle',
    IDLE: 'circle',
  },

  selection: {
    BOOKMARK: 'bookmark',
    BOOKMARK_SELECTED: 'bookmark-filled',
    CHECK: 'checkmark',
    FAVORITE: 'star',
    FAVORITE_SELECTED: 'star-filled',
    LIKE: 'heart',
    LIKE_SELECTED: 'heart-filled',
    THUMBS_UP: 'thumbs-up',
    THUMBS_DOWN: 'thumbs-down',
  },

  brand: {
    APPLE: 'simple-icons:apple',
    FACEBOOK: 'simple-icons:facebook',
    FIGMA: 'simple-icons:figma',
    GITHUB: 'simple-icons:github',
    GOOGLE: 'simple-icons:google',
    // Pepicons에는 브랜드 마크가 없어 simple-icons 세트에서 가져온다. Notion은 마크 대신 문서 단위인 file로 대신한다.
    NOTION: 'file',
    PINTEREST: 'simple-icons:pinterest',
  },

  setting: {
    SETTINGS: 'gear',
    LOG_OUT: 'leave',
    LOCK: 'lock-closed',
    USER: 'person',
    PROFILE: 'person-circle',
    NOTIFICATION: 'bell',
  },

  theme: {
    BRUTAL_MODE: 'square',
    DARK_MODE: 'moon',
    GLASS_MODE: 'water-drop',
    LIGHT_MODE: 'sun',
    PALETTE: 'paint-pallet',
    TEXT_SIZE: 'ruler',
  },

  // 컴포넌트 문서의 특성(Feature) 카드 아이콘. 키는 특성 이름이고, 같은 파일을 쓰는 다른 역할과 합치지 않는다.
  feature: {
    INTERACTIVE_ACTION: 'hand-point',
    INTERACTIVE_SELECTION: 'checkmark',
    INTERACTIVE_INPUT: 'pen',
    INTERACTIVE_FILE: 'cloud-down',
    GLANCEABLE: 'eye',
    STRUCTURAL: 'grid',
    CONTEXTUAL: 'pinpoint',
    REPRESENTATIVE: 'person-circle',
    MODALITY: 'monitor',
    TRANSIENT: 'stopwatch',
    STATEFUL_SEMANTIC: 'exclamation-circle',
    STATEFUL_SELECTION: 'checkmark-circle',
    STATEFUL_DATA: 'hourglass',
    DISCLOSURE: 'angle-down',
    GROUPABLE: 'list',
    HIERARCHICAL: 'flag',
  },

  etc: {
    AWARD: 'trophy',
    BOOK: 'book',
    CODE: 'code',
    COMPONENTS: 'grid',
    DOCUMENT: 'file',
    DOCUMENT_CHECK: 'clipboard-check',
    FLOWER: 'flower',
    TREND_UP: 'arrow-up-right',
    TREND_DOWN: 'arrow-down-right',
    EXTERNAL_LINK: 'arrow-up-right',
    VIDEO: 'television-play',
    BOX: 'gift',
    CREDIT_CARD: 'credit-card',
    CUBE_SCAN: 'eye-frame',
    DELIVERY: 'truck',
    GROUP: 'persons',
    MOUSE_BUTTON: 'hand-point',
    SPARKS: 'stars',
    WIFI: 'wifi',
    EMPTY: 'cup',
    COMMENT: 'text-bubble',
    MAIL: 'letter',
    SORT: 'down-up',
    DATE: 'calendar',
    SEARCH: 'loop',
    SUBTRACT: 'minus',
    TIMER: 'stopwatch',
    WINDOW: 'monitor',
  },
} as const

export const ICON_NAMES = {
  ...ICON_CATALOG.actions,
  ...ICON_CATALOG.navigations,
  ...ICON_CATALOG.status,
  ...ICON_CATALOG.selection,
  ...ICON_CATALOG.brand,
  ...ICON_CATALOG.setting,
  ...ICON_CATALOG.theme,
  ...ICON_CATALOG.feature,
  ...ICON_CATALOG.etc,
} as const

export type IconName = (typeof ICON_NAMES)[keyof typeof ICON_NAMES]

/** 상태 톤마다 쓰는 아이콘. 톤을 가진 컴포넌트와 Feedback 문서가 함께 참조한다. */
export const STATUS_ICONS = {
  success: ICON_NAMES.SUCCESS,
  info: ICON_NAMES.INFO,
  warning: ICON_NAMES.WARNING,
  error: ICON_NAMES.ERROR,
  done: ICON_NAMES.DONE,
} as const

export type StatusTone = keyof typeof STATUS_ICONS
