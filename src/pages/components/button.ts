import '@/components/common'
import { html } from 'lit'

import type {
  ComponentFeatureItem,
  ComponentPropItemData,
  ComponentReferenceItemData,
  ComponentRelatedItemData,
} from '@/components/domains/component'

import { ICON_NAMES } from '@/components/common'
import { componentPropsOf, renderComponentPage } from '@/components/domains/component'

const relatedComponents: ComponentRelatedItemData[] = [
  { href: 'icon-button.html', label: 'Icon Button' },
  { href: 'toggle-button.html', label: 'Toggle Button' },
  { href: 'link.html', label: 'Link' },
]

const componentReferences: ComponentReferenceItemData[] = [
  {
    href: 'https://developer.android.com/reference/android/widget/HorizontalScrollView',
    label: 'Android - HorizontalScrollView',
  },
  {
    href: 'https://developer.android.com/reference/com/google/android/material/chip/ChipGroup',
    label: 'Android - ChipGroup',
  },
  {
    href: 'https://m3.material.io/components/segmented-buttons/overview',
    label: 'Material Design 3 - Segmented Buttons',
  },
  {
    href: 'https://developer.apple.com/design/human-interface-guidelines/segmented-controls',
    label: 'Apple HIG - Segmented Controls',
  },
  {
    href: 'https://www.w3.org/WAI/ARIA/apg/patterns/listbox/',
    label: 'WAI-ARIA APG - Listbox Pattern',
  },
]

const componentProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-button'),
  { name: 'click', type: '(e: MouseEvent) => void', kind: 'event' },
]

const componentFeatures: ComponentFeatureItem[] = [
  {
    heading: 'Interactive - action',
    description:
      '과업을 마무리하는 최종 행동이라, 한 번 실행하면 같은 화면에서 다시 실행하지 않습니다. 단, 전송에 실패했다면 다시 실행할 수 있습니다.',
  },
  {
    heading: 'Feedback',
    description:
      '결과가 화면 변화로 드러나면 그 변화가 곧 피드백입니다. 로그인한 뒤 홈으로 이동해 피드가 보이면, 사용자는 따로 알리지 않아도 로그인됐다는 것을 압니다.',
  },
  {
    heading: 'Hierarchical',
    description:
      '같은 화면의 행동 사이에 중요도 순서를 세웁니다. 가장 중요한 행동 하나만 primary로 두어, 사용자는 무엇부터 눌러야 하는지 알 수 있습니다.',
  },
  {
    heading: 'Groupable',
    description: '같은 결정에 속한 행동이 여럿일 때 묶어 씁니다.',
  },
]

const chipNamingRows = html`
  <tr>
    <th scope="row">Assist chip</th>
    <td colspan="2">Action chip</td>
    <td>M2의 Action chip은 toggle이 아님.</td>
  </tr>
  <tr>
    <th scope="row" rowspan="2">Filter chip</th>
    <td colspan="2">Choice chip</td>
    <td>M3에서도 Flutter는 single-select filter chip을 ChoiceChip으로 구현한다.</td>
  </tr>
  <tr>
    <td colspan="2">Filter chip</td>
    <td>M2에서는 checkbox 대안, M3/Flutter에서는 다중 선택 filter chip에 대응한다.</td>
  </tr>
  <tr>
    <th scope="row">Input chip</th>
    <td colspan="2">Input chip</td>
    <td>삭제 가능. 필요하면 선택 또는 press 동작도 가질 수 있다.</td>
  </tr>
  <tr>
    <th scope="row">Suggestion chip</th>
    <td>Action chip에 가까움</td>
    <td>Action chip</td>
    <td>Flutter M3에서 ActionChip은 Assist/Suggestion chip으로 사용.</td>
  </tr>
  <tr>
    <th scope="row">-</th>
    <td>Chip</td>
    <td>Chip / RawChip</td>
    <td>RawChip은 Flutter의 위젯.</td>
  </tr>
`

const buttonGroupProps = componentPropsOf('fff-button-group')

const showMoreProps = componentPropsOf('fff-show-more-button')

const addButtonProps = componentPropsOf('fff-add-button')

const socialAuthProps = componentPropsOf('fff-social-auth-button')

const main = html`
  <fff-main>
    <fff-page-header
      heading="Button"
      description="사용자 여정의 핵심 과업을 실행하는 컨트롤입니다. 화면 안 행동 사이의 위계를 세워, 사용자는 지금 가장 중요한 행동이 무엇인지 알 수 있습니다."
    ></fff-page-header>

    <fff-flex direction="column" gap="4">
      <fff-tab-list
        value="variant"
        variant="pill"
        .tabs=${[
          { value: 'variant', label: 'Variant' },
          { value: 'size', label: 'Size' },
          { value: 'icon', label: 'Icon' },
          { value: 'state', label: 'State' },
        ]}
      ></fff-tab-list>
      <fff-tab-panel value="variant">
        <fff-component-example full-width>
          <fff-button-group>
            <fff-button variant="primary">primary</fff-button>
            <fff-button variant="secondary">secondary</fff-button>
            <fff-button variant="tertiary">tertiary</fff-button>
          </fff-button-group>
          <fff-separator></fff-separator>
          <fff-button variant="primary" destructive>destructive</fff-button>
        </fff-component-example>
      </fff-tab-panel>
      <fff-tab-panel value="size">
        <fff-component-example>
          <fff-button-group>
            <fff-button variant="primary" size="large">large</fff-button>
            <fff-button variant="primary">medium</fff-button>
          </fff-button-group>
        </fff-component-example>
      </fff-tab-panel>
      <fff-tab-panel value="icon">
        <fff-component-example>
          <fff-button-group>
            <fff-button variant="secondary" icon=${ICON_NAMES.PREVIOUS}>이전</fff-button>
            <fff-button variant="secondary" icon=${ICON_NAMES.NEXT} icon-position="trailing">
              다음
            </fff-button>
          </fff-button-group>
        </fff-component-example>
      </fff-tab-panel>
      <fff-tab-panel value="state">
        <fff-component-example>
          <fff-button-group>
            <fff-button variant="secondary">hovered</fff-button>
            <fff-button variant="secondary">focused</fff-button>
            <fff-button variant="secondary" disabled>disabled</fff-button>
          </fff-button-group>
        </fff-component-example>
      </fff-tab-panel>
    </fff-flex>

    <fff-component-props
      .props=${componentProps}
      .tokenElements=${['fff-button']}
      .tokenStates=${['variant', 'size']}
    ></fff-component-props>

    <fff-component-feature-list .features=${componentFeatures}></fff-component-feature-list>

    <fff-component-guide>
      <fff-paragraph-group>
        <fff-component-aka
          .items=${['Tag', 'Pill', 'Badge', 'Token', 'Label', 'Pick Button']}
        ></fff-component-aka>
      </fff-paragraph-group>
      <fff-text-block
        level="3"
        heading="불완전한 폼도 제출하게 둔다"
        description="비활성화된 버튼은 두지 않고, 오류 메시지로 무엇이 잘못됐는지 알립니다."
      ></fff-text-block>
    </fff-component-guide>

    <fff-component-section
      category="semantic"
      .props=${buttonGroupProps}
      heading="Button Group"
      .checks=${[
        'primary 버튼에 먼저 포커스한다. 키보드 사용자는 보조 액션을 지나지 않고 핵심 행동에 바로 닿는다',
        '포커스 순서는 마크업 순서로 맞추고, 화면에 보이는 배치는 정렬로 따로 잡는다',
      ]}
      description="같은 결정에 속한 액션을 한 묶음으로 둡니다."
    >
      <fff-tab-list
        slot="tabs"
        value="confirm"
        variant="pill"
        .tabs=${[
          { value: 'confirm', label: 'Confirm' },
          { value: 'step', label: 'Step' },
          { value: 'cta', label: 'CTA' },
        ]}
      ></fff-tab-list>
      <fff-tab-panel value="confirm">
        <fff-button-group>
          <fff-button variant="secondary">취소</fff-button>
          <fff-button variant="primary">저장</fff-button>
        </fff-button-group>
      </fff-tab-panel>
      <fff-tab-panel value="step">
        <fff-button-group>
          <fff-button variant="tertiary">건너뛰기</fff-button>
          <fff-button variant="secondary">이전</fff-button>
          <fff-button variant="primary">다음</fff-button>
        </fff-button-group>
      </fff-tab-panel>
      <fff-tab-panel value="cta">
        <fff-button-group>
          <fff-button variant="primary" href="#">지금 가입하기</fff-button>
          <fff-button variant="tertiary">더 알아보기</fff-button>
        </fff-button-group>
      </fff-tab-panel>
    </fff-component-section>

    <fff-component-section
      category="semantic"
      .props=${showMoreProps}
      heading="ShowMoreButton"
      full-width
      description="목록의 나머지 항목을 이어서 보여 줍니다."
      .checks=${[
        '목록 너비만큼 늘리지 않는다. 목록과 너비가 같으면 목록에 묻혀, 더 볼 항목이 있다는 것을 알아채기 어렵다',
      ]}
    >
      <fff-grid columns="3">
        <fff-ui-placeholder></fff-ui-placeholder>
        <fff-ui-placeholder></fff-ui-placeholder>
        <fff-ui-placeholder></fff-ui-placeholder>
      </fff-grid>
      <div style="padding: 1.5rem 0 0">
        <fff-show-more-button></fff-show-more-button>
      </div>
    </fff-component-section>

    <fff-component-section
      category="semantic"
      .props=${addButtonProps}
      heading="AddButton"
      description="새 항목을 추가합니다."
    >
      <fff-add-button label="항목 추가"></fff-add-button>
    </fff-component-section>

    <fff-component-section
      category="semantic"
      .props=${socialAuthProps}
      heading="SocialAuthButton"
      description="외부 계정으로 로그인·가입을 시작합니다."
    >
      <fff-tab-list
        slot="tabs"
        value="default"
        variant="pill"
        .tabs=${[
          { value: 'default', label: 'Default' },
          { value: 'compact', label: 'Compact' },
        ]}
      ></fff-tab-list>
      <fff-tab-panel value="default">
        <fff-flex direction="column" gap="2">
          <fff-social-auth-button provider="facebook"></fff-social-auth-button>
          <fff-social-auth-button provider="google"></fff-social-auth-button>
          <fff-social-auth-button provider="apple"></fff-social-auth-button>
        </fff-flex>
      </fff-tab-panel>
      <fff-tab-panel value="compact">
        <fff-button-group>
          <fff-social-auth-button provider="facebook" compact></fff-social-auth-button>
          <fff-social-auth-button provider="google" compact></fff-social-auth-button>
          <fff-social-auth-button provider="apple" compact></fff-social-auth-button>
        </fff-button-group>
      </fff-tab-panel>
    </fff-component-section>

    <fff-table
      .rows=${chipNamingRows}
      style="margin-top: var(--space-section)"
      caption="Material 3, Material 2, Flutter의 Chip 명칭 비교"
      .columns=${[
        { label: 'Material 3' },
        { label: 'Material 2' },
        { label: 'Flutter' },
        { label: '정리' },
      ]}
    ></fff-table>
    <fff-component-related .items=${relatedComponents}></fff-component-related>
    <fff-component-references .items=${componentReferences}></fff-component-references>
    <fff-component-pager></fff-component-pager>
  </fff-main>
`

renderComponentPage(main)
