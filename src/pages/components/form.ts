import { html } from 'lit'

import type {
  ComponentFeatureItem,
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

const componentFeatures: ComponentFeatureItem[] = [
  {
    heading: 'Structural',
    description: '입력 필드를 주제별 그룹으로 나누고 제출 액션을 한 자리에 모읍니다.',
  },
]

const primaryAction: Pick<ActionConfig, 'label'> = {
  label: '저장',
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
      description="입력 필드를 한 폼으로 묶고 같은 주제의 필드끼리 그룹을 나누는 컴포넌트입니다. 사용자는 제출하기 전에 어떤 정보를 입력해야 하는지 한눈에 볼 수 있습니다."
    ></fff-page-header>

    <fff-flex direction="column" gap="4">
      <fff-tab-list
        value="default"
        variant="pill"
        .tabs=${[
          { value: 'default', label: 'Default' },
          { value: 'validation', label: 'Validation' },
        ]}
      ></fff-tab-list>
      <fff-tab-panel value="default">
        <fff-component-example>
          <fff-form aria-label="프로필" .primaryAction=${primaryAction}>
            <fff-menu-item-switch
              size="medium"
              icon=${ICON_NAMES.DATE}
              label="즉시 예약"
              value="instant"
              description="호스트 승인을 기다릴 필요 없이 예약할 수 있는 숙소"
            ></fff-menu-item-switch>
            <fff-form-fieldset aria-label="기본 정보" gap="6">
              <fff-form-field label="성별">
                <fff-gender-selector stretch></fff-gender-selector>
              </fff-form-field>
            </fff-form-fieldset>
            <fff-form-fieldset aria-label="선택 정보" gap="6">
              <fff-form-field
                label="관심 주제"
                optional
                description="여러 개를 선택할 수 있습니다."
              >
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
      </fff-tab-panel>
      <fff-tab-panel value="validation">
        <fff-component-example>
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
        </fff-component-example>
      </fff-tab-panel>
    </fff-flex>

    <fff-component-props .props=${formProps}></fff-component-props>

    <fff-component-feature-list .features=${componentFeatures}></fff-component-feature-list>

    <fff-component-guide>
      <fff-content-section
        heading-level="3"
        heading="When to use"
        description="여러 필드를 입력받아 한 번에 제출할 때 사용합니다."
      ></fff-content-section>

      <fff-content-section
        heading-level="3"
        heading="Behaviors"
        .texts=${['제출하면 모든 필드를 한꺼번에 검증하고, 모두 통과해야 입력값이 전달된다.']}
      ></fff-content-section>

      <fff-content-section heading-level="3" heading="Keyboard and screen reader">
        <fff-flex direction="column" gap="4">
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>aria-label</fff-code-tag>
            <fff-paragraph>
              이름을 주면 보조기술 사용자가 이 영역이 무엇을 입력하는 양식인지 안다. 주제별로 묶은
              필드도 이름을 주어 어느 주제의 입력인지 안다.
            </fff-paragraph>
          </fff-flex>
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>Enter Key</fff-code-tag>
            <fff-paragraph>
              입력란에서 누르면 제출한다. 한글을 조합하는 중에는 글자를 확정하는 키이므로 제출하지
              않는다.
            </fff-paragraph>
          </fff-flex>
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>Focus</fff-code-tag>
            <fff-paragraph>
              제출할 때 규칙을 어긴 필드가 있으면 첫 필드로 초점이 옮겨져, 키보드와 보조기술
              사용자가 오류 위치를 바로 안다.
            </fff-paragraph>
          </fff-flex>
        </fff-flex>
      </fff-content-section>
    </fff-component-guide>

    <fff-component-anatomy
      style="--component-anatomy-width: 100%"
      .parts=${[
        '필드 묶음 — 관련된 필드를 묶어 폼에 넣습니다.',
        '레이블 — 입력 항목의 이름입니다.',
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

    <fff-component-related .items=${relatedComponents}></fff-component-related>
    <fff-component-references .items=${componentReferences}></fff-component-references>
    <fff-component-pager></fff-component-pager>
  </fff-main>
`

renderComponentPage(main)
