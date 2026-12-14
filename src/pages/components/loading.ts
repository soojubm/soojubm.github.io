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

    <fff-component-feature-list
      component="fff-spinner"
      .states=${componentStates}
    ></fff-component-feature-list>

    <fff-component-related .items=${relatedComponents}></fff-component-related>
    <fff-component-pager></fff-component-pager>
  </fff-main>
`

renderComponentPage(main)
