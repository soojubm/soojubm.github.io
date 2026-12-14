import { html } from 'lit'

import type {
  ComponentFeatureItem,
  ComponentStateItem,
  ComponentPropItemData,
  ComponentReferenceItemData,
  ComponentRelatedItemData,
} from '@/components/domains/component'
import type { OptionItem } from '@/types'

import { componentPropsOf, renderComponentPage } from '@/components/domains/component'

const relatedComponents: ComponentRelatedItemData[] = [
  { href: 'checkbox.html', label: 'Checkbox' },
  { href: 'switch.html', label: 'Switch' },
  { href: 'menu-item.html', label: 'Menu Item' },
]

// 카드형 라디오를 별도 페이지로 문서화하는 디자인 시스템.
const componentReferences: ComponentReferenceItemData[] = [
  {
    href: 'https://www.chakra-ui.com/docs/components/radio-card',
    label: 'Chakra UI - Radio Card',
  },
  {
    href: 'https://carbondesignsystem.com/components/tile/usage/',
    label: 'Carbon - Selectable Tile',
  },
  {
    href: 'https://www.lightningdesignsystem.com/components/visual-picker/',
    label: 'Lightning - Visual Picker',
  },
]

const groupProps = componentPropsOf('fff-radio-group')

const componentProps: ComponentPropItemData[] = [
  ...groupProps,
  { name: 'change', type: 'CustomEvent detail: value', kind: 'event' },
  { name: 'validation-change', type: 'CustomEvent detail: valid, validationText', kind: 'event' },
]

const componentFeatures: ComponentFeatureItem[] = [
  {
    heading: 'Interactive - selection',
    description:
      '여러 선택지 중 하나만 고르며, 그룹이 단일 선택을 보장합니다. 미리 선택된 기본값은 편향된 데이터를 모을 위험이 있으니, 기본값을 꼭 두어야 하면 첫 번째 옵션으로 둡니다.',
  },
  {
    heading: 'Glanceable',
    description:
      '옵션을 세로로 늘어놓아 목록을 쉽게 훑게 합니다. 옵션은 5개까지 두고, 그보다 많으면 Select나 가로로 스크롤되는 칩을 씁니다.',
  },
]

const membershipOptions: OptionItem[] = [
  { value: 'basic', label: '베이직 요금제' },
  { value: 'premium', label: '프리미엄 요금제' },
  { value: 'ultimate', label: '얼티메이트 요금제', disabled: true },
]

const radioCardProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-radio-card-group'),
  { name: 'change', type: 'CustomEvent detail: value', kind: 'event' },
]

const componentStates: ComponentStateItem[] = [
  {
    state: 'checked',
    description: '여러 선택지 중 고른 하나를 표현하는 맥락에서 갖습니다.',
  },
]

const main = html`
  <fff-main>
    <fff-page-header
      heading="RadioGroup"
      description="옵션 목록에서 하나만 고르는 선택 컨트롤입니다. 한 옵션을 고르면 그룹 안의 다른 선택이 해제되므로, 사용자는 모든 선택지를 한눈에 비교한 뒤 서로 배타적인 옵션 중 하나를 확실하게 고를 수 있습니다."
    ></fff-page-header>

    <fff-flex direction="column" gap="4">
      <fff-tab-list
        value="size"
        variant="pill"
        .tabs=${[
          { value: 'size', label: 'Size' },
          { value: 'state', label: 'State' },
        ]}
      ></fff-tab-list>
      <fff-tab-panel value="size">
        <fff-component-example>
          <fff-flex direction="column" gap="4">
            <fff-radio-group
              name="membership-size-default"
              value="basic"
              .options=${membershipOptions.slice(0, 2)}
            ></fff-radio-group>
            <fff-radio-group
              name="membership-size-large"
              size="large"
              value="basic"
              .options=${membershipOptions.slice(0, 2)}
            ></fff-radio-group>
          </fff-flex>
        </fff-component-example>
      </fff-tab-panel>
      <fff-tab-panel value="state">
        <fff-component-example>
          <fff-flex direction="column" gap="6">
            <fff-flex direction="column" gap="4">
              <fff-radio-group
                name="membership-option-disabled"
                value="premium"
                .options=${membershipOptions}
              ></fff-radio-group>
              <fff-radio-group
                name="membership-disabled"
                value="premium"
                disabled
                .options=${membershipOptions.slice(0, 2)}
              ></fff-radio-group>
            </fff-flex>
          </fff-flex>
        </fff-component-example>
      </fff-tab-panel>
    </fff-flex>

    <fff-component-props
      .props=${componentProps}
      .tokenElements=${['fff-radio']}
      .tokenStates=${['size']}
    ></fff-component-props>

    <fff-component-feature-list
      .features=${componentFeatures}
      .states=${componentStates}
    ></fff-component-feature-list>

    <fff-component-section
      category="semantic"
      .props=${radioCardProps}
      heading="RadioCard"
      description="레이블만으로 부족해 가격·배지·설명을 넣어야 할 때, 면 전체를 선택지로 만듭니다."
    >
      <fff-radio-card-group name="license" value="standard">
        <fff-radio-card value="standard" checked>
          <fff-text-block
            level="4"
            heading="Standard License"
            description="개인·사내 프로젝트에 사용할 수 있습니다."
          ></fff-text-block>
          <fff-flex align-items="center" gap="2">
            <fff-text>₩ 2,000</fff-text>
            <fff-tag>460P 적립</fff-tag>
          </fff-flex>
        </fff-radio-card>
        <fff-radio-card value="extended">
          <fff-text-block
            level="4"
            heading="Extended License"
            description="재판매·배포용 제품에 포함할 수 있습니다."
          ></fff-text-block>
          <fff-flex align-items="center" gap="2">
            <fff-text>₩ 12,000</fff-text>
            <fff-tag>2,760P 적립</fff-tag>
          </fff-flex>
        </fff-radio-card>
      </fff-radio-card-group>
    </fff-component-section>

    <fff-component-guide>
      <fff-content-section
        heading-level="3"
        heading="When to use"
        description="서로 배타적인 옵션 중 하나를 고를 때 사용합니다. 여러 개를 고를 수 있으면 Checkbox를 사용합니다."
      ></fff-content-section>

      <fff-content-section
        heading-level="3"
        heading="Behaviors"
        .texts=${[
          '한 옵션을 고르면 같은 그룹의 다른 선택이 해제된다.',
          '필수 그룹은 선택이 바뀔 때마다 다시 검증한다.',
        ]}
      ></fff-content-section>

      <fff-content-section heading-level="3" heading="Keyboard and screen reader">
        <fff-flex direction="column" gap="4">
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>aria-label</fff-code-tag>
            <fff-paragraph>
              그룹에 이름을 주면 보조기술 사용자가 무엇을 고르는지 알 수 있다.
            </fff-paragraph>
          </fff-flex>
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>Tab Key</fff-code-tag>
            <fff-paragraph>
              그룹에 한 번만 들어오고, 다음 입력으로 넘어갈 때도 그룹을 한 번에 건너뛴다.
            </fff-paragraph>
          </fff-flex>
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>Arrow Keys</fff-code-tag>
            <fff-paragraph>항목을 옮기면 그 항목이 바로 선택된다.</fff-paragraph>
          </fff-flex>
        </fff-flex>
      </fff-content-section>
    </fff-component-guide>
    <fff-component-related .items=${relatedComponents}></fff-component-related>
    <fff-component-references .items=${componentReferences}></fff-component-references>
    <fff-component-pager></fff-component-pager>
  </fff-main>
`

renderComponentPage(main)
