import { html } from 'lit'

import type {
  ComponentFeatureItem,
  ComponentPropItemData,
  ComponentRelatedItemData,
} from '@/components/domains/component'

import { componentPropsOf } from '@/components/domains/component'
import { renderPage } from '@/components/layouts/base-layouts'

const relatedComponents: ComponentRelatedItemData[] = [
  { href: 'list-item.html', label: 'List Item' },
  { href: 'surface.html', label: 'Surface' },
]

const componentProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-separator'),
  { name: 'slot: default', type: 'HTMLElement', optional: true },
]

const componentFeatures: ComponentFeatureItem[] = [
  {
    heading: 'Structural',
    description:
      '정보와 정보 사이에 경계를 세워, 복잡한 화면을 논리적인 단위로 나누고 구조화합니다.',
  },
]

const exampleCode = `<fff-separator level="element">또는</fff-separator>
<fff-separator level="section"></fff-separator>`

const main = html`
  <fff-main>
    <fff-page-header
      heading="Separator"
      description="서로 다른 맥락 사이에 긋는 경계선입니다. 요소 사이에는 좁은 간격으로, 섹션 사이에는 넓은 간격으로 선을 두어 내용을 나누므로, 사용자는 화면이 의미 단위로 정돈되어 있다는 인상 속에서 흐름을 따라 읽을 수 있습니다."
    ></fff-page-header>

    <fff-component-example>
      <fff-grid columns="2">
        <div>
          <fff-ui-placeholder></fff-ui-placeholder>
          <fff-separator level="element">또는</fff-separator>
          <fff-ui-placeholder></fff-ui-placeholder>
        </div>

        <div>
          <fff-ui-placeholder></fff-ui-placeholder>
          <fff-separator level="section"></fff-separator>
          <fff-ui-placeholder></fff-ui-placeholder>
        </div>
      </fff-grid>
    </fff-component-example>
    <fff-component-code .code=${exampleCode}></fff-component-code>

    <fff-component-props .props=${componentProps}></fff-component-props>

    <fff-component-tokens .elements=${['fff-separator']}></fff-component-tokens>

    <fff-component-feature-list .features=${componentFeatures}></fff-component-feature-list>

    <fff-component-guide>
      <fff-content-section
        heading-level="3"
        heading="접근성"
        .texts=${[
          '화면 낭독기는 구분선이 놓인 자리에서 구분선이라고 알려, 보조기술 사용자도 맥락이 바뀌는 지점을 안다.',
          "레이블은 선과 별개의 텍스트로 읽히므로, '또는'처럼 앞뒤 맥락을 이어 주는 말만 둔다.",
        ]}
      ></fff-content-section>
    </fff-component-guide>

    <fff-component-section
      heading="Bullet"
      description="단어 사이의 구분선입니다. 콤마·콜론·슬래시·따옴표·괄호처럼 항목을 나열하는 맥락에 쓰며, 텍스트를 드래그해 복사할 때 선택되지 않습니다."
    >
      <fff-flex gap="2">
        <fff-text>업로드 중</fff-text>
        <fff-bullet></fff-bullet>
        <fff-text>3/12개</fff-text>
        <fff-bullet></fff-bullet>
        <fff-text>1m 04s</fff-text>
      </fff-flex>
    </fff-component-section>

    <fff-component-related .items=${relatedComponents}></fff-component-related>

    <fff-component-pager></fff-component-pager>
  </fff-main>
`

renderPage(main)
