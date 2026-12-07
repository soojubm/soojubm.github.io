import { html } from 'lit'

import type {
  ComponentPropItemData,
  ComponentRelatedItemData,
} from '@/components/domains/component'

import '@/components/domains/ui-placeholder'
import { ICON_NAMES } from '@/components/common'
import { componentPropsOf } from '@/components/domains/component'
import { renderPage } from '@/components/layouts/base-layouts'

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

const exampleCode = `<fff-content-section
  heading-level="3"
  heading="섹션 제목"
  description="..."
  .texts=\${texts}
>
  <!-- 선택: 제목 줄의 동작 -->
  <fff-link slot="action" href="./post.html">모두 보기</fff-link>
  <!-- 설명 아래에 이어지는 본문 -->
</fff-content-section>`

const iconHeaderCode = `<fff-flex direction="column" gap="2">
  <h3 style="font: inherit">
    <fff-list-item
      .avatar=\${{ variant: 'tertiary' }}
      size="medium"
      icon=\${ICON_NAMES.USER}
      label="계정 정보"
      description="로그인에 사용하는 이메일과 비밀번호"
    ></fff-list-item>
  </h3>
  <!-- 본문 -->
</fff-flex>`

const heroSectionCode = `<fff-hero-section
  heading="Hero Title"
  description="..."
  .primaryAction=\${{ label: '콜 투 액션' }}
  .secondaryAction=\${{ label: '더 알아보기' }}
></fff-hero-section>`

const main = html`
  <fff-main>
    <fff-page-header
      heading="Content Section"
      description="제목과 본문을 한 구획으로 묶는 컴포넌트입니다. 제목 줄에 '모두 보기' 같은 동작이 필요하거나 구획을 여러 개 쌓을 때 사용합니다. 제목 단계를 문서 구조에 맞게 지정하면 보조기술 사용자가 제목으로 훑으며 구획을 오갈 수 있습니다."
    ></fff-page-header>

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
    <fff-component-code .code=${exampleCode}></fff-component-code>

    <fff-component-props .props=${contentSectionProps}></fff-component-props>

    <fff-component-section
      heading="아이콘 헤더"
      description="설정 화면처럼 아이콘으로 구획을 찾는 곳에서 씁니다. 헤더를 제목 태그로 감싸야 보조기술 사용자가 구획 단위로 건너뛸 수 있습니다."
      .code=${iconHeaderCode}
    >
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
    </fff-component-section>

    <fff-component-section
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
      heading="Hero Section"
      description="페이지 최상단에서 가장 먼저 읽히는 제목과 설명을 세웁니다. 사용자는 페이지의 목적과 시작점을 한눈에 알 수 있습니다."
      .code=${heroSectionCode}
    >
      <fff-hero-section
        heading="Hero Title"
        description="이런 생각을 한 건 다들 식탁에 앉은 후였고, 나는 재미있는 고래잡이 이야기를 들을 기대에 부풀었다. 그런데 이거 참 놀랍게도 거의 모두가 깊은 침묵에 잠겼다. 이야기를 들을 기대에 부풀었다. 그런데 이거 참 놀랍게도 거의 모두가 깊은 침묵에 잠겼다."
        .primaryAction=${{ label: '콜 투 액션' }}
        .secondaryAction=${{ label: '더 알아보기' }}
      ></fff-hero-section>
    </fff-component-section>

    <fff-component-section
      heading="Flex"
      description="배치만 맡는 유틸리티 컴포넌트입니다. 자식을 가로나 세로 한 줄로 놓습니다."
    >
      <fff-flex-preview></fff-flex-preview>
    </fff-component-section>
    <fff-component-props .props=${flexProps}></fff-component-props>

    <fff-component-section
      heading="Grid"
      description="배치만 맡는 유틸리티 컴포넌트입니다. 반복되는 항목을 열 단위로 놓습니다."
    >
      <fff-grid-preview></fff-grid-preview>
    </fff-component-section>
    <fff-component-props .props=${gridProps}></fff-component-props>

    <fff-component-related .items=${relatedComponents}></fff-component-related>

    <fff-component-pager></fff-component-pager>
  </fff-main>
`

renderPage(main)
