import { html } from 'lit'

import type { AvatarSize } from '@/components/common/avatar/avatar'
import type { ChartLegendItem } from '@/components/domains/chart/chart-legend'
import type {
  ComponentPropItemData,
  ComponentRelatedItemData,
  ComponentFeatureItem,
} from '@/components/domains/component'

import {
  dotSizes,
  dotToneColors,
  type DotSize,
  type DotTone,
} from '@/components/common/dot/dot.styles'
import { componentPropsOf, renderComponentPage } from '@/components/domains/component'
import { CATEGORIES } from '@/pages/mocks'

const relatedComponents: ComponentRelatedItemData[] = [
  { href: 'tag.html', label: 'Tag' },
  { href: 'avatar.html', label: 'Avatar' },
]

const componentProps = componentPropsOf('fff-dot')

const tones = Object.keys(dotToneColors) as DotTone[]

const dotSizeList = Object.keys(dotSizes) as DotSize[]

const statusVariants = ['live', 'online', 'new', 'unread'] as const

const userAvatarSizes: AvatarSize[] = ['80', '48', '40', '32']

const legendItems: ChartLegendItem[] = Object.values(CATEGORIES).map(({ label, tone }) => ({
  label,
  tone,
}))

const statusDotProps = componentPropsOf('fff-status-dot')

const progressDotProps = componentPropsOf('fff-progress-dot')

const currentIndicatorProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-pagination'),
  { name: 'change', type: 'CustomEvent detail: value', kind: 'event' },
]

const chartLegendProps = componentPropsOf('fff-chart-legend')

const componentFeatures: ComponentFeatureItem[] = [
  {
    heading: 'Glanceable',
    description:
      '상호작용 없는 읽기 전용 신호입니다. 사용자는 목록을 훑는 것만으로 상태나 종류를 알아봅니다.',
  },
]

const main = html`
  <fff-main>
    <fff-page-header
      heading="Dot"
      description="인접한 정보에 상태를 덧붙이는 시각 정보입니다. 정보 더미에서 가장 낮은 위계를 가져, 주체를 가리지 않고 상태를 함께 전합니다."
    ></fff-page-header>

    <fff-component-aka
      .items=${['Indicator', 'Badge', 'Swatch', 'Legend marker', 'Presence']}
    ></fff-component-aka>

    <fff-flex direction="column" gap="4">
      <fff-tab-list
        value="tone"
        variant="pill"
        .tabs=${[
          { value: 'tone', label: 'Tone' },
          { value: 'size', label: 'Size' },
        ]}
      ></fff-tab-list>
      <fff-tab-panel value="tone">
        <fff-component-example>
          <fff-flex gap="2" align-items="center">
            ${tones.map(
              tone => html`
                <fff-dot tone=${tone}></fff-dot>
              `,
            )}
          </fff-flex>
        </fff-component-example>
      </fff-tab-panel>
      <fff-tab-panel value="size">
        <fff-component-example>
          <fff-flex gap="4" align-items="flex-end">
            ${dotSizeList.map(
              size => html`
                <fff-dot tone="blue" size=${size}></fff-dot>
              `,
            )}
          </fff-flex>
        </fff-component-example>
      </fff-tab-panel>
    </fff-flex>

    <fff-component-props
      .props=${componentProps}
      .tokenElements=${['fff-dot']}
      .tokenStates=${['size', 'tone']}
    ></fff-component-props>

    <fff-component-feature-list .features=${componentFeatures}></fff-component-feature-list>

    <fff-component-guide>
      <fff-content-section
        heading-level="3"
        heading="When to use"
        description="인접한 정보에 상태나 종류를 덧붙일 때 사용합니다. 글로 설명해야 하면 Tag를 사용합니다."
      ></fff-content-section>

      <fff-content-section heading-level="3" heading="Screen reader">
        <fff-flex direction="column" gap="4">
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>aria-hidden</fff-code-tag>
            <fff-paragraph>
              장식이라 보조기술에 전달되지 않는다. 상태를 점으로만 전하면 보조기술 사용자는 알 수
              없으므로, 같은 뜻을 옆의 글로도 쓴다.
            </fff-paragraph>
          </fff-flex>
        </fff-flex>
      </fff-content-section>
    </fff-component-guide>

    <fff-component-section
      category="semantic"
      .props=${statusDotProps}
      heading="StatusDot"
      description="실시간으로 바뀌는 항목의 상태를 알립니다. 사용자는 목록을 훑기만 해도 먼저 볼 항목을 골라냅니다."
    >
      <fff-flex direction="column" gap="6">
        <fff-flex gap="4" align-items="center">
          ${statusVariants.map(
            variant => html`
              <fff-flex gap="1" align-items="center">
                <fff-status-dot variant=${variant}></fff-status-dot>
                <fff-caption>${variant}</fff-caption>
              </fff-flex>
            `,
          )}
        </fff-flex>
        <fff-flex gap="4" align-items="flex-end">
          ${userAvatarSizes.map(
            size => html`
              <fff-flex direction="column" gap="2" align-items="center">
                <fff-user-avatar
                  size=${size}
                  name="수줍이"
                  src="/src/images/soojubm.png"
                  online
                ></fff-user-avatar>
                <fff-caption>${size}</fff-caption>
              </fff-flex>
            `,
          )}
        </fff-flex>
      </fff-flex>
    </fff-component-section>

    <fff-component-section
      category="semantic"
      .props=${progressDotProps}
      heading="ProgressDot"
      description="작업이 어느 단계에 있는지 알립니다. 사용자는 목록을 훑으며 같은 단계의 작업을 바로 찾습니다."
    >
      <fff-flex gap="4" align-items="center">
        <fff-progress-dot variant="todo">시작 전</fff-progress-dot>
        <fff-progress-dot variant="in-progress">진행 중</fff-progress-dot>
        <fff-progress-dot variant="done">완료</fff-progress-dot>
        <fff-progress-dot variant="blocked">보류</fff-progress-dot>
      </fff-flex>
    </fff-component-section>

    <fff-component-section
      category="semantic"
      .props=${currentIndicatorProps}
      heading="CurrentIndicator"
      description="현재 항목입니다."
    >
      <fff-pagination current-page="2" page-count="5"></fff-pagination>
    </fff-component-section>

    <fff-component-section
      category="semantic"
      .props=${chartLegendProps}
      heading="ChartLegend"
      description="차트의 각 시리즈가 어떤 값을 나타내는지 보여 줍니다."
    >
      <fff-chart-legend .items=${legendItems}></fff-chart-legend>
    </fff-component-section>
    <fff-component-related .items=${relatedComponents}></fff-component-related>
    <fff-component-pager></fff-component-pager>
  </fff-main>
`

renderComponentPage(main)
