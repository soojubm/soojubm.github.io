import { html } from 'lit'

import type {
  ComponentFeatureItem,
  ComponentStateItem,
  ComponentPropItemData,
  ComponentReferenceItemData,
  ComponentRelatedItemData,
} from '@/components/domains/component'

import { ICON_NAMES } from '@/components/common'
import { componentPropsOf, renderComponentPage } from '@/components/domains/component'

const relatedComponents: ComponentRelatedItemData[] = [
  { href: 'textarea.html', label: 'Textarea' },
  { href: 'select.html', label: 'Select' },
  { href: 'pattern.html?tab=search', label: 'Search' },
]

const componentReferences: ComponentReferenceItemData[] = [
  {
    href: 'https://support.google.com/accounts/answer/32040?visit_id=637702064644854938-965259796&p=pw_dont_reuse&hl=ko&rd=1',
    label: 'Google - Password Tips',
  },
]

const componentProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-textfield'),
  { name: 'input', type: 'CustomEvent detail: value', kind: 'event' },
  { name: 'validation-change', type: 'CustomEvent detail: valid, validationText', kind: 'event' },
]

const componentFeatures: ComponentFeatureItem[] = [
  {
    heading: 'Interactive - input',
    description:
      '제한된 선택지가 아니라 자유 형식 값을 받고, 규칙을 어긴 입력값에는 오류를 표시합니다. 오류 메시지는 해당 필드와 연결합니다. 불필요한 입력은 사용자 여정을 가로막으므로 모든 필드를 필수로 두고, 분명한 이점이 있을 때만 "선택 입력"을 표시한 선택 필드를 둡니다.',
  },
]

const datePickerSectionProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-date-picker'),
  { name: 'input', type: 'CustomEvent detail: value', kind: 'event' },
  { name: 'change', type: 'CustomEvent detail: value', kind: 'event' },
]

const validationTextProps = componentPropsOf('fff-textfield-validation')

const quantityFieldProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-quantity-field'),
  { name: 'input', type: 'CustomEvent detail: value', kind: 'event' },
  { name: 'change', type: 'CustomEvent detail: value', kind: 'event' },
]

const passwordFieldProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-passwordfield'),
  { name: 'input', type: 'CustomEvent detail: value', kind: 'event' },
  { name: 'validation-change', type: 'CustomEvent detail: valid, validationText', kind: 'event' },
]

const searchFieldProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-searchfield'),
  { name: 'input', type: 'CustomEvent detail: value', kind: 'event' },
]

const componentStates: ComponentStateItem[] = [
  {
    state: 'error',
  },
]

const main = html`
  <fff-main>
    <fff-page-header
      heading="Input"
      description="한 줄의 자유 형식 값을 받는 입력 필드입니다. 사용자는 무엇을 입력해야 하는지 알고, 잘못된 부분을 그 자리에서 고칠 수 있습니다."
    ></fff-page-header>

    <fff-component-aka .items=${['TextInput', 'Input']}></fff-component-aka>

    <fff-flex direction="column" gap="4">
      <fff-tab-list
        value="size"
        variant="pill"
        .tabs=${[
          { value: 'size', label: 'Size' },
          { value: 'label', label: 'With Label' },
          { value: 'icon', label: 'With Icon' },
          { value: 'state', label: 'State' },
        ]}
      ></fff-tab-list>
      <fff-tab-panel value="size">
        <fff-component-example>
          <fff-flex direction="column" gap="3">
            <fff-textfield placeholder="Default"></fff-textfield>
            <fff-textfield size="small" placeholder="Small"></fff-textfield>
          </fff-flex>
        </fff-component-example>
      </fff-tab-panel>
      <fff-tab-panel value="label">
        <fff-component-example>
          <fff-flex direction="column" gap="3">
            <fff-textfield label="이메일" placeholder="name@example.com"></fff-textfield>
            <fff-textfield
              label="이메일"
              description="가입 후에는 변경할 수 없어요."
              placeholder="name@example.com"
            ></fff-textfield>
            <fff-textfield label="배송 메시지" placeholder="직접 입력" optional></fff-textfield>
          </fff-flex>
        </fff-component-example>
      </fff-tab-panel>
      <fff-tab-panel value="icon">
        <fff-component-example>
          <fff-flex direction="column" gap="3">
            <fff-textfield placeholder="name@example.com">
              <fff-icon slot="leading" name=${ICON_NAMES.MAIL}></fff-icon>
            </fff-textfield>
            <fff-textfield type="date" placeholder="YYYY. MM. DD.">
              <fff-icon slot="trailing" name=${ICON_NAMES.DATE}></fff-icon>
            </fff-textfield>
          </fff-flex>
        </fff-component-example>
      </fff-tab-panel>
      <fff-tab-panel value="state">
        <fff-component-example>
          <fff-flex direction="column" gap="3">
            <fff-textfield placeholder="Placeholder"></fff-textfield>
            <fff-textfield placeholder="Disabled" disabled></fff-textfield>
            <fff-textfield
              value="Invalid"
              placeholder="Placeholder..."
              aria-invalid="true"
              validation-text="이미 등록된 이메일입니다."
            ></fff-textfield>
          </fff-flex>
        </fff-component-example>
      </fff-tab-panel>
    </fff-flex>

    <fff-component-props
      .props=${componentProps}
      .tokenElements=${['fff-textfield']}
      .tokenStyles=${['inputBaseStyles']}
    ></fff-component-props>

    <fff-component-feature-list
      .features=${componentFeatures}
      .states=${componentStates}
    ></fff-component-feature-list>

    <fff-component-guide>
      <fff-content-section
        heading-level="3"
        heading="When to use"
        description="한 줄의 자유 형식 값을 입력받을 때 사용합니다. 긴 글은 Textarea를, 정해진 선택지에서 고르는 값은 Select를 사용합니다."
      ></fff-content-section>

      <fff-content-section
        heading-level="3"
        heading="Behaviors"
        .texts=${[
          '입력창을 벗어날 때 규칙을 검증한다. 오류가 표시된 뒤에는 입력할 때마다 다시 검증해, 고치는 즉시 오류가 사라진다.',
        ]}
      ></fff-content-section>

      <fff-content-section heading-level="3" heading="Screen reader">
        <fff-flex direction="column" gap="4">
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>label</fff-code-tag>
            <fff-paragraph>
              필드마다 입력란에 연결한다. 보조기술 사용자가 입력란에 들어갈 때 무엇을 적는 곳인지
              안다.
            </fff-paragraph>
          </fff-flex>
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>aria-describedby</fff-code-tag>
            <fff-paragraph>
              설명과 오류 메시지를 입력란에 연결한다. 입력 규칙과 오류 이유를 입력란에서 바로
              듣는다.
            </fff-paragraph>
          </fff-flex>
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>aria-invalid</fff-code-tag>
            <fff-paragraph>
              규칙을 어긴 값을 오류로 알린다. 색을 구별하기 어려운 사용자도 오류 상태를 안다.
            </fff-paragraph>
          </fff-flex>
        </fff-flex>
      </fff-content-section>
    </fff-component-guide>

    <fff-component-section
      category="semantic"
      .props=${datePickerSectionProps}
      heading="DatePicker"
      description="날짜를 직접 입력하거나 달력에서 고릅니다. 요일이나 앞뒤 일정을 보며 정해야 하는 날짜에 사용하고, 생년월일처럼 이미 외우고 있는 날짜는 직접 입력받습니다."
    >
      <fff-date-picker name="date" label="날짜"></fff-date-picker>
    </fff-component-section>

    <fff-component-section
      category="semantic"
      .props=${validationTextProps}
      heading="Validation Text"
      description="입력을 돕는 설명과 오류의 이유를 입력 필드 아래에 전달합니다. 테두리 색만으로는 무엇을 고칠지 알 수 없으므로, 검증 텍스트는 스크린리더도 필드와 함께 읽습니다. 다른 시스템에서는 각각 helper text, error message(MUI는 error prop과 helperText)로 부릅니다."
    >
      <fff-flex direction="column" gap="6">
        <fff-textfield
          label="닉네임"
          required
          minlength="2"
          description="2자 이상 입력하세요."
        ></fff-textfield>
        <fff-textfield-validation>올바른 이메일 형식으로 입력하세요.</fff-textfield-validation>
      </fff-flex>
    </fff-component-section>

    <fff-component-section
      category="semantic"
      .props=${quantityFieldProps}
      .tokenStyles=${['inputBaseStyles']}
      heading="QuantityField"
      description="범위가 정해진 수량을 입력받습니다. 직접 입력하지 않고도 한 단계씩 값을 바꿀 수 있습니다."
    >
      <fff-flex direction="column" gap="3">
        <fff-quantity-field
          label="수량"
          name="quantity"
          value="2"
          min="1"
          max="20"
          step="1"
          description="1개 이상 20개 이하로 입력하세요."
        ></fff-quantity-field>

        <fff-quantity-field label="비활성" value="10" disabled></fff-quantity-field>
      </fff-flex>
    </fff-component-section>

    <fff-component-section
      category="semantic"
      .props=${passwordFieldProps}
      .tokenStyles=${['inputBaseStyles']}
      heading="PasswordField"
      description="비밀번호를 받는 입력 필드입니다."
      .checks=${[
        '비밀번호를 보여 주는 버튼은 확인 필드가 없는 폼에만 둔다. 확인 필드가 있으면 두 번 입력해 오입력을 걸러낼 수 있다',
      ]}
    >
      <fff-passwordfield
        label="비밀번호"
        placeholder="비밀번호를 입력하세요"
        description="8자 이상, 영문·숫자·특수문자를 포함하세요."
      ></fff-passwordfield>
    </fff-component-section>

    <fff-component-section
      category="semantic"
      .props=${searchFieldProps}
      .tokenStyles=${['inputBaseStyles']}
      heading="SearchField"
    >
      <fff-flex direction="column" gap="3">
        <fff-searchfield placeholder="궁금한 인물이나 이슈가 있나요?"></fff-searchfield>
        <fff-searchfield size="small" placeholder="작은 검색 필드"></fff-searchfield>
      </fff-flex>
    </fff-component-section>

    <fff-component-section heading="NewsletterField">
      <fff-form aria-label="뉴스레터 구독">
        <fff-textfield type="email" placeholder="Enter Your Email..">
          <fff-icon slot="leading" name="letter"></fff-icon>
          <fff-button slot="trailing" type="submit" variant="primary" size="medium">
            뉴스레터 구독
          </fff-button>
        </fff-textfield>
      </fff-form>
    </fff-component-section>
    <fff-component-related .items=${relatedComponents}></fff-component-related>
    <fff-component-references .items=${componentReferences}></fff-component-references>
    <fff-component-pager></fff-component-pager>
  </fff-main>
`

renderComponentPage(main)
