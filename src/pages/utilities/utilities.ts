import { html } from 'lit'

import type { ComponentPropItemData } from '@/components/domains/component'

import '@/components/domains/component/component-notice'
import { componentPropsOf } from '@/components/domains/component'
import { renderPage } from '@/components/layouts/base-layouts'

const contentSectionCode = `<fff-content-section heading-level="3" heading="액션이 있는 섹션">
  <fff-link slot="action" href="./post.html">모두 보기</fff-link>
</fff-content-section>`

const textBlockCode = `<fff-text-block level="3" heading="제목" description="..."></fff-text-block>`

const sharedStyleNames = [
  'buttonBaseStyles',
  'buttonInteractiveStyles',
  'iconButtonStyles',
  'inputBaseStyles',
  'textfieldStyles',
  'inputSelectionGroupStyles',
  'inputVisuallyHiddenStyles',
  'listItemInteractiveStyles',
  'menuItemStyles',
  'surfaceBaseStyles',
  'overlaySurfaceStyles',
  'sheetPositionStyles',
  'dotStyles',
  'tagToneStyles',
]

const flexProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-flex'),
  { name: 'slot: default', type: 'HTMLElement', optional: true },
]

const gridProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-grid'),
  { name: 'slot: default', type: 'HTMLElement', optional: true },
]

const contentSectionProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-content-section'),
  { name: 'slot: default', type: 'HTMLElement', optional: true },
  { name: 'slot: action', type: 'HTMLElement', optional: true },
]

const textBlockProps: ComponentPropItemData[] = componentPropsOf('fff-text-block')

const main = html`
  <fff-main>
    <fff-page-header
      heading="Utilities"
      description="특정 도메인에 속하지 않는 유틸리티 컴포넌트입니다. 조합만으로 화면을 빠르게 만들 수 있고, 어느 화면에서나 같은 간격과 위계로 정돈되어 사용자가 화면 구조를 일관되게 읽습니다."
    ></fff-page-header>

    <fff-page-body>
      <fff-component-section heading="Flex" description="자식을 가로나 세로 한 줄로 배치합니다.">
        <fff-flex-preview></fff-flex-preview>
      </fff-component-section>
      <fff-component-props .props=${flexProps}></fff-component-props>

      <fff-component-section heading="Grid" description="반복되는 항목을 열 단위로 늘어놓습니다.">
        <fff-grid-preview></fff-grid-preview>
      </fff-component-section>
      <fff-component-props .props=${gridProps}></fff-component-props>

      <fff-component-section
        heading="Content Section"
        description="제목과 본문을 한 구획으로 묶습니다. 제목 줄에 '모두 보기' 같은 동작이 필요하거나 구획을 여러 개 쌓을 때 사용합니다. 제목 단계를 문서 구조에 맞게 지정하면 보조기술 사용자가 제목으로 훑으며 구획을 오갈 수 있습니다."
        .code=${contentSectionCode}
      >
        <fff-flex direction="column" gap="3">
          <fff-content-section heading-level="4" heading="액션이 있는 섹션">
            <fff-link slot="action" href="./post.html">모두 보기</fff-link>
          </fff-content-section>
        </fff-flex>
      </fff-component-section>
      <fff-component-props .props=${contentSectionProps}></fff-component-props>

      <fff-component-section
        heading="Text Block"
        description="제목 바로 아래 설명이 붙는 한 쌍을 놓습니다. 제목 줄에 동작이 필요하거나 구획을 쌓을 때는 Content Section을 씁니다. 문서 안의 깊이가 깊어질수록 제목과 설명이 함께 작아져 위계가 유지됩니다."
        .code=${textBlockCode}
      >
        <fff-flex direction="column" gap="3">
          <fff-text-block
            level="1"
            heading="Level 1 Title"
            description="페이지 전체를 소개하는 가장 큰 단계입니다."
          ></fff-text-block>
          <fff-text-block
            level="3"
            heading="Level 3 Title"
            description="한 구획 안에서 하위 주제를 소개하는 단계입니다."
          ></fff-text-block>
          <fff-text-block
            level="4"
            heading="Level 4 Title"
            description="세부 항목을 소개하는 가장 작은 단계입니다."
          ></fff-text-block>
        </fff-flex>
      </fff-component-section>
      <fff-component-props .props=${textBlockProps}></fff-component-props>

      <fff-component-section
        heading="공유 스타일"
        description="여러 컴포넌트가 함께 쓰는 스타일 선언입니다. 컴포넌트의 스타일 목록에 넣어 조합하며, 적용 대상은 사용하는 쪽이 정하므로 같은 계열의 컴포넌트가 같은 모양과 동작을 유지합니다."
      >
        <fff-flex wrap="wrap" gap="2">
          ${sharedStyleNames.map(
            name => html`
              <fff-code-tag>${name}</fff-code-tag>
            `,
          )}
        </fff-flex>
      </fff-component-section>
    </fff-page-body>

    <fff-component-pager></fff-component-pager>
  </fff-main>
`

renderPage(main)
