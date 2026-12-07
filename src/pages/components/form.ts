import { html } from 'lit'

import type {
  ComponentPropItemData,
  ComponentReferenceItemData,
  ComponentRelatedItemData,
} from '@/components/domains/component'

import '@/components/domains/component/component-notice'
import { componentPropsOf } from '@/components/domains/component'
import { renderPage } from '@/components/layouts/base-layouts'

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
]

const formProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-form'),
  { name: 'slot: default', type: 'HTMLElement', optional: true },
]

const fieldsetProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-form-fieldset'),
  { name: 'slot: default', type: 'HTMLElement', optional: true },
]

const formFieldProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-form-field'),
  { name: 'slot: default', type: 'HTMLElement', optional: true },
]

const formCode = `<fff-form aria-label="프로필">
  <fff-form-fieldset aria-label="기본 정보" gap="6">
    <fff-textfield label="닉네임" description="..." placeholder="수줍이"></fff-textfield>
    <fff-form-field label="성별">
      <fff-gender-selector stretch></fff-gender-selector>
    </fff-form-field>
  </fff-form-fieldset>
  <fff-form-fieldset aria-label="선택 정보">
    <fff-form-field label="관심 주제" optional description="...">
      <fff-checkbox-group name="topics" .options=\${topicOptions}></fff-checkbox-group>
    </fff-form-field>
  </fff-form-fieldset>
</fff-form>`

const formFieldCode = `<fff-form-field label="국가" description="..." validation-text="국가를 선택해 주세요.">
  <fff-select .options=\${countryOptions}></fff-select>
</fff-form-field>

<fff-textfield label="닉네임" description="..." placeholder="수줍이"></fff-textfield>`

const main = html`
  <fff-main>
    <fff-page-header
      heading="Form"
      description="입력 필드를 한 폼으로 묶고 관련된 필드끼리 그룹을 나누는 컴포넌트입니다. 필드마다 레이블·설명·검증 텍스트를 같은 자리에 붙이므로, 사용자는 무엇을 입력하는지와 어디가 잘못됐는지를 훑으며 작성을 마칠 수 있습니다."
    ></fff-page-header>

    <fff-component-example>
      <fff-form aria-label="프로필">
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
          <fff-form-field label="국가" description="배송 가능한 국가만 표시됩니다.">
            <fff-select
              .options=${[
                { value: 'kr', label: '대한민국' },
                { value: 'jp', label: '일본' },
                { value: 'us', label: '미국' },
              ]}
            ></fff-select>
          </fff-form-field>
        </fff-form-fieldset>
      </fff-form>
    </fff-component-example>
    <fff-component-code .code=${formCode}></fff-component-code>

    <fff-component-props .props=${formProps}></fff-component-props>

    <fff-component-section
      heading="Fieldset"
      description="관련된 필드를 하나의 그룹으로 묶고 그룹 이름을 보조기술에 전달합니다."
    >
      <fff-component-props .props=${fieldsetProps}></fff-component-props>
    </fff-component-section>

    <fff-component-section
      heading="Form Field"
      description="레이블이 없는 컨트롤에 레이블·설명·검증 텍스트를 붙입니다. 자체 레이블·설명·검증을 가진 Textfield 계열은 감싸지 않고 그대로 놓습니다."
      .code=${formFieldCode}
    >
      <fff-flex direction="column" gap="6">
        <fff-form-field
          label="국가"
          description="배송 가능한 국가만 표시됩니다."
          validation-text="국가를 선택해 주세요."
        >
          <fff-select
            .options=${[
              { value: 'kr', label: '대한민국' },
              { value: 'jp', label: '일본' },
              { value: 'us', label: '미국' },
            ]}
          ></fff-select>
        </fff-form-field>
        <fff-textfield
          label="닉네임"
          description="서비스에서 다른 사용자에게 보이는 이름입니다."
          placeholder="수줍이"
        ></fff-textfield>
      </fff-flex>
    </fff-component-section>
    <fff-component-props .props=${formFieldProps}></fff-component-props>

    <fff-component-section heading="제출과 검증">
      <fff-component-notice variant="todo" heading="제출 흐름과 필드 검증 연결을 만들지 않았다">
        지금의
        <fff-code>fff-form</fff-code>
        은 폼 영역의 의미와 간격만 맡습니다. 제출 시 필드 값을 모으고 검증 결과를 필드에 나눠 주는
        동작은 아직 정하지 않았습니다.
      </fff-component-notice>
    </fff-component-section>

    <fff-component-related .items=${relatedComponents}></fff-component-related>

    <fff-component-references .items=${componentReferences}></fff-component-references>

    <fff-component-pager></fff-component-pager>
  </fff-main>
`

renderPage(main)
