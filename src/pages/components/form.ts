import { html } from 'lit'

import type {
  ComponentPropItemData,
  ComponentReferenceItemData,
  ComponentRelatedItemData,
} from '@/components/domains/component'
import type { ActionConfig } from '@/types'

import '@/components/domains/component/component-notice'
import '@/components/domains/ui-placeholder'
import { ICON_NAMES } from '@/components/common'
import { componentPropsOf, renderComponentPage } from '@/components/domains/component'

const relatedComponents: ComponentRelatedItemData[] = [
  { href: 'input.html', label: 'Input' },
  { href: 'checkbox.html', label: 'Checkbox' },
  { href: 'select.html', label: 'Select' },
]

const componentReferences: ComponentReferenceItemData[] = [
  {
    href: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form',
    label: 'MDN - form',
  },
  {
    href: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/fieldset',
    label: 'MDN - fieldset',
  },
  {
    href: 'https://ui.shadcn.com/docs/components/aria/field',
    label: 'shadcn/ui - Field',
  },
]

const formProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-form'),
  {
    name: 'submit',
    type: 'CustomEvent<{ values: Record<string, string | string[] | boolean> }>',
    kind: 'event',
  },
  { name: 'slot: default', type: 'HTMLElement', optional: true },
]

const primaryAction: ActionConfig = {
  label: '저장',
  onClick: () => {},
}

const showResultsAction: ActionConfig = {
  label: '숙소 25개 표시',
  onClick: () => {},
}

const renderSlot = (label: string) => html`
  <fff-ui-placeholder variant="slot" style="--ui-placeholder-height: var(--size-32)">
    <fff-text size="12" weight="bold">${label}</fff-text>
  </fff-ui-placeholder>
`

const main = html`
  <fff-main>
    <fff-page-header
      heading="Form"
      description="입력 필드를 한 폼으로 묶고 관련된 필드끼리 그룹을 나누는 컴포넌트입니다. 사용자는 어떤 정보를 입력하고 제출하는지 개괄할 수 있습니다."
    ></fff-page-header>

    <fff-component-example>
      <fff-form aria-label="프로필" .primaryAction=${primaryAction}>
        <fff-form-fieldset aria-label="기본 정보" gap="6">
          <fff-textfield
            label="닉네임"
            description="서비스에서 다른 사용자에게 보이는 이름입니다."
            placeholder="수줍이"
          ></fff-textfield>
          <fff-form-field label="성별">
            <fff-gender-selector stretch></fff-gender-selector>
          </fff-form-field>
        </fff-form-fieldset>
        <fff-form-fieldset aria-label="선택 정보" gap="6">
          <fff-form-field label="관심 주제" optional description="여러 개를 선택할 수 있습니다.">
            <fff-checkbox-group
              name="topics"
              .options=${[
                { value: 'tech', label: '기술' },
                { value: 'design', label: '디자인' },
                { value: 'biz', label: '비즈니스' },
              ]}
            ></fff-checkbox-group>
          </fff-form-field>
          <fff-select
            label="국가"
            description="배송 가능한 국가만 표시됩니다."
            .options=${[
              { value: 'kr', label: '대한민국' },
              { value: 'jp', label: '일본' },
              { value: 'us', label: '미국' },
            ]}
          ></fff-select>
        </fff-form-fieldset>
      </fff-form>
    </fff-component-example>

    <fff-component-props .props=${formProps}></fff-component-props>

    <fff-component-anatomy
      style="--component-anatomy-width: 100%"
      .parts=${[
        '필드 묶음 — 관련된 필드를 묶어 폼에 넣습니다.',
        '레이블 — 입력 항목의 이름을 나타냅니다.',
        '컨트롤 — 레이블이 없는 컨트롤 하나를 필드에 넣습니다. Textfield 계열과 Select는 감싸지 않고 필드 묶음에 바로 넣습니다.',
        '설명 텍스트 — 입력을 돕는 정보를 안내합니다.',
        '검증 텍스트 — 오류나 검증 결과를 전달합니다.',
        '주요 액션 — 저장처럼 폼을 마치는 버튼입니다.',
      ]}
      .markers=${[
        { placement: 'inline-end', offset: '5rem' },
        { placement: 'inline-start', offset: '0.75rem' },
        { placement: 'inline-start', offset: '2.75rem' },
        { placement: 'inline-start', offset: '4.75rem' },
        { placement: 'inline-start', offset: '6.5rem' },
        { placement: 'inline-start', offset: '15.5rem' },
      ]}
    >
      <fff-form aria-label="배송 정보" .primaryAction=${primaryAction}>
        <fff-form-fieldset aria-label="배송지">
          <fff-form-field
            label="관심 주제"
            description="여러 개를 선택할 수 있습니다."
            validation-text="하나 이상 선택해 주세요."
          >
            ${renderSlot('slot: default — 컨트롤')}
          </fff-form-field>
          ${renderSlot('slot: default — 필드')}
        </fff-form-fieldset>
        ${renderSlot('slot: default — 필드 묶음')}
      </fff-form>
    </fff-component-anatomy>

    <fff-component-section heading="Filter">
      <fff-form aria-label="필터" .primaryAction=${showResultsAction}>
        <fff-form-fieldset aria-label="필터" gap="6">
          <fff-menu-item-switch
            size="medium"
            icon=${ICON_NAMES.DATE}
            label="즉시 예약"
            value="instant"
            description="호스트 승인을 기다릴 필요 없이 예약할 수 있는 숙소"
          ></fff-menu-item-switch>
          <fff-form-field label="예산">
            <fff-radio-group
              name="budget"
              .options=${[
                { value: '50000', label: '50,000원 미만' },
                { value: '100000', label: '100,000원 미만' },
                { value: '150000', label: '150,000원 미만' },
              ]}
            ></fff-radio-group>
          </fff-form-field>
          <fff-form-field label="평수">
            <fff-toggle-button-group
              .options=${[
                { value: '10', label: '10평 미만' },
                { value: '20', label: '20평' },
                { value: '30', label: '30평' },
              ]}
            ></fff-toggle-button-group>
          </fff-form-field>
          <fff-form-field
            label="접근성 편의"
            description="호스트가 제공하고 에어비앤비에서 검토한 정보입니다."
          >
            <fff-checkbox-group
              .options=${[
                { value: 'no-stairs', label: '게스트 출입구에 계단이나 문턱 없음' },
                { value: 'entrance-width', label: '너비 81cm 이상의 게스트 출입구' },
                { value: 'parking', label: '휠체어 접근 가능 주차 공간' },
              ]}
            ></fff-checkbox-group>
          </fff-form-field>
        </fff-form-fieldset>
      </fff-form>
    </fff-component-section>

    <fff-component-section
      heading="제출과 검증"
      description="저장 버튼을 누르거나 입력창에서 Enter를 누르면 모든 필드를 한꺼번에 검증합니다. 통과하지 못한 필드가 있으면 첫 번째 필드로 포커스가 이동하고, 모두 통과해야 입력값이 전달됩니다."
    >
      <fff-form aria-label="가입 정보" .primaryAction=${primaryAction}>
        <fff-textfield
          name="email"
          type="email"
          label="이메일"
          placeholder="soojubm@gmail.com"
          required
        ></fff-textfield>
        <fff-passwordfield
          name="password"
          label="비밀번호"
          minlength="8"
          required
        ></fff-passwordfield>
        <fff-select
          name="country"
          label="국가"
          .options=${[
            { value: 'kr', label: '대한민국' },
            { value: 'jp', label: '일본' },
          ]}
        ></fff-select>
        <fff-form-field label="요금제">
          <fff-radio-group
            name="plan"
            required
            .options=${[
              { value: 'basic', label: '베이직' },
              { value: 'premium', label: '프리미엄' },
            ]}
          ></fff-radio-group>
        </fff-form-field>
        <fff-form-field label="관심 주제">
          <fff-checkbox-group
            name="topics"
            required
            .options=${[
              { value: 'tech', label: '기술' },
              { value: 'design', label: '디자인' },
            ]}
          ></fff-checkbox-group>
        </fff-form-field>
        <fff-textarea name="bio" label="소개" minlength="10" required></fff-textarea>
        <fff-form-field>
          <fff-checkbox name="terms" required>이용약관에 동의합니다</fff-checkbox>
        </fff-form-field>
      </fff-form>
    </fff-component-section>
    <fff-component-related .items=${relatedComponents}></fff-component-related>
    <fff-component-references .items=${componentReferences}></fff-component-references>
    <fff-component-pager></fff-component-pager>
  </fff-main>
`

renderComponentPage(main)
