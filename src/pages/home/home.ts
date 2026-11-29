import { html, nothing } from 'lit'
import { styleMap } from 'lit/directives/style-map.js'

import { ICON_NAMES, type IconName, type ToggleButtonGroup } from '@/components/common'
import '@/components/domains/component/reference-cell'
import { renderPage } from '@/components/layouts/base-layouts'
import { SITEMAP } from '@/sitemap'

import referencesData from './references.json'
import './home.css'

type ReferenceCategory = 'os' | 'general' | 'company'

interface Reference {
  category: ReferenceCategory
  brand: string
  page: string
  href: string
}

// 레퍼런스는 references.json에서 읽고, 분류 순서 → 브랜드 → 페이지 순으로 정렬한다.
const REFERENCE_CATEGORY_ORDER: ReferenceCategory[] = ['os', 'general', 'company']

const REFERENCE_FILTER_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'os', label: 'OS' },
  { value: 'general', label: 'General' },
  { value: 'company', label: 'Company' },
]

const sortedReferences = [...(referencesData as Reference[])].sort(
  (a, b) =>
    REFERENCE_CATEGORY_ORDER.indexOf(a.category) - REFERENCE_CATEGORY_ORDER.indexOf(b.category) ||
    a.brand.localeCompare(b.brand) ||
    a.page.localeCompare(b.page),
)

// 제목을 한 칼럼에 세 줄로 되풀이하는 테두리 상자. 읽는 제목은 한 번만 두고, 반복한 글자는 보조 기술이 읽지 않게 숨긴다.
const renderRepeatTitle = (title: string) => html`
  <h2 class="repeat-title">
    <span class="visually-hidden">${title}</span>
    <span aria-hidden="true">
      ${[1, 2, 3].map(
        () => html`
          <span class="repeat-title-row">${title}</span>
        `,
      )}
    </span>
  </h2>
`

// 원칙마다 핵심 하나를 선으로만 그린다. 설명은 글이 맡으므로 그림은 보조 기술이 읽지 않게 숨긴다.
// constraint: 많은 선택지를 틀이 좁혀 몇 개만 남긴다.
// lean: 처음엔 하나만 만들어 내보내고, 필요한 칸만 나중에 채운다.
// rule: 이미 적힌 규칙은 그대로 있고, 새 규칙 하나가 그 아래에 한 줄씩 적힌다(명문화).
const renderThoughtFigure = (figure: ThoughtFigure) => {
  if (figure === 'constraint') {
    return html`
      <div class="figure figure-constraint" aria-hidden="true">
        ${Array.from(
          { length: 12 },
          (_, index) =>
            html`
              <span data-picked=${index === 5 || index === 6}></span>
            `,
        )}
        <i></i>
      </div>
    `
  }

  if (figure === 'lean') {
    return html`
      <div class="figure figure-lean" aria-hidden="true">
        <span data-state="shipped"></span>
        <span></span>
        <span data-state="improved"></span>
        <span></span>
      </div>
    `
  }

  return html`
    <div class="figure figure-rule" aria-hidden="true">
      <div class="rule-page">
        <div class="rule-item">
          <i></i>
          <i></i>
          <i></i>
        </div>
        <div class="rule-item">
          <i></i>
          <i></i>
        </div>
        <div class="rule-item" data-new>
          <i></i>
          <i></i>
          <i></i>
        </div>
      </div>
    </div>
  `
}

const renderThoughtPoint = (point: ThoughtPoint) => {
  const { text, tags } = typeof point === 'string' ? { text: point, tags: [] } : point

  return html`
    <fff-flex direction="column" gap="2" align-items="flex-start">
      ${tags.length
        ? html`
            <fff-tag-group>
              ${tags.map(
                tag =>
                  html`
                    <fff-code-tag>${tag}</fff-code-tag>
                  `,
              )}
            </fff-tag-group>
          `
        : nothing}
      <fff-paragraph size="large">${text}</fff-paragraph>
    </fff-flex>
  `
}

// 브랜드 페이지라 디자인 시스템 컴포넌트를 바꾸지 않고, 기존 아이콘 역할과 색 토큰을 그대로 가져다 쓴다.
const FOUNDATION_ICONS: Record<string, IconName> = {
  layout: ICON_NAMES.GRID_VIEW,
  interaction: ICON_NAMES.MOUSE_BUTTON,
  pattern: ICON_NAMES.CUBE_SCAN,
  content: ICON_NAMES.DOCUMENT,
}

// 각 페이지의 fff-tab-list 순서와 맞춘다. search-param="tab"으로 해당 탭을 바로 연다.
const FOUNDATION_TABS: Record<string, string[]> = {
  layout: ['Page', 'Division', 'Overlay', 'Elevations'],
  interaction: ['State', 'Selection'],
  pattern: ['Disclosure', 'Search', 'Collection'],
  content: ['Writing', 'Iconography', 'Accessibility'],
}

// 사이드바와 같은 목록에서 만들어, 축을 추가하거나 옮겨도 줄이 빠지지 않는다.
const foundationsNode = SITEMAP.find(node => node.id === 'foundations')
const foundationItems = foundationsNode?.type === 'standalone' ? foundationsNode.children ?? [] : []

// 토큰 페이지 머리의 종류 목록과 같은 순서로 이름만 보인다.
const TOKEN_KINDS = ['color', 'size', 'space', 'border', 'typography', 'material']

// 안쪽부터 바깥으로 겹쳐 쌓이는 고리의 순번.
const tokenRings = [1, 2, 3, 4, 5, 6, 7, 8]

interface SamplerSection {
  id: string
  label: string
  heading: string
  description: string
}

const samplerSections: SamplerSection[] = [
  {
    id: 'sampler-intent',
    label: 'Intent',
    heading: 'Observe visible sections',
    description:
      'The controller owns IntersectionObserver setup and updates the active section as the panel scrolls.',
  },
  {
    id: 'sampler-root',
    label: 'Root',
    heading: 'Use a local scroll root',
    description:
      'This sampler passes its inner scroll area as the observer root, so the behavior stays contained in the page sample.',
  },
  {
    id: 'sampler-update',
    label: 'Update',
    heading: 'Refresh targets after render',
    description:
      'The page setup reads target elements after the HTML is rendered and lets the controller observe those sections.',
  },
  {
    id: 'sampler-cleanup',
    label: 'Cleanup',
    heading: 'Keep document scroll stable',
    description:
      'Trigger buttons scroll only this inner panel, so clicking Intent, Root, Update, or Cleanup does not move the document.',
  },
]

const samplerOptions = samplerSections.map(({ id, label }) => ({ value: id, label }))

// 항목은 글만 쓰거나, 위에 코드 태그를 달아 무엇에 대한 항목인지 먼저 보인다.
type ThoughtPoint = string | { text: string; tags: string[] }

type ThoughtFigure = 'constraint' | 'lean' | 'rule'

interface Thought {
  figure: ThoughtFigure
  label: string
  heading: string
  body: string
  points: ThoughtPoint[]
}

const designSystemThoughts: Thought[] = [
  {
    figure: 'constraint',
    label: 'Principle',
    heading: 'Constraint-driven design',
    body: '디자인의 문제는 선택지가 부족한 것이 아니라 너무 많은 것이다. 제약은 그 선택지를 줄여 주는 설계의 출발점이다.',
    points: [
      {
        text: '검증된 웹 표준과 기존 인터페이스 관습을 우선하고, 사용자에게 새로운 학습을 요구하는 패턴을 지양한다.',
        tags: ['Web Standards', 'Accessibility'],
      },
      {
        text: '작은 화면을 기준으로 한다. 어디서나 동작하게 만들면 선택지가 줄고, 해결책은 모든 환경에 그대로 통한다. 새로운 디바이스가 새로운 레이아웃으로 출시되어도 지장이 없도록 만든다.',
        tags: ['Responsive'],
      },
    ],
  },
  {
    figure: 'lean',
    label: 'Implementation 1',
    heading: 'Lean design',
    body: '제품은 린하게 만들면서 디자인 시스템은 왜 완결된 체계를 추구하는가. 디자인 시스템의 목적은 체계를 구축하는 것이 아니라 제품 개발을 더 효율적으로 만드는 것이다.',
    points: [
      {
        text: '있음직한 것을 미리 설계하지 않는다. 필요한 변경을 적은 비용으로 반영할 수 있는 구조를 먼저 갖춘다.',
        tags: ['YAGNI'],
      },
      {
        text: '출시를 먼저 한다. 실제 제품을 만드는 과정에서 드러나는 문제와 동료나 사용자의 피드백을 검증한 뒤, 필요한 부분부터 개선한다.',
        tags: ['Ship First'],
      },
    ],
  },
  {
    figure: 'rule',
    label: 'Implementation 2',
    heading: 'Rule-based design',
    body: '우리가 해결하려는 문제는 인터페이스 자체가 아니라, 제품을 만드는 과정에서 반복되는 불필요한 의사결정이다.',
    points: [
      {
        text: '규칙을 지키는 과정에서 반복되는 문제는 명문화한다.',
        tags: ['Convention'],
      },
      {
        text: '규칙은 목적이 아니라 수단이다. 출시를 앞당기거나 제품 성과를 측정할 수 있다면 예외를 허용한다. 규칙을 변경하려면 기존 규칙의 문제와 변경에 따른 기대 효과를 설명해야 한다. ',
        tags: ['Exception'],
      },
    ],
  },
]

// fff-tagline은 늘 h1을 그린다. 홈은 태그라인을 여러 블록에 쓰므로 화면의 태그라인은 보조 기술에서 숨기고,
// 읽는 제목은 문서 구조에 맞는 단계로 따로 둔다.
const taglineHeading = 'Fewer decisions, Faster releases, Faster learning'

const main = html`
  <fff-main class="home">
    <section class="tagline-section" style="margin-bottom:1rem;">
      <h1 class="visually-hidden" lang="en">${taglineHeading}</h1>
      <span class="tagline-mark" aria-hidden="true"><span class="tagline-mark-text">fff</span></span>
      <div style="border-top:var(--home-border);padding:1rem 0;">
        <fff-tagline aria-hidden="true">
          <span data-reveal style=${styleMap({
            '--tagline-chars': String('Fewer decisions'.length),
          })}>
            Fewer decisions
          </span>
        </fff-tagline>
      </div>
      <div
        style="border-top:var(--home-border);border-bottom:var(--home-border);text-align:right;padding:1rem 0;"
      >
        <fff-tagline aria-hidden="true">
          <span data-reveal style=${styleMap({
            '--tagline-chars': String('Faster releases'.length),
            '--tagline-delay': '1.9s',
          })}>
            Faster releases
          </span>
          <br />
          <span data-reveal style=${styleMap({
            '--tagline-chars': String('Faster learning'.length),
            '--tagline-delay': '3.5s',
          })}>
            Faster learning
          </span>
        </fff-tagline>
      </div>
    </section>
      <section class="approach-section">
        ${renderRepeatTitle('Philosophy')}
      <fff-flex direction="column" gap="4" align-items="center" class="pattern-first">
        <fff-code-tag size="large">Approach</fff-code-tag>
        <div class="cycle">
          <div class="cycle-track">
            <div class="cycle-title">
              <h3 class="visually-hidden" lang="en">Pattern-first</h3>
              <fff-tagline centered aria-hidden="true">Pattern-first</fff-tagline>
            </div>
            <div class="cycle-lane" data-lane="top" aria-hidden="true">
              <span class="cycle-arrow" data-direction="forward"></span>
              <span class="cycle-step">
                <b>Pattern</b>
                <i>제품에 필요한 패턴</i>
              </span>
              <span class="cycle-arrow" data-direction="forward"></span>
              <span class="cycle-step">
                <b>Extract</b>
                <i>반복되는 구조와 동작</i>
              </span>
            </div>
            <div class="cycle-lane" data-lane="bottom" aria-hidden="true">
              <span class="cycle-step">
                <b>Define</b>
                <i>컴포넌트 · 토큰 · 레이아웃</i>
              </span>
              <span class="cycle-arrow" data-direction="back"></span>
            </div>
          </div>
        </div>
        <fff-paragraph size="large" centered class="approach-description">
          제품에서 반복되는 구조와 동작을 추출한 뒤, 그것을 컴포넌트 · 토큰 · 레이아웃으로
          정의한다.
        </fff-paragraph>
        <!-- 운영체제 수준의 디자인 시스템을 기준으로 토큰과 컴포넌트를 먼저 정의하지 않는다.  -->
      </fff-flex>

      <div class="principle-list">
        ${designSystemThoughts.map(
          ({ figure, label, heading, body, points }) => html`
            <section class="principle-row">
              <fff-code-tag size="large" class="principle-label">${label}</fff-code-tag>
              ${renderThoughtFigure(figure)}
              <fff-flex direction="column" gap="3">
                <fff-heading level="2" class="design-title">${heading}</fff-heading>
                <fff-paragraph size="large">${body}</fff-paragraph>
              </fff-flex>
              <fff-paragraph-group class="principle-points">
                ${points.map(renderThoughtPoint)}
              </fff-paragraph-group>
            </section>
          `,
        )}
      </div>
      </section>

      <fff-flex direction="column" gap="6" class="foundations">
        ${renderRepeatTitle('Foundations')}
        <ul class="foundation-list">
          ${foundationItems.map(
            ({ id, name }) => html`
              <li class="foundation-row">
                <div class="foundation-name">
                  <span class="foundation-badge" data-axis=${id}>
                    <fff-icon name=${FOUNDATION_ICONS[id]} aria-hidden="true"></fff-icon>
                  </span>
                  <fff-heading level="3">${name}</fff-heading>
                </div>
                <nav class="foundation-tabs" aria-label=${`${name} 탭`}>
                  ${FOUNDATION_TABS[id].map(
                    label => html`
                      <fff-link href=${`./${id}.html?tab=${label.toLowerCase()}`}>
                        ${label}
                        <fff-icon name=${ICON_NAMES.FORWARD} aria-hidden="true"></fff-icon>
                      </fff-link>
                    `,
                  )}
                </nav>
              </li>
            `,
          )}
        </ul>
      </fff-flex>

      <section class="tokens-stage">
        <div class="tokens-rings" aria-hidden="true">
          ${tokenRings.map(
            ring => html`
              <span style=${styleMap({ '--ring': String(ring) })}></span>
            `,
          )}
        </div>
        <div class="tokens-stage-title">${renderRepeatTitle('Tokens')}</div>
        <div class="tokens-stage-content">
          <fff-tag-group>
            ${TOKEN_KINDS.map(
              kind => html`
                <fff-code-tag tone="blue" size="large">${kind}</fff-code-tag>
              `,
            )}
          </fff-tag-group>
        </div>
        <fff-link class="tokens-stage-link" href="./tokens.html">
          Explore tokens
          <fff-icon name=${ICON_NAMES.FORWARD} aria-hidden="true"></fff-icon>
        </fff-link>
      </section>

      <div hidden>
        <fff-surface>
          <fff-text size="24" weight="bold" as="h2">Scroll Spy Sampler</fff-text>
          <div class="scroll-spy-sampler js-scroll-spy-sampler">
            <fff-toggle-button-group
              class="js-scroll-spy-nav"
              aria-label="Scroll spy sampler"
              orientation="vertical"
              stretch
              .options=${samplerOptions}
              value=${samplerOptions[0].value}
            ></fff-toggle-button-group>
            <fff-scroll
              direction="column"
              gap="3"
              class="scroll-spy-sampler-body js-scroll-spy-body"
              tabindex="0"
            >
              ${samplerSections.map(
                section => html`
                  <fff-surface
                    id=${section.id}
                    class="scroll-spy-sampler-section"
                    data-scroll-spy-section
                  >
                    <fff-text-block
                      level="3"
                      heading=${section.heading}
                      description=${section.description}
                    ></fff-text-block>
                  </fff-surface>
                `,
              )}
            </fff-scroll>
          </div>
        </fff-surface>
      </div>

      <fff-flex direction="column" gap="6">
        ${renderRepeatTitle('References')}
        <fff-toggle-button-group
          class="js-reference-filter"
          aria-label="Reference category"
          value="all"
          .options=${REFERENCE_FILTER_OPTIONS}
        ></fff-toggle-button-group>
        <div class="reference-grid js-reference-grid">
          ${sortedReferences.map(
            ({ category, href, brand, page }) => html`
              <fff-reference-cell
                data-category=${category}
                href=${href}
                brand=${brand}
                page=${page}
              ></fff-reference-cell>
            `,
          )}
        </div>
      </fff-flex>
    </fff-flex>
  </fff-main>
`

renderPage(main, {
  footer: true,
  closeSidebar: true,
  initialize: () => {
    setupScrollSpySampler()
    setupReferenceFilter()
  },
})

// 분류 버튼을 고르면 그 분류의 레퍼런스만 남기고, All이면 모두 보인다.
function setupReferenceFilter() {
  const filter = document.querySelector<ToggleButtonGroup>('.js-reference-filter')
  const cells = Array.from(
    document.querySelectorAll<HTMLElement>('.js-reference-grid fff-reference-cell'),
  )
  if (!filter || !cells.length) return

  filter.addEventListener('change', event => {
    const { value } = (event as CustomEvent<{ value: string }>).detail
    cells.forEach(cell => {
      cell.hidden = value !== 'all' && cell.dataset.category !== value
    })
  })
}

function setupScrollSpySampler() {
  const sampler = document.querySelector<HTMLElement>('.js-scroll-spy-sampler')
  if (!sampler) return

  const scrollRoot = sampler.querySelector<HTMLElement>('.js-scroll-spy-body')
  const nav = sampler.querySelector<ToggleButtonGroup>('.js-scroll-spy-nav')
  const targets = Array.from(sampler.querySelectorAll<HTMLElement>('[data-scroll-spy-section]'))

  if (!scrollRoot || !nav || !targets.length) return

  const observer = new IntersectionObserver(
    entries => {
      const visible = entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      if (visible.length) nav.value = visible[0].target.id
    },
    { root: scrollRoot, rootMargin: '0px 0px -55% 0px' },
  )
  targets.forEach(target => observer.observe(target))

  nav.addEventListener('change', event => {
    const target = document.getElementById((event as CustomEvent<{ value: string }>).detail.value)
    if (!target) return

    const top =
      target.getBoundingClientRect().top -
      scrollRoot.getBoundingClientRect().top +
      scrollRoot.scrollTop
    scrollRoot.scrollTo({ top, behavior: 'smooth' })
  })
}

// TODO: menu-item-radio·checkbox·switch가 입력을 가진 fff-radio·fff-checkbox·fff-switch를 inert로 중첩해
// 모양만 쓴다. 입력 없이 시각 부분만 담은 공유 스타일 조각을 radio·checkbox·switch의 *.styles.ts에 두고
// 행이 <span>에 입히도록 바꿔, inert·aria-hidden 중첩을 없앤다.
