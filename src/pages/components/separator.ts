import { html } from 'lit'

import type {
  ComponentFeatureItem,
  ComponentPropItemData,
  ComponentRelatedItemData,
} from '@/components/domains/component'

import { componentPropsOf, renderComponentPage } from '@/components/domains/component'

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
      '서로 다른 맥락의 정보 사이에 경계를 세워, 어디서 내용이 바뀌는지 알 수 있게 합니다. 같은 맥락 안에서는 선 없이 간격으로만 구분합니다.',
  },
]

const bulletProps = componentPropsOf('fff-bullet')

const main = html`
  <fff-main>
    <fff-page-header
      heading="Separator"
      description="서로 다른 맥락 사이에 긋는 경계선입니다. 요소 사이에는 좁은 간격으로, 섹션 사이에는 넓은 간격으로 선을 두어 내용을 나누므로, 사용자는 내용이 주제별로 나뉘어 있다는 인상 속에서 흐름을 따라 읽을 수 있습니다."
    ></fff-page-header>

    <fff-component-example>
      <fff-grid columns="3">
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

        <div>
          <fff-ui-placeholder></fff-ui-placeholder>
          <fff-separator level="section" variant="wave"></fff-separator>
          <fff-ui-placeholder></fff-ui-placeholder>
        </div>
      </fff-grid>
    </fff-component-example>

    <fff-component-props
      .props=${componentProps}
      .tokenElements=${['fff-separator']}
    ></fff-component-props>

    <fff-component-feature-list .features=${componentFeatures}></fff-component-feature-list>

    <fff-component-guide>
      <fff-content-section
        heading-level="3"
        heading="When to use"
        description="서로 다른 맥락 사이를 나눌 때 사용합니다."
      ></fff-content-section>

      <fff-content-section
        heading-level="3"
        heading="Screen reader"
        .texts=${[
          '화면 낭독기는 구분선이 놓인 자리에서 구분선이라고 알려, 보조기술 사용자도 맥락이 바뀌는 지점을 안다.',
          "레이블은 선과 별개의 텍스트로 읽히므로, '또는'처럼 앞뒤 맥락을 이어 주는 말만 둔다.",
        ]}
      ></fff-content-section>
    </fff-component-guide>

    <fff-component-section
      category="semantic"
      .props=${bulletProps}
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

renderComponentPage(main)
