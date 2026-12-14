import { html } from 'lit'

import type {
  ComponentFeatureItem,
  ComponentPropItemData,
  ComponentRelatedItemData,
} from '@/components/domains/component'

import { componentPropsOf, renderComponentPage } from '@/components/domains/component'

const relatedComponents: ComponentRelatedItemData[] = [
  { href: 'input.html', label: 'Input' },
  { href: 'switch.html', label: 'Switch' },
  { href: 'radio.html', label: 'Radio' },
]

const componentProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-slider'),
  { name: 'input', type: 'CustomEvent detail: value', kind: 'event' },
  { name: 'change', type: 'CustomEvent detail: value', kind: 'event' },
]

const rangeSliderProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-range-slider'),
  { name: 'input', type: 'CustomEvent detail: values', kind: 'event' },
  { name: 'change', type: 'CustomEvent detail: values', kind: 'event' },
]

const componentFeatures: ComponentFeatureItem[] = [
  {
    heading: 'Interactive - input',
    description:
      '정해진 범위 안에서 값을 끌어 고르는 입력 컨트롤입니다. 정확한 숫자가 필요하면 Input을 쓰고, 어림해서 고르는 값에 씁니다.',
  },
]

const main = html`
  <fff-main>
    <fff-page-header
      heading="Slider"
      description="범위 안에서 값을 끌어 고르는 컨트롤입니다. 최소와 최대 사이의 어느 지점인지 한눈에 보이므로, 사용자는 숫자를 직접 입력하지 않고도 값을 가늠하며 고를 수 있습니다."
    ></fff-page-header>

    <fff-component-aka .items=${['Range']}></fff-component-aka>

    <fff-flex direction="column" gap="4">
      <fff-tab-list
        value="slider"
        variant="pill"
        .tabs=${[
          { value: 'slider', label: 'Slider' },
          { value: 'range-slider', label: 'RangeSlider' },
        ]}
      ></fff-tab-list>
      <fff-tab-panel value="slider">
        <fff-component-example>
          <fff-slider name="price" min="0" max="100000" step="1000" value="50000" unit="원">
            최대 가격
          </fff-slider>
        </fff-component-example>
        <fff-component-props
          .props=${componentProps}
          .tokenElements=${['fff-slider']}
        ></fff-component-props>
      </fff-tab-panel>
      <fff-tab-panel value="range-slider">
        <fff-component-example>
          <fff-range-slider min="0" max="100000" step="1000" unit="원" .values=${[20000, 80000]}>
            가격대
          </fff-range-slider>
        </fff-component-example>
        <fff-component-props
          .props=${rangeSliderProps}
          .tokenElements=${['fff-range-slider']}
        ></fff-component-props>
      </fff-tab-panel>
    </fff-flex>

    <fff-component-feature-list .features=${componentFeatures}></fff-component-feature-list>

    <fff-component-guide>
      <fff-content-section
        heading-level="3"
        heading="When to use"
        description="범위 안에서 값을 가늠하며 고를 때 사용합니다. 정확한 숫자를 입력해야 하면 Input을 사용합니다."
      ></fff-content-section>

      <fff-content-section
        heading-level="3"
        heading="Behaviors"
        .texts=${['끄는 동안 바뀌는 값을 바로 알리고, 손을 떼면 값을 확정한다.']}
      ></fff-content-section>

      <fff-content-section heading-level="3" heading="Keyboard and screen reader">
        <fff-flex direction="column" gap="4">
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>Tab Key</fff-code-tag>
            <fff-paragraph>
              손잡이에 포커스가 옮겨 가 마우스 없이도 값을 고를 수 있다.
            </fff-paragraph>
          </fff-flex>
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>Arrow Keys</fff-code-tag>
            <fff-paragraph>
              한 단계씩 값을 바꿔, 끌기 어려운 사용자도 값을 맞출 수 있다.
            </fff-paragraph>
          </fff-flex>
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>Home·End Key</fff-code-tag>
            <fff-paragraph>최소·최대로 바로 이동해 끝 값을 방향키 없이 고른다.</fff-paragraph>
          </fff-flex>
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>aria-valuetext</fff-code-tag>
            <fff-paragraph>단위까지 읽어, 보조기술 사용자가 "50,000원"으로 듣는다.</fff-paragraph>
          </fff-flex>
        </fff-flex>
      </fff-content-section>
    </fff-component-guide>
    <fff-component-related .items=${relatedComponents}></fff-component-related>
    <fff-component-pager></fff-component-pager>
  </fff-main>
`

renderComponentPage(main)
