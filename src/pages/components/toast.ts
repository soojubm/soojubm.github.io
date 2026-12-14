import { html } from 'lit'

import type {
  ComponentPropItemData,
  ComponentRelatedItemData,
} from '@/components/domains/component'

import {
  componentPropsOf,
  openStateMethods,
  renderComponentPage,
} from '@/components/domains/component'

const relatedComponents: ComponentRelatedItemData[] = [
  { href: 'notice.html', label: 'Notice' },
  { href: 'dialog.html', label: 'Dialog' },
]

const componentProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-toast'),
  ...openStateMethods,
]

const main = html`
  <fff-main>
    <fff-page-header
      heading="Toast"
      description="사용자 행동의 결과를 짧게 알리는 일시적인 피드백입니다. 화면 가장자리에 잠시 나타났다가 자동으로 사라지므로, 사용자는 하던 일을 멈추거나 따로 닫지 않고도 작업이 반영되었음을 확인하고 흐름을 이어갈 수 있습니다."
    ></fff-page-header>

    <fff-component-aka .items=${['Snackbar']}></fff-component-aka>

    <fff-component-example>
      <fff-button aria-controls="toast-saved">토스트 띄우기</fff-button>
      <fff-toast id="toast-saved">저장되었습니다.</fff-toast>
    </fff-component-example>

    <fff-component-props
      .props=${componentProps}
      .tokenElements=${['fff-toast']}
    ></fff-component-props>

    <fff-component-guide>
      <fff-content-section
        heading-level="3"
        heading="When to use"
        description="복사·저장·삭제처럼 사용자가 한 행동의 결과를 짧게 알릴 때 사용합니다."
        .texts=${['놓쳐도 흐름에 지장이 없는 피드백이어야 한다']}
      ></fff-content-section>

      <fff-content-section
        heading-level="3"
        heading="Behaviors"
        .texts=${[
          '배경 상호작용을 막지 않고 잠깐 나타났다가 표시 시간이 지나면 자동으로 닫힌다.',
          '포인터나 포커스가 올라와 있는 동안은 표시 시간이 멈추고, 벗어나면 처음부터 다시 흐른다.',
          '열려 있을 때 다시 부르면 표시 시간이 처음부터 다시 흐른다.',
        ]}
      ></fff-content-section>

      <fff-content-section
        heading-level="3"
        heading="Screen reader"
        .texts=${[
          '화면 낭독기는 읽던 내용을 끊지 않고 마친 뒤에 알림을 읽어, 사용자는 하던 일을 멈추지 않고 결과를 듣는다.',
        ]}
      ></fff-content-section>
    </fff-component-guide>
    <fff-component-related .items=${relatedComponents}></fff-component-related>
    <fff-component-pager></fff-component-pager>
  </fff-main>
`

renderComponentPage(main)
