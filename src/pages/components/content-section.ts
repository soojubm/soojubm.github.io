import { html } from 'lit'

import type {
  ComponentPropItemData,
  ComponentRelatedItemData,
  ComponentFeatureItem,
} from '@/components/domains/component'

import '@/components/domains/ui-placeholder'
import { ICON_NAMES } from '@/components/common'
import { componentPropsOf, renderComponentPage } from '@/components/domains/component'

const relatedComponents: ComponentRelatedItemData[] = [
  { href: 'text.html', label: 'Text' },
  { href: 'list-item.html', label: 'List Item' },
  { href: 'separator.html', label: 'Separator' },
  { href: 'surface.html', label: 'Surface' },
  { href: 'layout.html', label: 'Layout' },
]

const contentSectionProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-content-section'),
  { name: 'slot: default', type: 'HTMLElement', optional: true },
  { name: 'slot: action', type: 'HTMLElement', optional: true },
]

const flexProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-flex'),
  { name: 'slot: default', type: 'HTMLElement', optional: true },
]

const gridProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-grid'),
  { name: 'slot: default', type: 'HTMLElement', optional: true },
]

const contentSectionListProps = componentPropsOf('fff-content-section-list')

const heroProps = componentPropsOf('fff-hero-section')

const componentFeatures: ComponentFeatureItem[] = [
  {
    heading: 'Structural',
    description: '제목·설명·본문을 한 구획으로 묶고, 구획 사이의 간격을 맡습니다.',
  },
  {
    heading: 'Hierarchical',
    description:
      '구획마다 문서 구조 안의 단계를 갖습니다. 하위 구획은 한 단계 낮은 제목과 좁은 간격으로 이어져 같은 묶음으로 읽힙니다.',
  },
]

const renderSlot = (label: string) => html`
  <fff-ui-placeholder variant="slot" style="--ui-placeholder-height: var(--size-32)">
    <fff-text size="12" weight="bold">${label}</fff-text>
  </fff-ui-placeholder>
`

const main = html`
  <fff-main>
    <fff-page-header
      heading="Content Section"
      description="제목과 본문을 한 구획으로 묶는 컴포넌트입니다. 구획마다 문서 구조 안의 단계를 가지므로, 사용자는 제목 단위로 훑으며 필요한 구획으로 넘어갈 수 있습니다."
    ></fff-page-header>

    <fff-flex direction="column" gap="4">
      <fff-tab-list
        value="default"
        variant="pill"
        .tabs=${[
          { value: 'default', label: 'Default' },
          { value: 'centered', label: 'Centered' },
          { value: 'icon-header', label: 'Icon Header' },
        ]}
      ></fff-tab-list>
      <fff-tab-panel value="default">
        <fff-component-example>
          <fff-content-section
            heading-level="3"
            heading="섹션 제목"
            description="설명 아래에 목록과 본문이 이어집니다."
            .texts=${['항목마다 한 가지만 씁니다.', '순서가 중요하면 number를 씁니다.']}
          >
            <fff-link slot="action" href="./post.html">모두 보기</fff-link>
            <fff-ui-placeholder variant="slot">
              <fff-text size="12" weight="bold">slot: default — 본문</fff-text>
            </fff-ui-placeholder>
          </fff-content-section>
        </fff-component-example>
      </fff-tab-panel>
      <fff-tab-panel value="centered">
        <fff-component-example>
          <fff-content-section
            centered
            heading-level="3"
            heading="섹션 제목"
            description="가운데 정렬한 제목과 설명 아래에 본문이 이어집니다."
          >
            <fff-ui-placeholder variant="slot">
              <fff-text size="12" weight="bold">slot: default — 본문</fff-text>
            </fff-ui-placeholder>
          </fff-content-section>
        </fff-component-example>
      </fff-tab-panel>
      <fff-tab-panel value="icon-header">
        <fff-component-example>
          <fff-flex direction="column" gap="2">
            <h3 style="font: inherit">
              <fff-list-item
                .avatar=${{ variant: 'tertiary' }}
                size="medium"
                icon=${ICON_NAMES.USER}
                label="계정 정보"
                description="로그인에 사용하는 이메일과 비밀번호"
              ></fff-list-item>
            </h3>
            <fff-ui-placeholder variant="slot">
              <fff-text size="12" weight="bold">본문</fff-text>
            </fff-ui-placeholder>
          </fff-flex>
        </fff-component-example>
      </fff-tab-panel>
    </fff-flex>

    <fff-component-props .props=${contentSectionProps}></fff-component-props>

    <fff-component-feature-list .features=${componentFeatures}></fff-component-feature-list>

    <fff-component-guide>
      <fff-content-section
        heading-level="3"
        heading="When to use"
        description="페이지를 주제별 구획으로 나눠, 사용자가 제목 단위로 훑을 수 있게 할 때 사용합니다."
      ></fff-content-section>

      <fff-content-section heading-level="3" heading="Screen reader">
        <fff-flex direction="column" gap="4">
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>heading-level</fff-code-tag>
            <fff-paragraph>
              구획마다 문서 구조 안의 단계를 준다. 보조기술 사용자는 제목 단위로 건너뛰며 필요한
              구획으로 간다.
            </fff-paragraph>
          </fff-flex>
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>heading</fff-code-tag>
            <fff-paragraph>
              구획 머리를 직접 만들 때는 제목 태그로 감싼다. 감싸지 않으면 그 구획은 제목 단위
              탐색에서 빠진다.
            </fff-paragraph>
          </fff-flex>
        </fff-flex>
      </fff-content-section>
    </fff-component-guide>

    <fff-component-anatomy
      .parts=${[
        '제목 — 구획이 무엇에 대한 것인지 이름을 붙입니다.',
        '설명 — 제목 아래에서 구획이 다루는 내용을 안내합니다.',
        '목록 — 설명에 이어 짚어 줄 항목을 하나씩 나열합니다.',
        '액션 — 제목 줄에서 구획 전체에 대한 동작을 제공합니다.',
        '본문 — 구획의 내용입니다.',
      ]}
      .markers=${[
        { placement: 'inline-start', offset: '0.75rem' },
        { placement: 'inline-start', offset: '2.75rem' },
        { placement: 'inline-start', offset: '4.75rem' },
        { placement: 'inline-end', offset: '0.75rem' },
        { placement: 'inline-start', offset: '9.6rem' },
      ]}
    >
      <fff-content-section
        heading-level="3"
        heading="섹션 제목"
        description="설명 아래에 목록과 본문이 이어집니다."
        .texts=${['항목마다 한 가지만 씁니다.', '순서가 중요하면 number를 씁니다.']}
      >
        <fff-link slot="action" href="./post.html">모두 보기</fff-link>
        ${renderSlot('slot: default — 본문')}
      </fff-content-section>
    </fff-component-anatomy>

    <fff-component-section
      category="semantic"
      .props=${contentSectionListProps}
      heading="ContentSectionList"
      description="구획을 쌓을 때 사이 간격을 맡습니다. 한 구획 안의 하위 구획은 간격을 좁혀 같은 묶음으로 읽히게 합니다."
    >
      <fff-content-section-list>
        <fff-content-section heading-level="3" heading="구획">
          <fff-content-section-list size="small">
            <fff-content-section
              heading-level="4"
              heading="하위 구획"
              description="좁은 간격으로 이어집니다."
            ></fff-content-section>
            <fff-content-section
              heading-level="4"
              heading="하위 구획"
              description="좁은 간격으로 이어집니다."
            ></fff-content-section>
          </fff-content-section-list>
        </fff-content-section>
        <fff-content-section
          heading-level="3"
          heading="다음 구획"
          description="넓은 간격으로 나뉩니다."
        ></fff-content-section>
      </fff-content-section-list>
    </fff-component-section>

    <fff-component-section
      category="semantic"
      .props=${heroProps}
      heading="Hero Section"
      description="페이지가 무엇을 다루는지 밝히는 제목과 설명입니다. 사용자는 이 페이지가 찾던 곳인지 바로 판단할 수 있습니다."
    >
      <fff-hero-section
        heading="Hero Title"
        description="이런 생각을 한 건 다들 식탁에 앉은 후였고, 나는 재미있는 고래잡이 이야기를 들을 기대에 부풀었다. 그런데 이거 참 놀랍게도 거의 모두가 깊은 침묵에 잠겼다. 이야기를 들을 기대에 부풀었다. 그런데 이거 참 놀랍게도 거의 모두가 깊은 침묵에 잠겼다."
        .primaryAction=${{ label: '콜 투 액션' }}
        .secondaryAction=${{ label: '더 알아보기' }}
      ></fff-hero-section>
    </fff-component-section>

    <fff-component-section
      .props=${flexProps}
      heading="Flex"
      description="자식을 가로나 세로 한 줄로 놓는 레이아웃입니다."
    >
      <fff-flex-preview></fff-flex-preview>
    </fff-component-section>

    <fff-component-section
      .props=${gridProps}
      heading="Grid"
      description="반복되는 항목을 열로 나누어 놓는 레이아웃입니다."
    >
      <fff-grid-preview></fff-grid-preview>
    </fff-component-section>
    <fff-component-related .items=${relatedComponents}></fff-component-related>
    <fff-component-pager></fff-component-pager>
  </fff-main>
`

renderComponentPage(main)
