import { html } from 'lit'
import { styleMap } from 'lit/directives/style-map.js'

import type { DotTone } from '@/components/common/dot/dot.styles'
import type { TagTone } from '@/components/common/tag/tag.styles'
import type { ComponentReferenceItemData } from '@/components/domains/component'

import { code } from '@/components/domains/component'
import { referencesOtherTokens, rootTokenNames } from '@/components/domains/component/token-values'
import { renderPage } from '@/components/layouts/base-layouts'
import './tokens.css'

const componentReferences: ComponentReferenceItemData[] = [
  {
    href: 'https://design-tokens.github.io/community-group/format',
    label: 'W3C - Design Tokens Format Module',
  },
  {
    href: 'https://docs.specifyapp.com/concepts/token-types',
    label: 'Specify - Token Types',
  },
  {
    href: 'https://www.delldesignsystem.com/foundations/elevation/',
    label: 'Dell Design System - Elevation',
  },
  {
    href: 'https://www.delldesignsystem.com/foundations/typography/',
    label: 'Dell Design System - Typography',
  },
  {
    href: 'https://atlassian.design/components/tokens/all-tokens',
    label: 'Atlassian Design - Tokens',
  },
  {
    href: 'https://medium.com/eightshapes-llc/size-in-design-systems-64f234aec519',
    label: 'EightShapes - Size in Design Systems',
  },
]

/**
 * 섹션이 소개할 토큰을 이름 규칙으로 고른다. variables.css의 :root 선언 순서가 곧 나열 순서다.
 * 위에서부터 먼저 걸리는 규칙이 토큰을 가져가므로 더 좁은 규칙을 앞에 둔다.
 */
const sectionPatterns = {
  typography: /^font-/,
  size: /^size-/,
  spaceSemantic: /^space-(section|subsection)$/,
  space: /^space-/,
  layout: /^(navbar-height$|layout-)/,
  borderColor: /^border-(.+-)?color$/,
  radius: /^border-radius/,
  border: /^border/,
  shadow: /^shadow-/,
  blur: /^blur-/,
  opacity: /^opacity-/,
  zIndex: /^material-zindex-/,
  material: /^material-/,
  transition: /^transition-/,
  // category 토큰이 참조하는 원시 색. 스테이지와 토큰 항목이 소개하므로 Palette에서 뺀다.
  categoryPalette: /^(blue|green|pink|orange|cyan|yellow|red|purple)(100|900)$/,
  category: /^category-/,
  palette: /^(gray|green-gray|green|red|yellow|orange|blue|black|white)\d+$/,
  background: /^background-/,
}

/**
 * 이 페이지가 다루지 않는 토큰. 소개되는 자리가 따로 있거나 한 컴포넌트가 소유하는 값이다.
 */
const documentedElsewhere = [
  /^interaction-/, // 색 토큰은 Color 섹션이, 나머지는 Interaction 페이지가 상태별로 소개한다
  /^(primary|accent|warning|danger|foreground)-/, // Color 섹션에 태그·대비쌍으로 나온다
  /^control-/, // control pill의 모양값
  /^newneek-/, // 포트폴리오 사례 전용 브랜드 색
]

const groupedTokens = () => {
  const patterns = Object.entries(sectionPatterns)
  const grouped: Record<string, string[]> = {}

  for (const name of rootTokenNames) {
    if (documentedElsewhere.some(pattern => pattern.test(name))) continue

    const section = patterns.find(([, pattern]) => pattern.test(name))
    if (!section) continue

    const [key] = section
    grouped[key] = [...(grouped[key] ?? []), name]
  }

  return grouped
}

const tokensBySection = groupedTokens()

const sectionTokens = (key: keyof typeof sectionPatterns) => tokensBySection[key] ?? []

/** 타이포그래피 스펙시멘으로 소개할 fff-text의 size 단계. 값과 행간은 스펙시멘이 직접 잰다. */
const TEXT_SIZES = ['12', '14', '18', '24', '32']

/** 다른 토큰을 참조해 만들어지는 레이아웃 토큰. chrome-inset은 :root에서 0px이지만 테마가 space 토큰으로 바꾸는 여백이고, sidebar-width·sidebar-rail-width는 사이드바 컴포넌트가 쓰는 값이라 여기 묶는다. */
const layoutComponentTokens = [
  'layout-chrome-inset',
  'layout-sidebar-width',
  'layout-sidebar-rail-width',
]

const isLayoutComposite = (name: string) =>
  referencesOtherTokens(name) || layoutComponentTokens.includes(name)

const renderTokenItems = (keys: string[]) =>
  keys.map(
    key => html`
      <fff-token-item key=${key}></fff-token-item>
    `,
  )

/** 선택 상태의 색 토큰. Interaction 페이지의 pressed·checked·selected·current가 함께 쓴다. */
const interactionSelectedColors = [
  'interaction-selected-background-color',
  'interaction-selected-foreground-color',
  'interaction-selected-border-color',
]

const renderColorTokens = (names: string[]) =>
  names.map(
    name => html`
      <fff-color-token name=${name}></fff-color-token>
    `,
  )

/** 카테고리컬 컬러는 배경 위에 gray800 텍스트를 올려 쓰므로 번호마다 한 스와치에 함께 칠한다. */
const categoryNumbers = [...new Set(sectionTokens('category').map(name => name.split('-')[1]))]

const categorySwatches = (numbers: string[]) =>
  numbers.map(
    number => `background: var(--category-${number}-background-color); color: var(--gray800)`,
  )

const sizeSwatches = (tokens: string[]) =>
  tokens.map(
    token =>
      `width: var(--${token}); height: var(--${token}); background: var(--background-strong-color)`,
  )

const shadowSwatches = (tokens: string[]) => tokens.map(token => `box-shadow: var(--${token})`)

const renderSpaceStage = (tokens: string[]) =>
  tokens.map(
    (token, index) => html`
      <fff-flex direction="column" align-items="center" gap="2">
        <fff-flex align-items="center" gap="0">
          <div
            style="
              width: 2px;
              height: var(--size-32);
              background: var(--background-strong-color);
              border-radius: var(--border-radius);
            "
          ></div>
          <div style="width: var(--${token}); height: 4px; background: var(--primary-color)"></div>
          <div
            style="
              width: 2px;
              height: var(--size-32);
              background: var(--background-strong-color);
              border-radius: var(--border-radius);
            "
          ></div>
        </fff-flex>
        <fff-list-marker variant="number" value=${index + 1}></fff-list-marker>
      </fff-flex>
    `,
  )

/**
 * 표면 토큰 위에 얹어 시연할 전경색 조합. 어떤 전경색이 그 표면 위에서 읽히는지는
 * 값에서 나오지 않는 설계 판단이라 여기서만 손으로 쓰고, 값과 명도 대비는 카드가 직접 잰다.
 */
const backgroundPairs: Record<string, string[]> = {
  'background-base-color': [
    'foreground-base-color',
    'foreground-subtle-color',
    'foreground-warning-color',
    'foreground-danger-color',
  ],
  'background-subtle-color': [
    'foreground-base-color',
    'foreground-warning-color',
    'foreground-danger-color',
  ],
  'background-strong-color': ['foreground-on-strong-color', 'foreground-subtle-color'],
  'background-danger-color': ['foreground-on-danger-color'],
}

const renderBackgroundTokens = (names: string[]) =>
  names.map(
    name => html`
      <fff-color-token name=${name} .pairs=${backgroundPairs[name] ?? []}></fff-color-token>
    `,
  )

/** Semantic Token은 같은 모양의 두 자리표시자 사이에 놓인 간격으로 보여, 구조의 층위 차이를 거리로 비교하게 한다. */
const renderSpaceSemanticStage = (tokens: string[]) =>
  tokens.map(
    (token, index) => html`
      <fff-flex class="space-cell" direction="column" align-items="center" gap="2">
        <div class="space-demo">
          <fff-ui-placeholder></fff-ui-placeholder>
          <fff-ui-placeholder space=${token.replace('space-', '')}></fff-ui-placeholder>
          <fff-ui-placeholder></fff-ui-placeholder>
        </div>
        <fff-list-marker variant="number" value=${index + 1}></fff-list-marker>
      </fff-flex>
    `,
  )

/** 음수 토큰은 폭으로 그릴 수 없어 스테이지에서 뺀다. 목록 끝에 있으므로 번호는 그대로 맞는다. */
const spaceStageTokens = sectionTokens('space').filter(name => !name.endsWith('-minus'))

const blurSwatches = (tokens: string[]) =>
  tokens.map(
    token =>
      `background: transparent; backdrop-filter: blur(var(--${token})); -webkit-backdrop-filter: blur(var(--${token}))`,
  )

const opacitySwatches = (tokens: string[]) =>
  tokens.map(
    token =>
      `background: color-mix(in srgb, var(--background-base-color) var(--${token}), transparent)`,
  )

/**
 * 티어 스와치가 그리는 속성과 그 값을 담은 티어 토큰의 접미사.
 * 티어가 선언하지 않은 속성은 base 값을 따르므로, 그림자만 가진 elevated도 온전한 면으로 그려진다.
 */
const MATERIAL_PROPERTIES = [
  ['background', 'background-color'],
  ['border', 'border'],
  ['backdrop-filter', 'backdrop-filter'],
  ['-webkit-backdrop-filter', 'backdrop-filter'],
  ['box-shadow', 'shadow'],
]

const materialSwatch = (tier: string, tokens: string[]) =>
  MATERIAL_PROPERTIES.map(([property, suffix]) => {
    const token = `material-${tier}-${suffix}`
    return `${property}: var(--${tokens.includes(token) ? token : `material-base-${suffix}`})`
  }).join('; ')

interface MaterialPrimitiveRow {
  token: string
  tone: TagTone
  plane: string
  pane: string
}

/** 원시 값마다 한 층씩 비스듬히 놓는다. 그림자는 판 전체에, blur·투명도는 막대 위 반쪽에 입혀 효과를 견준다. */
const renderPrimitiveMaterialStage = () => {
  const shadows = sectionTokens('shadow').map(token => ({
    token,
    tone: 'default' as TagTone,
    plane: shadowSwatches([token])[0],
    pane: '',
  }))
  const blurs = sectionTokens('blur').map(token => ({
    token,
    tone: 'blue' as TagTone,
    plane: '',
    pane: blurSwatches([token])[0],
  }))
  const opacities = sectionTokens('opacity').map(token => ({
    token,
    tone: 'pink' as TagTone,
    plane: '',
    pane: opacitySwatches([token])[0],
  }))
  const rows: MaterialPrimitiveRow[] = [...shadows, ...blurs, ...opacities]

  return html`
    <div class="material-diagram" style=${`--row-count: ${rows.length}`}>
      ${rows.map(
        ({ token, tone, plane, pane }, index) => html`
          <div class="material-diagram-row" style=${`--layer-index: ${index}`}>
            <div class="material-diagram-plane" style=${plane}>
              ${pane
                ? html`
                    <span class="material-diagram-bar"></span>
                    <span class="material-diagram-pane" style=${pane}></span>
                  `
                : ''}
            </div>
            <span class="material-diagram-leader" aria-hidden="true"></span>
            <fff-code-tag size="small" tone=${tone}>${token}</fff-code-tag>
          </div>
        `,
      )}
    </div>
  `
}

// control은 표면이 자기 위 컨트롤에 그림자를 내려주는 자리라, 면으로 그리면 base와 똑같아 티어로 오해된다.
const NON_TIER_MATERIALS = ['control']

/** 티어 이름은 토큰 이름에서 뽑아 선언 순서대로 늘어놓는다. 티어가 늘면 스테이지도 따라 는다. */
const renderMaterialStage = (tokens: string[]) => {
  const names = [...new Set(tokens.map(token => token.split('-')[1]))]
  const tiers = names.filter(name => !NON_TIER_MATERIALS.includes(name))

  return tiers.map(
    tier => html`
      <div class="material-swatch" style=${materialSwatch(tier, tokens)}>
        <fff-caption>${tier}</fff-caption>
      </div>
    `,
  )
}

/**
 * 경계 토큰은 목록 순서 그대로 한 칸씩 그린다. border-width는 선 굵기 하나라
 * 색을 붙인 선으로 그리고, 나머지는 이미 선·색·굵기를 합친 값이라 그대로 쓴다.
 * 투명 경계도 보이도록 모든 칸에 같은 배경을 깐다.
 */
const borderSwatches = (tokens: string[]) =>
  tokens.map(token => {
    const border =
      token === 'border-width'
        ? `var(--border-width) solid var(--foreground-base-color)`
        : `var(--${token})`
    return `border: ${border}; background: var(--background-subtle-color)`
  })

/** border-width는 선 굵기 하나만 정하는 primitive라, 선·색을 합친 나머지 토큰과 나눠 보여 준다. */
const borderWidthTokens = sectionTokens('border').filter(name => name === 'border-width')
const borderStyleTokens = sectionTokens('border').filter(name => name !== 'border-width')

const radiusSwatches = (tokens: string[]) =>
  tokens.map(token => `border: var(--border); border-radius: var(--${token})`)

interface MotionTrack {
  duration: string
  easing: string
}

const renderMotionStage = (tracks: MotionTrack[]) =>
  tracks.map(({ duration, easing }) => {
    const style = `transition-duration: var(--${duration}); transition-timing-function: var(--${easing})`
    return html`
      <fff-flex direction="column" gap="2">
        <div class="motion-track">
          <div class="motion-dot" style=${style}></div>
        </div>
        <fff-caption>${duration} · ${easing}</fff-caption>
      </fff-flex>
    `
  })

const motionTracks: MotionTrack[] = [
  { duration: 'transition-duration', easing: 'transition-easing' },
  { duration: 'transition-duration-open', easing: 'transition-easing-open' },
]

// 끝없이 반복되는 모션이 쓰는 값. 상태 전환이 아니라 transition 토큰을 쓰지 않는 값이 많아 메모로 남긴다.
const loopingMotionColumns = [
  { label: '컴포넌트', width: '160px' },
  { label: 'duration', width: '100px' },
  { label: 'easing', width: '100px' },
  { label: 'delay', width: '260px' },
]

const loopingMotionRows = html`
  <tr>
    <th scope="row">spinner</th>
    <td>0.8s</td>
    <td>linear</td>
    <td>없음</td>
  </tr>
  <tr>
    <th scope="row">typing-indicator</th>
    <td>0.6s</td>
    <td>ease</td>
    <td>transition-delay-first, transition-delay-second</td>
  </tr>
`

// 순서대로 나타나는 항목이 첫 항목 뒤에 늦게 시작하는 정도. 첫 항목은 delay 없이 시작한다.
const staggerDelays = [undefined, 'transition-delay-first', 'transition-delay-second']

const renderStaggerStage = () =>
  staggerDelays.map(delay => {
    const style = delay ? `transition-delay: var(--${delay})` : ''
    return html`
      <fff-flex direction="column" gap="2">
        <div class="stagger-item" style=${style}></div>
        <fff-caption>${delay ?? 'delay 없음'}</fff-caption>
      </fff-flex>
    `
  })

/** 토큰이 놓이는 계층. 계층마다 한 색으로 칠해, 사슬이 달라도 같은 계층이 같은 자리에 있음을 보인다. */
type TokenTier = 'component' | 'semantic' | 'primitive'

/** 범례 점의 tone은 이름 조각을 칠한 category 색과 같은 번호를 고른다. */
const tierLegends: Record<TokenTier, LegendItem> = {
  primitive: { label: 'Primitive Token', tone: 'yellow' },
  semantic: { label: 'Semantic Token', tone: 'cyan' },
  component: { label: 'Component Token', tone: 'pink' },
}

interface LegendItem {
  label: string
  tone: DotTone
}

/** 이름 조각을 계층마다 범례 점과 같은 색 계열로 칠한다. */
const tierTones: Record<TokenTier, TagTone> = {
  component: 'pink',
  semantic: 'cyan',
  primitive: 'yellow',
}

const renderLegend = (items: LegendItem[]) => html`
  <fff-flex gap="4" wrap="wrap">
    ${items.map(
      ({ label, tone }) => html`
        <fff-flex align-items="center" gap="2">
          <fff-dot tone=${tone} size="12"></fff-dot>
          <fff-caption>${label}</fff-caption>
        </fff-flex>
      `,
    )}
  </fff-flex>
`

/** Primitive 값이 Semantic Token을 거쳐 Component Token에 이르는 실제 사슬. */
const tierChains: [TokenTier, string][][] = [
  [
    ['primitive', 'gray100'],
    ['semantic', 'background-subtle-color'],
    ['component', 'avatar.background-color'],
  ],
]

const renderTierChain = (chain: [TokenTier, string][]) => {
  const names = chain.map(([, name]) => name)

  return html`
    <div class="name-anatomy tier-chain" aria-label=${names.join(' → ')} role="group">
      ${chain.map(
        ([tier, name], index) => html`
          ${index > 0
            ? html`
                <span class="name-joiner" aria-hidden="true">→</span>
              `
            : ''}
          <fff-flex direction="column" align-items="flex-start" gap="1">
            <fff-code-tag size="large" tone=${tierTones[tier]}>${name}</fff-code-tag>
            <fff-caption>${tierLegends[tier].label}</fff-caption>
          </fff-flex>
        `,
      )}
    </div>
  `
}

interface TokenKind {
  target: string
  description: string
  /** 이 종류가 나뉘거나 쓰이는 하위 이름. 종류 이름 옆에 다른 색으로 붙는다. */
  subtokens?: string[]
}

/** Primitive Token의 종류. 도형은 같은 종류 안에서 단계가 커지는 리듬을 그리고, 옆에 하위 이름을 붙인다. */
const primitiveKinds: TokenKind[] = [
  {
    target: 'color',
    description: '색상 이름과 단계로 나눈 팔레트',
    subtokens: ['background', 'foreground', 'border', 'interaction'],
  },
  { target: 'size', description: '요소 자체의 고정 치수', subtokens: ['width', 'height'] },
  {
    target: 'space',
    description: '요소 사이의 거리',
    subtokens: ['margin', 'padding', 'gap', 'offset'],
  },
  {
    target: 'border',
    description: '선의 두께와 모서리의 둥근 정도',
    subtokens: ['width', 'radius'],
  },
  { target: 'typography', description: '글자의 크기·굵기·행간' },
  {
    target: 'material',
    description: '표면이 떠 있는 정도와 겹침 순서',
    subtokens: ['shadow', 'blur', 'opacity', 'z-index'],
  },
]

/** 종류마다 도형과 이름을 그린다. 이름은 이름 규칙의 대상 자리 색으로, 하위 이름은 Semantic Token 색으로 칠한다. */
const renderTokenKind =
  (tier: TokenTier) =>
  ({ target, description, subtokens = [] }: TokenKind) =>
    html`
      <fff-figure-card description=${description}>
        <span class="kind-figure" slot="figure" data-tier=${tier} data-kind=${target}></span>
        <fff-code-tag slot="tags" tone=${namePartTones.target}>${target}</fff-code-tag>
        ${subtokens.map(
          subtoken => html`
            <fff-code-tag slot="tags" tone=${tierTones.semantic}>${subtoken}</fff-code-tag>
          `,
        )}
      </fff-figure-card>
    `

/** 토큰 이름 조각이 맡는 자리. 같은 자리는 같은 색으로 칠해, 줄이 달라도 대상과 값의 종류가 같은 위치에 있음을 보인다. */
type NamePart = 'name' | 'target' | 'modifier' | 'kind'

interface NameSegment {
  texts: string[]
  part: NamePart
  label: string
}

const namePartTones: Record<NamePart, TagTone> = {
  name: 'default',
  target: 'blue',
  modifier: 'orange',
  kind: 'green',
}

/** 이름 규칙마다 각 자리에 들어가는 단어의 예를 하나씩 보인다. */
const semanticNameAnatomies: NameSegment[][] = [
  [
    { texts: ['background'], part: 'target', label: '속성' },
    { texts: ['strong'], part: 'modifier', label: '세기·의미' },
    { texts: ['color'], part: 'kind', label: '값의 종류' },
  ],
  [
    { texts: ['foreground'], part: 'target', label: '속성' },
    { texts: ['on-strong'], part: 'modifier', label: '대비 표면' },
    { texts: ['color'], part: 'kind', label: '값의 종류' },
  ],
  [
    { texts: ['interaction'], part: 'name', label: '맥락' },
    { texts: ['hover'], part: 'modifier', label: '상태' },
    { texts: ['background-color'], part: 'kind', label: '값의 종류' },
  ],
]

/** Component Token은 첫 자리에 컴포넌트명을 둔다. */
const componentNameAnatomy: NameSegment[] = [
  { texts: ['button'], part: 'name', label: '컴포넌트' },
  { texts: ['hover'], part: 'modifier', label: '상태' },
  { texts: ['background-color'], part: 'kind', label: '값의 종류' },
]

// 단어가 셋을 넘는 자리는 두 열로 접는다. 열 수를 정해 두어야 자리 폭이 단어 폭에 딱 맞고, 뒤의 '-'가 바로 붙는다.
const slotColumns = (texts: string[]) => {
  if (texts.length <= 3) return texts.length

  return 2
}

const renderNameSegment = ({ texts, part, label }: NameSegment) => html`
  <fff-flex class="name-slot" direction="column" align-items="flex-start" gap="1">
    <div class="slot-words" style=${styleMap({ '--slot-columns': String(slotColumns(texts)) })}>
      ${texts.map(
        text => html`
          <fff-code-tag tone=${namePartTones[part]}>${text}</fff-code-tag>
        `,
      )}
    </div>
    <fff-caption>${label}</fff-caption>
  </fff-flex>
`

const renderNameAnatomy = (segments: NameSegment[]) => {
  const ariaLabel = segments.map(({ label, texts }) => `${label}: ${texts.join(', ')}`).join(' - ')
  return html`
    <div class="name-anatomy" aria-label=${ariaLabel} role="group">
      ${segments.map(
        (segment, index) => html`
          ${index > 0
            ? html`
                <span class="name-joiner" aria-hidden="true">-</span>
              `
            : ''}
          ${renderNameSegment(segment)}
        `,
      )}
    </div>
  `
}

const main = html`
  <fff-main>
    <fff-flex direction="column" gap="16">
      <fff-page-header
        heading="Tokens"
        description="제품의 시각 결정에 이름을 붙인 값입니다. 컴포넌트와 페이지는 값을 직접 쓰지 않고 토큰을 참조합니다. 토큰 하나만 바꿔 그 값을 쓰는 모든 화면을 함께 바꿀 수 있습니다."
      >
        <fff-grid columns="3" gap="6">${primitiveKinds.map(renderTokenKind('primitive'))}</fff-grid>
      </fff-page-header>

      <fff-content-section-list>
        <fff-content-section
          heading="계층"
          description="Primitive는 값을, Semantic은 그 값이 화면에서 맡는 역할을, Component Token은 컴포넌트마다 조정할 자리를 맡습니다."
        >
          <fff-example-stage>
            <fff-flex class="stage-content" direction="column" gap="6">
              ${renderLegend(Object.values(tierLegends))}
              <fff-flex direction="column" gap="6">${tierChains.map(renderTierChain)}</fff-flex>
            </fff-flex>
          </fff-example-stage>
        </fff-content-section>

        <fff-content-section heading="이름 규칙">
          <fff-example-stage>
            <fff-flex class="stage-content" direction="column" gap="6">
              ${semanticNameAnatomies.map(renderNameAnatomy)}
              ${renderNameAnatomy(componentNameAnatomy)}
            </fff-flex>
          </fff-example-stage>
        </fff-content-section>
      </fff-content-section-list>

      <fff-token-section heading="Color" description="색은 면과 글자의 역할과 상태를 구분합니다.">
        <fff-notice
          description="권장 명도 대비. WCAG 2.1 AA 기준 일반 텍스트 4.5:1 이상, 큰 텍스트(24px 이상, 굵게는 18.66px 이상)·아이콘·테두리 3:1 이상"
        ></fff-notice>

        <fff-flex direction="column">
          <fff-grid columns="6" role="group" aria-label="팔레트 색상 토큰">
            ${renderColorTokens(sectionTokens('palette'))}
          </fff-grid>

          <fff-separator></fff-separator>
          <fff-grid columns="4" role="group" aria-label="배경색 토큰">
            ${renderBackgroundTokens(sectionTokens('background'))}
          </fff-grid>

          <fff-separator></fff-separator>
          <fff-grid columns="4" role="group" aria-label="테두리색 토큰">
            ${renderColorTokens(sectionTokens('borderColor'))}
          </fff-grid>

          <fff-separator></fff-separator>
          <fff-grid columns="4" role="group" aria-label="선택 상태 색 토큰">
            ${renderColorTokens(interactionSelectedColors)}
          </fff-grid>

          <fff-separator></fff-separator>
          <fff-flex direction="column" gap="4">
            <fff-example-stage>
              <fff-token-swatches
                .swatches=${categorySwatches(categoryNumbers)}
                .contents=${categoryNumbers.map(() => 'Aa')}
              ></fff-token-swatches>
            </fff-example-stage>
            <fff-token-group>${renderTokenItems(sectionTokens('category'))}</fff-token-group>
          </fff-flex>
        </fff-flex>
      </fff-token-section>

      <fff-token-section
        heading="Typography"
        description="글자 크기와 행간을 한 쌍으로 씁니다. 같은 크기의 글은 어디서나 줄 간격이 같아 읽는 리듬이 흔들리지 않습니다."
      >
        <fff-flex direction="column" gap="4">
          ${TEXT_SIZES.map(
            size => html`
              <fff-type-specimen size=${size}></fff-type-specimen>
            `,
          )}
        </fff-flex>

        <fff-token-group>${renderTokenItems(sectionTokens('typography'))}</fff-token-group>
      </fff-token-section>

      <fff-token-section
        heading="Size"
        description="요소의 높이를 정합니다. 정사각형 요소는 예외로 너비에도 씁니다. 같은 단계를 쓴 요소끼리는 나란히 놓여도 높이가 어긋나지 않습니다."
      >
        <fff-example-stage>
          <fff-token-swatches
            gap="8"
            .swatches=${sizeSwatches(sectionTokens('size'))}
          ></fff-token-swatches>
        </fff-example-stage>
        <fff-token-group>${renderTokenItems(sectionTokens('size'))}</fff-token-group>
      </fff-token-section>

      <fff-token-section
        heading="Space"
        description="요소 사이의 거리를 정합니다. 구조의 층위가 정해진 간격은 Semantic Token을, 나머지는 Primitive 단계를 씁니다. 같은 관계의 요소는 어느 화면에서나 간격이 같아 묶임과 나뉨이 자연스럽게 전해집니다."
      >
        <fff-flex direction="column">
          <fff-flex direction="column" gap="4">
            <fff-example-stage>
              <fff-flex align-items="center" gap="8">
                ${renderSpaceStage(spaceStageTokens)}
              </fff-flex>
            </fff-example-stage>
            <fff-token-group aria-label="space Primitive Token">
              ${renderTokenItems(sectionTokens('space'))}
            </fff-token-group>
          </fff-flex>
          <fff-separator></fff-separator>
          <fff-flex direction="column" gap="4">
            <fff-example-stage>
              <fff-flex gap="4">
                ${renderSpaceSemanticStage(sectionTokens('spaceSemantic'))}
              </fff-flex>
            </fff-example-stage>
            <fff-token-group aria-label="space Semantic Token">
              ${renderTokenItems(sectionTokens('spaceSemantic'))}
            </fff-token-group>
          </fff-flex>
        </fff-flex>
      </fff-token-section>

      <fff-token-section
        heading="Layout"
        description="반복되는 구조의 최대 너비와 여백을 정합니다. 같은 구조는 어느 페이지에서나 같은 폭으로 놓여 화면을 옮겨도 읽는 자리가 흔들리지 않습니다."
      >
        <fff-flex direction="column">
          <fff-token-group aria-label="layout Primitive Token">
            ${renderTokenItems(sectionTokens('layout').filter(name => !isLayoutComposite(name)))}
          </fff-token-group>

          <fff-separator></fff-separator>
          <fff-token-group aria-label="layout Component·Semantic Token">
            ${renderTokenItems(sectionTokens('layout').filter(isLayoutComposite))}
          </fff-token-group>
        </fff-flex>
      </fff-token-section>

      <fff-token-section
        heading="Border"
        description="테두리는 표면의 경계를 긋고, 모서리 곡률은 표면의 위계를 구분합니다."
      >
        <fff-text-list
          .texts=${[
            html`
              ${code('border-radius-large')}는 섹션과 컨테이너처럼 다른 요소를 담는 큰 면에 쓴다.
            `,
            html`
              ${code('border-radius')}는 기본 곡률이다. 컨테이너가 아닌 요소에 쓴다.
            `,
          ]}
        ></fff-text-list>
        <fff-flex direction="column" gap="6">
          <fff-flex direction="column" gap="4">
            <fff-example-stage>
              <fff-flex class="stage-content" direction="column" gap="6">
                <fff-token-swatches
                  .swatches=${[
                    ...borderSwatches(borderWidthTokens),
                    ...radiusSwatches(sectionTokens('radius')),
                  ]}
                ></fff-token-swatches>
                <fff-separator></fff-separator>
                <fff-flex direction="column" align-items="center" gap="4">
                  <fff-code-tag>Nested components</fff-code-tag>
                  <fff-flex align-items="center" gap="2" wrap="wrap">
                    <fff-code-tag>border-radius-large</fff-code-tag>
                    <fff-text>−</fff-text>
                    <fff-code-tag>gap</fff-code-tag>
                    <fff-text>=</fff-text>
                    <fff-code-tag>border-radius</fff-code-tag>
                  </fff-flex>
                  <div
                    class="radius-nest"
                    role="img"
                    aria-label="바깥 모서리에서 간격을 뺀 값이 안쪽 모서리가 되는 예"
                  >
                    <div class="radius-nest-inner"></div>
                  </div>
                </fff-flex>
              </fff-flex>
            </fff-example-stage>
            <fff-token-group aria-label="border Primitive Token">
              ${renderTokenItems([...borderWidthTokens, ...sectionTokens('radius')])}
            </fff-token-group>
          </fff-flex>
          <fff-flex direction="column" gap="4">
            <fff-example-stage>
              <fff-token-swatches
                .swatches=${borderSwatches(borderStyleTokens)}
              ></fff-token-swatches>
            </fff-example-stage>
            <fff-token-group aria-label="border Component·Semantic Token">
              ${renderTokenItems(borderStyleTokens)}
            </fff-token-group>
          </fff-flex>
        </fff-flex>
      </fff-token-section>

      <fff-token-section
        heading="Material"
        description="표면이 뒤 배경에서 떠 보이는 정도와 겹칠 때의 순서를 정합니다. 사용하는 쪽은 그림자·blur·투명도를 색과 조합한 티어를 쓰고, 원시 값은 티어를 정의할 때만 씁니다. 티어가 정하지 않은 속성은 base를 따릅니다."
      >
        <fff-example-stage>${renderPrimitiveMaterialStage()}</fff-example-stage>
        <fff-token-group aria-label="재질 Primitive Token">
          ${renderTokenItems([
            ...sectionTokens('shadow'),
            ...sectionTokens('blur'),
            ...sectionTokens('opacity'),
          ])}
        </fff-token-group>

        <fff-example-stage>
          <div class="material-stage">${renderMaterialStage(sectionTokens('material'))}</div>
        </fff-example-stage>
        <fff-token-group aria-label="재질 티어 토큰">
          ${renderTokenItems(sectionTokens('material'))}
        </fff-token-group>

        <fff-token-group aria-label="겹침 순서 토큰">
          ${renderTokenItems(sectionTokens('zIndex'))}
        </fff-token-group>
      </fff-token-section>

      <fff-token-section
        heading="Transition"
        description="모든 모션은 기본 duration과 easing을 함께 씁니다. 열리는 모션은 더 길게 열고, 패널이 나타나는 transform만 살짝 튀는 open easing을 씁니다. 순차 등장은 delay로 시차를 둡니다. 스테이지에 포인터를 올리면 값마다 움직임이 어떻게 다른지 비교할 수 있습니다."
      >
        <fff-example-stage>
          <fff-flex direction="column" gap="4">${renderMotionStage(motionTracks)}</fff-flex>
        </fff-example-stage>
        <fff-example-stage>
          <fff-flex gap="6">${renderStaggerStage()}</fff-flex>
        </fff-example-stage>
        <fff-token-group>${renderTokenItems(sectionTokens('transition'))}</fff-token-group>
        <fff-table
          caption="반복 모션이 쓰는 값"
          .columns=${loopingMotionColumns}
          .rows=${loopingMotionRows}
        ></fff-table>
      </fff-token-section>

      <fff-component-references .items=${componentReferences}></fff-component-references>
    </fff-flex>

    <fff-component-pager></fff-component-pager>
  </fff-main>
`

renderPage(main)
