import { html } from 'lit'

import type { TagTone } from '@/components/common/tag/tag.styles'

import './layout.css'

import '@/components/common/separator/separator'
import '@/components/domains/chart/chart-legend'
import '@/components/domains/component/component-notice'
import '@/components/domains/ui-placeholder/ui-placeholder'
import { code } from '@/components/domains/component'
import { renderPage } from '@/components/layouts/base-layouts'

type OverlayInfo = {
  name: string
  modal: boolean
  /** 표면이 role을 갖지 않으면 생략한다. */
  role?: string
  layer: string
  focus: boolean
  close: string[]
}

const anchoredOverlays: OverlayInfo[] = [
  {
    name: 'Popover',
    modal: false,
    layer: 'popover',
    focus: true,
    close: ['outside click', 'ESC', 'close()'],
  },
  {
    name: 'Select',
    modal: false,
    role: 'listbox',
    layer: 'popover',
    focus: true,
    close: ['outside click', 'ESC', 'option select'],
  },
  {
    name: 'Tooltip',
    modal: false,
    role: 'tooltip',
    layer: 'tooltip',
    focus: false,
    close: ['pointer leave', 'focus out'],
  },
]

const viewportOverlays: OverlayInfo[] = [
  {
    name: 'Dialog',
    modal: true,
    role: 'alertdialog',
    layer: 'sheet',
    focus: true,
    close: ['ESC', 'close()'],
  },
  {
    name: 'Sheet',
    modal: true,
    role: 'dialog',
    layer: 'sheet',
    focus: true,
    close: ['outside click', 'ESC', 'close button'],
  },
  {
    name: 'Toast',
    modal: false,
    role: 'status',
    layer: 'toast',
    focus: false,
    close: ['timeout'],
  },
]

/** 작은 화면 위에 anchored overlay가 놓이는 자리를 그린다. 패널이 트리거 옆에 붙는다. */
const renderAnchoredDiagram = () => html`
  <fff-figure-card
    class="overlay-figure-card"
    description="선호한 쪽에 공간이 모자라면 반대쪽으로 열려, 패널이 화면 밖으로 잘리지 않는다"
  >
    <div slot="figure" class="overlay-screen" data-kind="anchored">
      <span class="overlay-trigger"></span>
      <span class="overlay-panel"></span>
    </div>
    <fff-code-tag slot="tags">bottom-start</fff-code-tag>
  </fff-figure-card>
`

/** viewport overlay가 화면 기준으로 놓이는 다섯 자리를 한 화면에서 차례로 옮겨 가며 보이고, 지금 자리의 태그를 밝힌다. */
const renderViewportDiagram = () => html`
  <fff-figure-card
    class="overlay-figure-card"
    description="트리거 위치와 상관없이 화면 기준의 자리에서 열린다"
  >
    <div slot="figure" class="overlay-screen" data-kind="viewport">
      <span class="overlay-panel"></span>
    </div>
    ${['bottom', 'top', 'left', 'right'].map(
      placement => html`
        <fff-code-tag slot="tags" class="overlay-placement-tag" data-placement=${placement}>
          ${placement}
        </fff-code-tag>
      `,
    )}
  </fff-figure-card>
`

/** modal은 뒤 화면을 가리고, non-modal은 트리거 옆에 떠서 뒤 화면을 그대로 둔다. */
const renderModalContrast = () => html`
  <fff-grid columns="2" gap="4">
    <fff-figure-card
      class="overlay-figure-card"
      description="뒤 화면의 포커스와 스크롤을 막아 사용자가 overlay 안의 작업에만 머문다. 닫을 때 스크롤 위치를 되돌린다"
    >
      <div slot="figure" class="overlay-screen" data-kind="modal">
        <span class="overlay-panel"></span>
      </div>
      <fff-code-tag slot="tags" tone="orange">Modal</fff-code-tag>
      <fff-code-tag slot="tags">backdrop</fff-code-tag>
      <fff-code-tag slot="tags">inert</fff-code-tag>
      <fff-code-tag slot="tags">scroll lock</fff-code-tag>
    </fff-figure-card>
    <fff-figure-card
      class="overlay-figure-card"
      description="뒤 화면과 계속 상호작용할 수 있다. 포커스를 받는 popover는 Tab으로 나가면 닫고 포커스를 트리거로 되돌리며, 바깥을 눌러 닫을 때는 누른 곳의 포커스를 빼앗지 않는다"
    >
      <div slot="figure" class="overlay-screen" data-kind="anchored">
        <span class="overlay-trigger"></span>
        <span class="overlay-panel"></span>
      </div>
      <fff-code-tag slot="tags" tone="green">Non-modal</fff-code-tag>
      <fff-code-tag slot="tags">Tab Key</fff-code-tag>
      <fff-code-tag slot="tags">outside click</fff-code-tag>
    </fff-figure-card>
  </fff-grid>
`

const controllers = [
  ['DisclosureController', '트리거를 눌러 표면을 열고 닫으며 aria-expanded를 맞춘다'],
  [
    'SheetController',
    'viewport 기준 modal 표면의 스크롤 잠금·포커스 가두기·배경 클릭 닫기를 맡는다',
  ],
  ['AdaptiveOverlay', '넓은 화면에서는 popover로, 좁은 화면에서는 sheet로 목록을 연다'],
  ['AnchorController', '트리거의 위치를 재어 popover와 tooltip이 트리거 옆에 붙게 한다'],
  ['EscapeKeyController', 'ESC를 누르면 표면을 닫는다'],
  ['OutsideClickController', '표면 바깥을 누르면 닫는다'],
  ['ScrollLockController', 'modal이 열린 동안 뒤 화면의 스크롤을 잠그고 닫으면 위치를 되돌린다'],
  [
    'PortalController',
    '표면을 문서 끝의 portal 컨테이너로 옮겨 다른 요소에 가려지거나 잘리지 않게 한다',
  ],
] as const

/** overlay 하나의 이름과 분류 속성을 색으로 구분된 태그로 나열한다. */
const renderOverlay = (overlay: OverlayInfo) =>
  html`
    <fff-flex direction="column" gap="2">
      <fff-code-tag size="large" tone=${overlay.modal ? 'orange' : 'green'}>
        ${overlay.name}
      </fff-code-tag>
      <fff-tag-group>
        <fff-code-tag tone=${overlay.modal ? 'orange' : 'green'}>
          ${overlay.modal ? 'Modal' : 'Non-modal'}
        </fff-code-tag>
        ${overlay.role
          ? html`
              <fff-code-tag>role="${overlay.role}"</fff-code-tag>
            `
          : ''}
        <fff-code-tag>--material-zindex-${overlay.layer}</fff-code-tag>
        ${overlay.focus
          ? html`
              <fff-code-tag>focus move</fff-code-tag>
            `
          : ''}
        ${overlay.close.map(
          method => html`
            <fff-code-tag>${method}</fff-code-tag>
          `,
        )}
      </fff-tag-group>
    </fff-flex>
  `

interface LayerTier {
  token: string
  tone: TagTone
  role: string
}

/** 앞에 놓이는 층부터 뒤로 나열한다. 한 칸 뒤로 갈수록 오른쪽으로 물러난다. */
const layerTiers: LayerTier[] = [
  { token: 'toast', tone: 'pink', role: '알림. 항상 최상단' },
  { token: 'tooltip', tone: 'cyan', role: '가리키는 대상이 어느 표면에 있든 그 위에 보이는 설명' },
  {
    token: 'popover',
    tone: 'orange',
    role: '트리거에 앵커된 표면. sheet 안에서 열려도 그 위에 보임',
  },
  { token: 'sheet', tone: 'purple', role: 'viewport를 덮는 표면. sheet·dialog' },
  { token: 'backdrop', tone: 'orange', role: 'modal 표면 뒤 화면을 덮는 dim 레이어' },
  { token: 'chrome', tone: 'blue', role: '화면에 고정된 내비게이션·툴바' },
  { token: 'base · elevated', tone: 'default', role: '콘텐츠 안에서 형제보다 살짝 뜨는 로컬 정도' },
]

const renderLayerTier = ({ token, tone, role }: LayerTier, index: number) => html`
  <fff-flex
    class="layer-tier"
    style=${`--layer-depth: ${index}`}
    direction="column"
    align-items="flex-start"
    gap="1"
  >
    <fff-code-tag size="large" tone=${tone}>${token}</fff-code-tag>
    <fff-caption>${role}</fff-caption>
  </fff-flex>
`

type PlaneShape = 'content' | 'topbar' | 'sidebar' | 'bottombar' | 'overlay'

interface AppShellLayer {
  token: string
  tone: TagTone
  members: string
  shapes: PlaneShape[]
}

/** 앱 셸 예제를 층별로 떼어 낸 그림. 앞에 놓이는 층부터 나열한다. */
const appShellLayers: AppShellLayer[] = [
  { token: 'toast', tone: 'pink', members: 'Overlay', shapes: ['overlay'] },
  {
    token: 'chrome',
    tone: 'blue',
    members: 'Top Bar · Bottom Bar · Sidebar',
    shapes: ['topbar', 'bottombar', 'sidebar'],
  },
  { token: 'base', tone: 'default', members: 'Content', shapes: ['content'] },
]

/** 뒤 층부터 그려야 앞 층이 위에 겹친다. */
const renderAppShellLayerDiagram = () => html`
  <div
    class="layer-diagram"
    role="img"
    aria-label="앱 셸의 층: ${appShellLayers
      .map(({ token, members }) => `${members} ${token}`)
      .join(', ')}"
  >
    ${[...appShellLayers].reverse().map(
      ({ token, tone, members, shapes }) => html`
        <div
          class="layer-diagram-row"
          style=${`--layer-index: ${appShellLayers.findIndex(layer => layer.token === token)}`}
        >
          <div class="layer-diagram-plane">
            ${shapes.map(
              shape => html`
                <span class="layer-diagram-shape" data-shape=${shape}></span>
              `,
            )}
          </div>
          <span class="layer-diagram-leader" aria-hidden="true"></span>
          <fff-flex direction="column" align-items="flex-start" gap="1">
            <fff-code-tag size="large" tone=${tone}>${token}</fff-code-tag>
            <fff-caption>${members}</fff-caption>
          </fff-flex>
        </div>
      `,
    )}
  </div>
`

const placementTypeCode = `// popover · select
type PopoverPlacement = 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end'

// tooltip: 트리거 아래에 뜨고 정렬만 고른다
type TooltipPlacement = 'bottom' | 'bottom-start' | 'bottom-end'

// sheet: 화면의 가장자리. dialog는 위치 값 없이 화면 가운데에 열린다.
type SheetPlacement = 'top' | 'right' | 'bottom' | 'left'`

/** 간격 자리. 토큰을 알려 줄 자리에만 태그를 얹어, 태그가 간격의 한가운데에 걸치게 한다. */
const renderSpacingGap = (level: 'section' | 'group' | 'element', token?: string) => html`
  <span class="spacing-gap" data-level=${level}>
    ${token
      ? html`
          <fff-code-tag>${token}</fff-code-tag>
        `
      : ''}
  </span>
`

const renderSpacingElement = () => html`
  <fff-ui-placeholder></fff-ui-placeholder>
`

/** 첫 그룹의 첫 요소 사이에만 토큰을 적고 나머지는 같은 간격만 둔다. */
const renderSpacingGroup = (token?: string) => html`
  <div class="spacing-group">
    ${renderSpacingElement()}${renderSpacingGap('element', token)}${renderSpacingElement()}
    ${renderSpacingGap('element')}${renderSpacingElement()}
  </div>
`

const renderSpacingSection = (labeled = false) => html`
  <div class="spacing-section">
    ${renderSpacingGroup(labeled ? '--space-2' : undefined)}${renderSpacingGap(
      'group',
      labeled ? '--space-4' : undefined,
    )}${renderSpacingGroup()}
  </div>
`

/** 앞의 섹션들과 형태가 완전히 다른 가운데 정렬 모듈로, 맥락이 바뀌었음을 보여 준다. */
const renderSpacingOtherContext = () => html`
  <div class="contrast-module">
    <fff-ui-placeholder variant="avatar"></fff-ui-placeholder>
    <fff-ui-placeholder variant="heading"></fff-ui-placeholder>
    <fff-ui-placeholder variant="text"></fff-ui-placeholder>
  </div>
`

/** 같은 두 요소를 거리만 달리해 놓아, 가까울수록 관계가 강하고 멀수록 독립됨을 보인다. */
const renderProximityDiagram = () => html`
  <fff-example-stage full-width>
    <fff-grid columns="3" gap="6">
      ${[
        {
          label: '그룹·리스트',
          caption: '하나로 묶여 읽힙니다',
          gap: renderSpacingGap('element', '--space-2'),
        },
        {
          label: '섹션',
          caption: '관계가 약해집니다',
          gap: renderSpacingGap('section', '--space-section'),
        },
        {
          label: '구분선',
          caption: '서로 독립됩니다',
          gap: html`
            <fff-separator level="section"></fff-separator>
          `,
        },
      ].map(
        ({ label, caption, gap }) => html`
          <fff-flex direction="column" align-items="stretch" gap="3">
            <fff-flex direction="column" align-items="flex-start" gap="1">
              <fff-code-tag>${label}</fff-code-tag>
              <fff-caption>${caption}</fff-caption>
            </fff-flex>
            <div class="spacing-section">
              <div class="spacing-group">
                ${renderSpacingElement()}${gap}${renderSpacingElement()}
              </div>
            </div>
          </fff-flex>
        `,
      )}
    </fff-grid>
  </fff-example-stage>
`

/** 같은 형태의 섹션 둘은 간격으로, 형태가 다른 맥락과는 구분선으로 구획한 한 화면을 그린다. */
const renderSpacingOverview = () => html`
  <fff-example-stage full-width>
    <fff-flex direction="column">
      ${renderSpacingSection(true)}${renderSpacingGap(
        'section',
        '--space-section',
      )}${renderSpacingSection()}
      <fff-separator level="section"></fff-separator>
      ${renderSpacingOtherContext()}
    </fff-flex>
  </fff-example-stage>
`

const renderUsageTags = (tags: string[] = []) =>
  tags.map(
    tag =>
      html`
        <fff-tag>${tag}</fff-tag>
      `,
  )

/** 화면 폭을 나타내는 트랙 위에, 본문이 차지하는 너비만큼의 막대를 가운데에 놓는다. */
const widthExample = (options: {
  /** 캡션이 가리키는 페이지 성격에 해당하는 용도들. */
  tags?: string[]
  token: string
  /** 이 너비를 정하는 레이아웃 토큰 이름. */
  widthToken?: string
  category: number
  tone: TagTone
  maxWidth?: string
  links: [href: string, label: string][]
}) => html`
  <fff-flex direction="column" gap="2">
    <div class="width-track">
      <div
        class="width-extent"
        style=${options.maxWidth
          ? `max-width: calc(${options.maxWidth} + 2 * var(--layout-padding-inline))`
          : ''}
      >
        <div class="width-extent-row">
          <div class="width-gutter"><fff-text size="12">5vw</fff-text></div>
          <div
            class="width-bar"
            style=${`--width-bar-background-color: var(--category-${
              options.category
            }-background-color);${options.maxWidth ? ` max-width: ${options.maxWidth}` : ''}`}
          >
            <fff-code-tag tone=${options.tone}>${options.token}</fff-code-tag>
          </div>
          <div class="width-gutter"><fff-text size="12">5vw</fff-text></div>
        </div>
      </div>
    </div>
    <fff-tag-group>
      ${options.widthToken
        ? html`
            <fff-code-tag>${options.widthToken}</fff-code-tag>
          `
        : ''}
      ${renderUsageTags(options.tags)}
    </fff-tag-group>
    <fff-flex gap="3" wrap="wrap">
      ${options.links.map(
        ([href, label]) =>
          html`
            <fff-link href=${href}>${label}</fff-link>
          `,
      )}
    </fff-flex>
  </fff-flex>
`

/** 화면 배경만 달리한 작은 화면으로 배경 대비를 보인다. 본문 막대는 같은 모양으로 둔다. */
const renderBackgroundExample = (options: {
  description: string
  tags?: string[]
  background: 'default' | 'subtle'
}) => html`
  <fff-figure-card class="overlay-figure-card" description=${options.description}>
    <div
      slot="figure"
      class="background-screen"
      data-subtle=${options.background === 'subtle' ? 'true' : 'false'}
    >
      <div class="width-bar" data-outlined></div>
    </div>
    <fff-code-tag slot="tags">background='${options.background}'</fff-code-tag>
    ${(options.tags ?? []).map(
      tag => html`
        <fff-tag slot="tags">${tag}</fff-tag>
      `,
    )}
  </fff-figure-card>
`

/** 왼쪽 정렬로 흐르는 본문 사이에 가운데 정렬 모듈을 끼워, 정렬의 대비를 한 화면에 그린다. */
const renderAlignmentContrast = () => {
  const renderFlow = (tag: string) => html`
    <div class="contrast-flow">
      <fff-code-tag>${tag}</fff-code-tag>
      <fff-ui-placeholder variant="heading"></fff-ui-placeholder>
      <fff-ui-placeholder variant="text"></fff-ui-placeholder>
      <fff-ui-placeholder variant="text"></fff-ui-placeholder>
    </div>
  `

  return html`
    <fff-example-stage>
      <div class="contrast-page">
        ${renderFlow('text-align: start')}
        <div class="contrast-module">
          <fff-code-tag tone="blue">text-align: center</fff-code-tag>
          <fff-ui-placeholder variant="avatar"></fff-ui-placeholder>
          <fff-ui-placeholder variant="heading"></fff-ui-placeholder>
          <fff-ui-placeholder variant="text"></fff-ui-placeholder>
        </div>
        ${renderFlow('text-align: start')}
      </div>
    </fff-example-stage>
  `
}

const main = html`
  <fff-main>
    <fff-page-header
      heading="Layout"
      description="페이지 너비, 요소 사이의 간격, 화면 위로 뜨는 overlay의 층위를 정합니다. 이 신호들은 장식이 아니라 페이지의 성격과 작업 맥락을 드러내므로, 사용자는 의식하지 못해도 맥락이 달라졌다는 미묘한 감각을 얻습니다."
    ></fff-page-header>

    <fff-page-body>
      <fff-tab-list
        value="page"
        variant="text"
        search-param="tab"
        .tabs=${[
          { value: 'page', label: 'Page' },
          { value: 'division', label: 'Division' },
          { value: 'overlay', label: 'Overlay' },
          { value: 'elevation', label: 'Elevation' },
        ]}
      ></fff-tab-list>

      <fff-tab-panel value="page">
        <fff-content-section-list>
          <fff-content-section
            heading-level="3"
            heading="페이지 너비"
            description="너비로 읽기 밀도를 정합니다. 본문 골격은 fff-main의 width로, 떠오르는 overlay는 각 컴포넌트의 width로 지정합니다."
          >
            <fff-example-stage full-width>
              <fff-flex direction="column" gap="6">
                ${widthExample({
                  tags: ['폼', '인증'],
                  token: '400px',
                  widthToken: '--layout-width-narrow',
                  category: 2,
                  tone: 'green',
                  maxWidth: 'var(--layout-width-narrow)',
                  links: [['./auth.html', 'Auth']],
                })}
                ${widthExample({
                  tags: ['에디토리얼', '설정', '대화'],
                  token: '640px',
                  widthToken: '--layout-width-small',
                  category: 1,
                  tone: 'blue',
                  maxWidth: 'var(--layout-width-small)',
                  links: [
                    ['./post.html', 'Post'],
                    ['./setting.html', 'Setting'],
                    ['./chat.html', 'Chat'],
                  ],
                })}
                ${widthExample({
                  tags: ['요금제', '상품'],
                  token: '960px',
                  widthToken: '--layout-width-large',
                  category: 4,
                  tone: 'orange',
                  maxWidth: 'var(--layout-width-large)',
                  links: [
                    ['./pricing.html', 'Pricing'],
                    ['./product.html', 'Product'],
                  ],
                })}
                ${widthExample({
                  tags: ['대시보드', '프로필'],
                  token: '100%',
                  widthToken: '--layout-width-full',
                  category: 8,
                  tone: 'purple',
                  maxWidth: 'var(--layout-width-full)',
                  links: [
                    ['./dashboard.html', 'Dashboard'],
                    ['./profile.html', 'Profile'],
                  ],
                })}
              </fff-flex>
            </fff-example-stage>
          </fff-content-section>

          <fff-content-section
            heading-level="3"
            heading="배경 대비"
            description="글쓰기·설정·소개처럼 이전 화면과 다른 정보 구조로 들어갈 때 페이지 배경을 한 단계 낮춰 다른 맥락으로 넘어왔다는 감각을 줍니다."
          >
            <fff-grid columns="2" gap="4">
              ${renderBackgroundExample({
                description: '이전 화면',
                background: 'default',
              })}
              ${renderBackgroundExample({
                description: '다른 정보 구조',
                tags: ['글쓰기', '설정', '소개'],
                background: 'subtle',
              })}
            </fff-grid>
          </fff-content-section>

          <fff-content-section
            heading-level="3"
            heading="콘텐츠 모듈의 대비"
            description="상태 변화·결과·맥락 전환을 전달하는 콘텐츠 모듈은 주변 콘텐츠와 대비를 만들어 사용자의 주의를 끌어옵니다."
          >
            <fff-paragraph>
              완료·오류·빈 상태를 보여 주는 ${code('fff-result')}가 이 규칙을 따릅니다.
            </fff-paragraph>
            ${renderAlignmentContrast()}
          </fff-content-section>
        </fff-content-section-list>
      </fff-tab-panel>

      <fff-tab-panel value="division">
        <fff-content-section-list>
          <fff-text-block
            level="3"
            heading="간격의 관계"
            description="가까이 배치된 요소들은 서로 관련된 인상을 줍니다. 요소 사이의 거리가 멀어질수록 그 관계는 약해지고, 충분히 멀어지면 서로 독립된 요소로 읽힙니다."
          >
            <fff-text-list
              variant="check"
              .texts=${[
                '그룹·리스트 안의 요소는 관계가 강하므로 가장 좁은 간격을 둔다',
                '섹션 사이는 관계가 약하므로 더 넓은 간격을 둔다',
                html`
                  구분선도 같은 단계를 따른다. ${code('level')}이 ${code('element')}이면 그룹·리스트
                  안의 요소를, ${code('section')}이면 섹션 사이를 가른다
                `,
              ]}
            ></fff-text-list>
            ${renderProximityDiagram()}
          </fff-text-block>

          <fff-text-block
            level="3"
            heading=""
            description="덩어리 안의 간격은 덩어리 사이의 간격보다 좁아야 하며, 중첩이 한 단계 바깥으로 나갈수록 간격이 한 단계씩 커집니다. 한 경계에 간격과 구분선을 함께 쓰지 않습니다."
          >
            ${renderSpacingOverview()}
          </fff-text-block>

          <fff-grid columns="2" gap="4">
            <fff-term-block
              term="Gap"
              description="같은 맥락의 그룹·섹션·리스트는 간격으로 구획합니다. 같은 모양의 제목과 여백이 콘텐츠 그룹마다 반복되는 리듬은 구획되었다는 인상을 줍니다."
            >
              <fff-code-tag slot="tags" tone="green">같은 맥락</fff-code-tag>
              <fff-text-list
                variant="check"
                .texts=${[
                  html`
                    간격은 부모 요소의 ${code('gap')}으로 둔다. 형제의
                    ${code('margin')}·${code('padding')}으로 두지 않는다
                  `,
                ]}
              ></fff-text-list>
              <fff-component-notice heading="Figma 오토 레이아웃도 같은 방식이다">
                항목 사이 간격을 항목이 아니라 부모 프레임의
                <fff-link href="https://help.figma.com/hc/en-us/articles/360040451373">
                  Spacing between items
                </fff-link>
                으로 정합니다.
              </fff-component-notice>
            </fff-term-block>

            <fff-term-block
              term="Separator"
              description="맥락이 달라지는 자리에만 구분선을 긋습니다. 반복되는 패턴의 리듬이 구획되었다는 인상을 줄 수 있습니다. 구분선을 과도하게 사용하면 시각적 노이즈로 작용할 수 있습니다."
            >
              <fff-code-tag slot="tags" tone="blue">다른 맥락</fff-code-tag>
              <fff-text-list
                variant="check"
                .texts=${['separator가 구획을 맡으면 컨테이너에 gap을 두지 않는다']}
              ></fff-text-list>
            </fff-term-block>
          </fff-grid>
        </fff-content-section-list>
      </fff-tab-panel>

      <fff-tab-panel value="overlay">
        <fff-content-section-list>
          <fff-grid columns="2" gap="section">
            <fff-content-section heading-level="3" heading="Anchored overlay">
              ${renderAnchoredDiagram()} ${anchoredOverlays.map(renderOverlay)}
            </fff-content-section>
            <fff-content-section heading-level="3" heading="Viewport overlay">
              ${renderViewportDiagram()} ${viewportOverlays.map(renderOverlay)}
            </fff-content-section>
          </fff-grid>

          <fff-content-section
            heading-level="3"
            heading="Modal × Non-modal"
            description="modal은 열린 동안 뒤의 화면을 막는 overlay입니다. 작업을 마치거나 취소해야 다음으로 넘어가는 흐름에 씁니다."
          >
            ${renderModalContrast()}
            <fff-component-notice heading="Select는 좁은 화면에서 modal로 열린다">
              ${code('fff-select')}는 좁은 화면에서 popover 대신 sheet로 열려, 목록을 한 손으로 고를
              수 있습니다. 넓은 화면에서는 Non-modal입니다.
            </fff-component-notice>
          </fff-content-section>

          <fff-content-section heading-level="3" heading="배치 값">
            <fff-code-block language="typescript" .code=${placementTypeCode}></fff-code-block>
          </fff-content-section>

          <fff-text-block
            level="3"
            heading="컨트롤러"
            description="열림 상태, 스크롤 잠금, portal 이동처럼 overlay가 공통으로 하는 동작은 컨트롤러가 맡고, overlay 컴포넌트는 이를 가져다 씁니다."
          >
            <fff-flex direction="column" gap="4">
              ${controllers.map(
                ([name, description]) => html`
                  <fff-flex direction="column" align-items="flex-start" gap="1">
                    <fff-code-tag>${name}</fff-code-tag>
                    <fff-paragraph>${description}</fff-paragraph>
                  </fff-flex>
                `,
              )}
            </fff-flex>
          </fff-text-block>
        </fff-content-section-list>
      </fff-tab-panel>

      <fff-tab-panel value="elevation">
        <fff-content-section-list>
          <fff-content-section
            heading-level="3"
            heading="겹침 순서"
            description="앞에서 뒤로 층위를 나열합니다. 화면 위로 뜨는 요소는 역할에 맞는 층을 골라, 어느 표면에서 열려도 같은 순서로 겹치게 합니다."
          >
            <fff-example-stage>
              <fff-flex
                class="layer-stack"
                direction="column"
                gap="4"
                role="group"
                aria-label="겹침 순서: 앞에서 뒤로"
              >
                <fff-caption>앞</fff-caption>
                ${layerTiers.map(renderLayerTier)}
                <fff-caption>뒤</fff-caption>
              </fff-flex>
            </fff-example-stage>
          </fff-content-section>

          <fff-content-section
            heading-level="3"
            heading="앱 셸"
            description="앱 셸 예제를 층별로 떼어 낸 그림입니다."
          >
            <fff-example-stage>${renderAppShellLayerDiagram()}</fff-example-stage>
          </fff-content-section>
        </fff-content-section-list>
      </fff-tab-panel>
    </fff-page-body>
  </fff-main>
`

renderPage(main)
