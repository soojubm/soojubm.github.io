import { html } from 'lit'

import type {
  ComponentFeatureItem,
  ComponentPropItemData,
  ComponentReferenceItemData,
  ComponentRelatedItemData,
} from '@/components/domains/component'

import { componentPropsOf, renderComponentPage } from '@/components/domains/component'

const relatedComponents: ComponentRelatedItemData[] = [
  { href: 'input.html', label: 'Input' },
  { href: 'button.html', label: 'Button' },
]

const componentReferences: ComponentReferenceItemData[] = [
  { href: 'https://fluxui.dev/components/composer', label: 'Flux UI - Composer' },
  {
    href: 'https://www.prompt-kit.com/docs/prompt-input',
    label: 'prompt-kit - Prompt Input',
  },
  {
    href: 'https://elements.ai-sdk.dev/components/prompt-input',
    label: 'AI Elements - Prompt Input',
  },
]

const componentProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-textarea'),
  { name: 'slot="leading"', type: '입력 영역 위쪽 액션', optional: true },
  { name: 'slot="trailing"', type: '입력 영역 아래쪽 액션', optional: true },
  { name: 'input', type: 'CustomEvent detail: value', kind: 'event' },
  { name: 'validation-change', type: 'CustomEvent detail: valid, validationText', kind: 'event' },
]

const componentFeatures: ComponentFeatureItem[] = [
  {
    heading: 'Interactive - input',
    description:
      '제한된 선택지가 아니라 자유 형식의 긴 텍스트를 받고, 규칙 검증과 오류 표시를 함께 제공합니다. 글자 수 제한 같은 규칙은 오류가 나기 전에 미리 알리고, 여러 줄 입력이 예상되는 맥락에만 사용합니다.',
  },
]

const commentInputProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-comment-input'),
  { name: 'submit', type: 'CustomEvent detail: value', kind: 'event' },
]

const promptInputProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-prompt-input'),
  { name: 'input', type: 'CustomEvent detail: value', kind: 'event' },
  { name: 'submit', type: 'CustomEvent detail: value, model', kind: 'event' },
  { name: 'stop', type: 'CustomEvent', kind: 'event' },
]

const main = html`
  <fff-main>
    <fff-page-header
      heading="Textarea"
      description="여러 줄의 긴 텍스트를 받는 입력 필드입니다. 기본 여러 줄 높이로 한 줄 입력과 구분되고 글자 수 같은 규칙을 미리 알려 주므로, 사용자는 긴 내용을 한눈에 보며 작성하고 제한을 넘기기 전에 조절할 수 있습니다."
    ></fff-page-header>

    <fff-flex direction="column" gap="4">
      <fff-tab-list
        value="default"
        variant="pill"
        .tabs=${[
          { value: 'default', label: 'Default' },
          { value: 'description', label: 'With Description' },
          { value: 'state', label: 'State' },
        ]}
      ></fff-tab-list>
      <fff-tab-panel value="default">
        <fff-component-example>
          <fff-textarea label="자기소개" placeholder="자유롭게 적어주세요"></fff-textarea>
        </fff-component-example>
      </fff-tab-panel>
      <fff-tab-panel value="description">
        <fff-component-example>
          <fff-flex direction="column" gap="6">
            <fff-textarea
              label="자기소개"
              description="200자 이내로 입력하세요."
              maxlength="200"
              placeholder="자유롭게 적어주세요"
            ></fff-textarea>
            <fff-textarea label="요청 사항" placeholder="직접 입력" optional></fff-textarea>
          </fff-flex>
        </fff-component-example>
      </fff-tab-panel>
      <fff-tab-panel value="state">
        <fff-component-example>
          <fff-flex direction="column" gap="3">
            <fff-textarea label="Placeholder" placeholder="자유롭게 적어주세요"></fff-textarea>
            <fff-textarea
              label="Disabled"
              placeholder="자유롭게 적어주세요"
              disabled
            ></fff-textarea>
            <fff-textarea label="Invalid" value="Invalid" aria-invalid="true"></fff-textarea>
          </fff-flex>
        </fff-component-example>
      </fff-tab-panel>
    </fff-flex>

    <fff-component-props
      .props=${componentProps}
      .tokenElements=${['fff-textarea']}
      .tokenStyles=${['inputBaseStyles']}
    ></fff-component-props>

    <fff-component-feature-list .features=${componentFeatures}></fff-component-feature-list>

    <fff-component-guide>
      <fff-content-section
        heading-level="3"
        heading="When to use"
        description="후기나 댓글처럼 여러 줄의 긴 글을 입력받을 때 사용합니다. 한 줄 값은 Input을 사용합니다."
      ></fff-content-section>

      <fff-content-section
        heading-level="3"
        heading="Behaviors"
        .texts=${[
          '입력한 줄 수에 맞춰 높이가 늘어난다.',
          '입력창을 벗어날 때 규칙을 검증한다. 오류가 표시된 뒤에는 입력할 때마다 다시 검증해, 고치는 즉시 오류가 사라진다.',
        ]}
      ></fff-content-section>

      <fff-content-section heading-level="3" heading="Screen reader">
        <fff-flex direction="column" gap="4">
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>label</fff-code-tag>
            <fff-paragraph>
              필드마다 입력 영역에 연결한다. 보조기술 사용자가 입력 영역에 들어갈 때 무엇을 적는
              곳인지 안다.
            </fff-paragraph>
          </fff-flex>
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>aria-describedby</fff-code-tag>
            <fff-paragraph>
              설명과 오류 메시지를 입력 영역에 연결한다. 입력 규칙과 오류 이유를 입력 영역에서 바로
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
      .props=${commentInputProps}
      heading="Comment Input"
      description="댓글 작성 입력 패턴"
    >
      <fff-comment-input
        placeholder="무슨 생각을 하고 계신가요?"
        submit-label="댓글 게시"
      ></fff-comment-input>
    </fff-component-section>

    <fff-component-section
      category="semantic"
      .props=${promptInputProps}
      heading="Prompt Input"
      description=""
    >
      <fff-prompt-input placeholder="Ask me anything..."></fff-prompt-input>
    </fff-component-section>
    <fff-component-related .items=${relatedComponents}></fff-component-related>
    <fff-component-references .items=${componentReferences}></fff-component-references>
    <fff-component-pager></fff-component-pager>
  </fff-main>
`

renderComponentPage(main)
