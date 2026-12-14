import { html } from 'lit'

import type { ComponentRelatedItemData, ComponentStateItem } from '@/components/domains/component'

import { componentPropsOf, renderComponentPage } from '@/components/domains/component'

const relatedComponents: ComponentRelatedItemData[] = [
  { href: 'result.html', label: 'Result' },
  { href: 'step.html', label: 'Step' },
]

const componentProps = componentPropsOf('fff-spinner')

const componentStates: ComponentStateItem[] = [
  {
    state: 'pending',
  },
]

const main = html`
  <fff-main>
    <fff-page-header
      heading="Loading"
      description="작업이 끝나기를 기다리는 동안 보여 주는 진행 표시입니다. 사용자에게 요청이 처리되고 있음을 알립니다."
    ></fff-page-header>

    <fff-component-example>
      <fff-flex gap="8" align-items="center">
        <fff-spinner></fff-spinner>
        <fff-spinner variant="section" label="불러오는 중"></fff-spinner>
      </fff-flex>
    </fff-component-example>

    <fff-component-props .props=${componentProps}></fff-component-props>

    <fff-component-feature-list .states=${componentStates}></fff-component-feature-list>

    <fff-component-guide>
      <fff-content-section
        heading-level="3"
        heading="When to use"
        description="작업이 끝나기를 기다리는 동안 요청이 처리되고 있음을 알릴 때 사용합니다."
      ></fff-content-section>

      <fff-content-section heading-level="3" heading="Screen reader">
        <fff-flex direction="column" gap="4">
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>role="status"</fff-code-tag>
            <fff-paragraph>
              불러오는 중임을 보조기술 사용자도 알아, 비어 있는 화면으로 오해하지 않는다.
            </fff-paragraph>
          </fff-flex>
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>label</fff-code-tag>
            <fff-paragraph>
              무엇을 기다리는지 이름으로 바꿔 쓴다. 눈에 보이는 라벨은 읽히지 않아 같은 말이 두 번
              읽히지 않는다.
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
