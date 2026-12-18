import { html } from 'lit'

import type {
  ComponentFeatureItem,
  ComponentStateItem,
  ComponentPropItemData,
  ComponentRelatedItemData,
} from '@/components/domains/component'

import {
  componentPropsOf,
  subComponentPropsOf,
  renderComponentPage,
} from '@/components/domains/component'

const relatedComponents: ComponentRelatedItemData[] = [
  { href: 'radio.html', label: 'Radio' },
  { href: 'switch.html', label: 'Switch' },
]

const componentProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-checkbox'),
  ...subComponentPropsOf('fff-checkbox-group'),
  { name: 'change', type: 'CustomEvent detail: checked', kind: 'event' },
  { name: 'fff-checkbox-group change', type: 'CustomEvent detail: values', kind: 'event' },
  { name: 'validation-change', type: 'CustomEvent detail: valid, validationText', kind: 'event' },
]

const componentFeatures: ComponentFeatureItem[] = [
  {
    heading: 'Interactive - selection',
    description:
      '여러 선택지에서 여럿을 고를 수 있습니다. 미리 선택된 기본값은 편향된 데이터를 모을 위험이 있어 두지 않습니다.',
  },
  {
    heading: 'Glanceable',
    description: '옵션 목록을 파악하기 쉽게 수직 정렬합니다. 레이블은 최대 2단어로 작성합니다.',
  },
]

const termsProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-terms-agreement'),
  { name: 'validation-change', type: 'CustomEvent detail: valid, validationText', kind: 'event' },
  { name: 'change', type: 'CustomEvent detail: values', kind: 'event' },
]

const componentStates: ComponentStateItem[] = [
  {
    state: 'checked',
    description: '여러 선택지에서 고른 것을 표현하는 맥락에서 갖습니다.',
  },
]

const main = html`
  <fff-main>
    <fff-page-header
      heading="Checkbox"
      description="옵션 목록에서 여러 개를 고르거나 하나의 동의를 표시하는 선택 컨트롤입니다. 옵션마다 따로 선택되므로, 사용자는 해당하는 항목을 모두 골라 원하는 조합을 만들 수 있습니다."
    ></fff-page-header>

    <fff-flex direction="column" gap="4">
      <fff-tab-list
        value="size"
        variant="pill"
        .tabs=${[
          { value: 'size', label: 'Size' },
          { value: 'single', label: 'Single' },
          { value: 'state', label: 'State' },
        ]}
      ></fff-tab-list>
      <fff-tab-panel value="size">
        <fff-component-example>
          <fff-flex direction="column" gap="4">
            <fff-checkbox-group
              name="size-default"
              .options=${[
                { value: 'a', label: '기본 크기' },
                { value: 'b', label: '기본 크기' },
              ]}
            ></fff-checkbox-group>
            <fff-checkbox-group
              name="size-large"
              size="large"
              .options=${[
                { value: 'a', label: 'large 크기' },
                { value: 'b', label: 'large 크기' },
              ]}
            ></fff-checkbox-group>
          </fff-flex>
        </fff-component-example>
      </fff-tab-panel>
      <fff-tab-panel value="single">
        <fff-component-example>
          <fff-checkbox name="remember" value="remember">로그인 상태 유지</fff-checkbox>
        </fff-component-example>
      </fff-tab-panel>
      <fff-tab-panel value="state">
        <fff-component-example>
          <fff-flex direction="column" gap="4">
            <fff-checkbox-group
              name="state"
              .options=${[
                { value: 'unchecked', label: 'Unchecked' },
                { value: 'checked', label: 'Checked' },
                { value: 'disabled', label: 'Disabled', disabled: true },
                { value: 'disabled-checked', label: 'Disabled checked', disabled: true },
              ]}
              .values=${['checked', 'disabled-checked']}
            ></fff-checkbox-group>
            <fff-checkbox indeterminate>Indeterminate</fff-checkbox>
          </fff-flex>
        </fff-component-example>
      </fff-tab-panel>
    </fff-flex>

    <fff-component-props
      .props=${componentProps}
      .tokenElements=${['fff-checkbox']}
      .tokenStyles=${['inputVisuallyHiddenStyles']}
      .tokenStates=${['size']}
    ></fff-component-props>

    <fff-component-feature-list
      .features=${componentFeatures}
      .states=${componentStates}
    ></fff-component-feature-list>

    <fff-component-section
      category="semantic"
      .props=${termsProps}
      heading="TermsAgreement"
      description="약관 목록이 일부만 선택되면 전체 동의 체크박스는 indeterminate로 표시합니다."
    >
      <fff-terms-agreement
        name="terms"
        .options=${[
          { value: 'terms5', label: '이용약관 동의 (필수)', required: true },
          { value: 'terms6', label: '개인정보 수집/이용 동의' },
          { value: 'terms7', label: '개인정보 제3자 제공 동의' },
        ]}
      >
        모두 동의합니다 (선택동의 포함)
      </fff-terms-agreement>

      <fff-surface variant="outlined">
        <fff-checkbox-group
          name="terms-detail"
          .options=${[
            { value: 'gender', label: '성별' },
            { value: 'birth', label: '생년월일' },
          ]}
        ></fff-checkbox-group>
      </fff-surface>
    </fff-component-section>

    <fff-component-guide>
      <fff-content-section
        heading-level="3"
        heading="When to use"
        description="여러 항목을 골라 조합을 만들거나 약관처럼 하나의 동의를 표시할 때 사용합니다. 하나만 골라야 하면 Radio를 사용합니다."
      ></fff-content-section>

      <fff-content-section
        heading-level="3"
        heading="Behaviors"
        .texts=${[
          '일부만 선택된 상태에서 누르면 그 표시가 먼저 풀린 뒤 선택이 바뀐다.',
          '필수 항목은 선택이 바뀔 때마다 다시 검증한다.',
        ]}
      ></fff-content-section>

      <fff-content-section heading-level="3" heading="Keyboard and screen reader">
        <fff-flex direction="column" gap="4">
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>aria-label</fff-code-tag>
            <fff-paragraph>
              그룹에 이름을 주면 보조기술 사용자가 각 항목이 무엇에 대한 선택인지 알 수 있다.
            </fff-paragraph>
          </fff-flex>
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>Tab Key</fff-code-tag>
            <fff-paragraph>
              항목마다 멈춘다. 선택이 서로 독립적이라, 키보드 사용자는 항목을 하나씩 확인하며
              고른다.
            </fff-paragraph>
          </fff-flex>
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>Space Key</fff-code-tag>
            <fff-paragraph>선택하거나 해제한다.</fff-paragraph>
          </fff-flex>
        </fff-flex>
      </fff-content-section>
    </fff-component-guide>
    <fff-component-related .items=${relatedComponents}></fff-component-related>
    <fff-component-pager></fff-component-pager>
  </fff-main>
`

renderComponentPage(main)
