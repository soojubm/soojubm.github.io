import { html } from 'lit'

import type { ComponentFeatureItem, ComponentRelatedItemData } from '@/components/domains/component'

import { ICON_NAMES } from '@/components/common'
import { tagToneStyles } from '@/components/common/tag/tag.styles'
import { componentPropsOf, renderComponentPage } from '@/components/domains/component'
import { CATEGORIES } from '@/pages/mocks'

const relatedComponents: ComponentRelatedItemData[] = [
  { href: 'text.html', label: 'Text' },
  { href: 'button.html', label: 'Button' },
]

const componentProps = componentPropsOf('fff-tag')

const componentFeatures: ComponentFeatureItem[] = [
  {
    heading: 'Glanceable',
    description:
      '누르거나 지우는 상호작용이 없는 읽기 전용 정보입니다. 사용자는 화면을 훑는 것만으로 상태·긴급도 같은 부가 정보를 알아봅니다.',
  },
]

const tones = Object.keys(tagToneStyles)

const keywordTagGroupProps = componentPropsOf('fff-keyword-tag-group')

const accentTagProps = componentPropsOf('fff-accent-tag')

const categoryTagProps = componentPropsOf('fff-category-tag')

const statusTagProps = componentPropsOf('fff-status-tag')

const codeTagProps = componentPropsOf('fff-code-tag')

const main = html`
  <fff-main>
    <fff-page-header
      heading="Tag"
      description="인접 요소나 부모 요소를 부연하는 시각 정보입니다. 상태, 카테고리, 키워드로 강조된 시각 정보는 사용자가 복잡한 정보 더미에서 중요한 정보를 우선적으로 파악하도록 돕습니다."
    ></fff-page-header>

    <fff-component-aka
      .items=${[
        'Badge',
        'Label',
        'Keyword',
        'Flag',
        'activity bar counter (vs code)',
        'Counter badge (quantity)',
        'Health',
        'Status Pill',
      ]}
    ></fff-component-aka>

    <fff-flex direction="column" gap="4">
      <fff-tab-list
        value="tone"
        variant="pill"
        .tabs=${[
          { value: 'tone', label: 'Tone' },
          { value: 'icon', label: 'With Icon' },
        ]}
      ></fff-tab-list>
      <fff-tab-panel value="tone">
        <fff-component-example>
          <fff-tag-group>
            ${tones.map(
              tone =>
                html`
                  <fff-tag tone=${tone}>${tone}</fff-tag>
                `,
            )}
          </fff-tag-group>
        </fff-component-example>
      </fff-tab-panel>
      <fff-tab-panel value="icon">
        <fff-component-example>
          <fff-tag icon=${ICON_NAMES.SUCCESS}>Tag</fff-tag>
        </fff-component-example>
      </fff-tab-panel>
    </fff-flex>

    <fff-component-props
      .props=${componentProps}
      .tokenElements=${['fff-tag']}
      .tokenStates=${['tone']}
    ></fff-component-props>

    <fff-component-feature-list .features=${componentFeatures}></fff-component-feature-list>

    <fff-component-guide>
      <fff-content-section
        heading-level="3"
        heading="When to use"
        description="인접한 정보를 상태·분류·키워드로 부연할 때 사용합니다."
      ></fff-content-section>

      <fff-content-section heading-level="3" heading="Screen reader">
        <fff-flex direction="column" gap="4">
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>tone</fff-code-tag>
            <fff-paragraph>
              색은 보조기술에 전달되지 않으므로, 상태나 긴급도는 태그의 글에도 쓴다.
            </fff-paragraph>
          </fff-flex>
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>Tab Key</fff-code-tag>
            <fff-paragraph>
              멈추지 않는다. 읽기 전용이라 키보드 사용자가 할 일 없는 곳에서 멈추지 않는다.
            </fff-paragraph>
          </fff-flex>
        </fff-flex>
      </fff-content-section>
    </fff-component-guide>

    <fff-component-section
      category="semantic"
      heading="MostPopularTag"
      description="여러 항목 가운데 가장 인기 있는 하나를 알립니다."
    >
      <fff-most-popular-tag></fff-most-popular-tag>
    </fff-component-section>

    <fff-component-section
      category="semantic"
      .props=${keywordTagGroupProps}
      heading="KeywordTagGroup"
      description=""
    >
      <fff-keyword-tag-group
        .keywords=${['keyword1', 'keyword2', 'keyword3']}
      ></fff-keyword-tag-group>
    </fff-component-section>

    <fff-component-section
      category="semantic"
      .props=${accentTagProps}
      heading="AccentTag"
      description="단일 엘리먼트에 시각적 강조를 부여하는 작은 라벨형 컴포넌트입니다. 리스트나 카드 안에서 특정 항목 하나를 다른 항목들과 구분 짓거나 콘텐츠의 상태·속성을 짧은 텍스트로 표시할 때 사용합니다."
    >
      <fff-tag-group>
        <fff-accent-tag>Featured</fff-accent-tag>
        <fff-accent-tag>New</fff-accent-tag>
        <fff-accent-tag>Beta</fff-accent-tag>
      </fff-tag-group>
    </fff-component-section>

    <fff-component-section
      category="semantic"
      .props=${categoryTagProps}
      heading="CategoryTag"
      description=""
    >
      <fff-tag-group>
        ${Object.values(CATEGORIES).map(
          ({ label, tone }) => html`
            <fff-category-tag tone=${tone}>${label}</fff-category-tag>
          `,
        )}
      </fff-tag-group>
    </fff-component-section>

    <fff-component-section
      category="semantic"
      .props=${statusTagProps}
      heading="StatusTag"
      description=""
    >
      <fff-tag-group>
        <fff-status-tag variant="success">success</fff-status-tag>
        <fff-status-tag variant="warning">warning</fff-status-tag>
        <fff-status-tag variant="error">error</fff-status-tag>
        <fff-status-tag variant="informative">informative</fff-status-tag>
      </fff-tag-group>
    </fff-component-section>

    <fff-component-section
      category="semantic"
      .props=${codeTagProps}
      heading="CodeTag"
      description="토큰·속성 이름처럼 코드로 읽어야 하는 조각을 태그로 보여 줍니다. 톤은 Tag와 같아, 이름의 자리마다 색을 나눠 칠할 수 있습니다. 문장 속 코드 조각은 fff-code를 씁니다."
    >
      <fff-flex direction="column" gap="6">
        <fff-tag-group>
          <fff-code-tag>default</fff-code-tag>
          <fff-code-tag tone="blue">blue</fff-code-tag>
          <fff-code-tag tone="orange">orange</fff-code-tag>
          <fff-code-tag tone="green">green</fff-code-tag>
        </fff-tag-group>
        <fff-code-tag size="large">avatar.background-color</fff-code-tag>
        <fff-tag-group>
          <fff-code-tag tone="green">Do</fff-code-tag>
          <fff-code-tag tone="red">Don't</fff-code-tag>
        </fff-tag-group>
      </fff-flex>
    </fff-component-section>
    <fff-component-related .items=${relatedComponents}></fff-component-related>
    <fff-component-pager></fff-component-pager>
  </fff-main>
`

renderComponentPage(main)
