import { html } from 'lit'

import type {
  ComponentFeatureItem,
  ComponentStateItem,
  ComponentPropItemData,
  ComponentRelatedItemData,
} from '@/components/domains/component'
import type { ActionConfig } from '@/types'

import { componentPropsOf, renderComponentPage } from '@/components/domains/component'

const relatedComponents: ComponentRelatedItemData[] = [
  { href: 'dialog.html', label: 'Dialog' },
  { href: 'result.html', label: 'Result' },
]

const componentProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-notice'),
  { name: 'dismiss', type: 'CustomEvent', kind: 'event' },
]

const componentFeatures: ComponentFeatureItem[] = [
  {
    heading: 'Contextual',
    description: '알리려는 내용 바로 곁에 놓입니다.',
  },
]

const primaryAction: ActionConfig = { label: '갱신하기', onClick: () => {} }
const secondaryAction: ActionConfig = { label: '나중에', onClick: () => {} }

const componentStates: ComponentStateItem[] = [
  {
    state: 'warning',
  },
  {
    state: 'error',
  },
]

const main = html`
  <fff-main>
    <fff-page-header
      heading="Notice"
      description="콘텐츠 흐름 안에 자리 잡고 상태를 알리는 인라인 메시지입니다. 관련 내용 곁에 머무르며 성공·경고·오류 같은 의미를 색상·아이콘·문구로 함께 전달하므로, 사용자는 하던 일을 멈추지 않고 주의할 점을 확인한 뒤 작업을 이어갈 수 있습니다."
    ></fff-page-header>

    <fff-component-aka
      .items=${['Alert', 'Callout', 'Banner', 'Inline message', 'Feedback']}
    ></fff-component-aka>

    <fff-flex direction="column" gap="4">
      <fff-tab-list
        value="variant"
        variant="pill"
        .tabs=${[
          { value: 'variant', label: 'Variant' },
          { value: 'action', label: 'Action' },
        ]}
      ></fff-tab-list>
      <fff-tab-panel value="variant">
        <fff-component-example>
          <fff-flex direction="column" gap="2">
            <fff-notice variant="info" description="새 기능이 추가되었습니다."></fff-notice>
            <fff-notice
              variant="warning"
              description="바시니의 작품은 페라라 부르주아사회의 유대인 박해라는 깊은 상처에 기인한다는 점에서 정치적이다."
            ></fff-notice>
            <fff-notice variant="error" description="인터넷에 연결되어 있지 않습니다."></fff-notice>
          </fff-flex>
        </fff-component-example>
      </fff-tab-panel>
      <fff-tab-panel value="action">
        <fff-component-example>
          <fff-flex direction="column" gap="2">
            <fff-notice
              variant="warning"
              description="구독이 곧 만료됩니다. 결제 수단을 확인해 주세요."
              .primaryAction=${primaryAction}
              .secondaryAction=${secondaryAction}
              @dismiss=${() => {}}
            ></fff-notice>
            <fff-notice
              variant="info"
              description="새 기능이 추가되었습니다."
              @dismiss=${() => {}}
            ></fff-notice>
          </fff-flex>
        </fff-component-example>
      </fff-tab-panel>
    </fff-flex>

    <fff-component-props
      .props=${componentProps}
      .tokenElements=${['fff-notice']}
      .tokenStates=${['variant']}
    ></fff-component-props>

    <fff-component-feature-list
      .features=${componentFeatures}
      .states=${componentStates}
    ></fff-component-feature-list>

    <fff-component-guide>
      <fff-content-section
        heading-level="3"
        heading="When to use"
        description="하던 일 곁에서 상태나 주의할 점을 알릴 때 사용합니다. 사용자가 한 행동의 결과를 잠깐 알릴 때는 Toast를 사용합니다."
      ></fff-content-section>

      <fff-content-section heading-level="3" heading="Screen reader">
        <fff-flex direction="column" gap="4">
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>role="note"</fff-code-tag>
            <fff-paragraph>
              곁에 두는 보충 안내다. 읽는 흐름에 끼어들지 않고 그 자리에서 읽힌다.
            </fff-paragraph>
          </fff-flex>
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>role="status"</fff-code-tag>
            <fff-paragraph>
              사용자가 하던 일을 멈추지 않고, 읽던 문장이 끝나면 바뀐 내용을 알린다.
            </fff-paragraph>
          </fff-flex>
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>role="alert"</fff-code-tag>
            <fff-paragraph>
              지금 알아야 하는 오류와 경고를 바로 읽어, 놓치지 않게 한다.
            </fff-paragraph>
          </fff-flex>
        </fff-flex>
      </fff-content-section>
    </fff-component-guide>

    <fff-component-related .items=${relatedComponents}></fff-component-related>
    <fff-component-pager></fff-component-pager>
  </fff-main>
`

renderComponentPage(main)
