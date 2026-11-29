import { html } from 'lit'

import type {
  ComponentPropItemData,
  ComponentReferenceItemData,
  ComponentRelatedItemData,
} from '@/components/domains/component'
import type { MoreMenuAction } from '@/components/overlay/popover/semantics/more-menu'

import { componentPropsOf } from '@/components/domains/component'
import { renderPage } from '@/components/layouts/base-layouts'

const componentReferences: ComponentReferenceItemData[] = [
  {
    href: 'https://m3.material.io/components/app-bars/overview',
    label: 'Material Design 3 - App Bars',
  },
  {
    href: 'https://developer.apple.com/design/human-interface-guidelines/toolbars',
    label: 'Apple HIG - Toolbars',
  },
]

const relatedComponents: ComponentRelatedItemData[] = [
  { href: 'bottom-bar.html', label: 'Bottom Bar' },
  { href: 'sheet.html', label: 'Sheet' },
  { href: 'tab-list.html', label: 'Tab List' },
]

const componentProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-top-bar'),
  { name: "slot='action'", type: 'HTMLElement', optional: true },
  { name: 'nav-click', type: 'CustomEvent', kind: 'event' },
]

const moreMenuActions: MoreMenuAction[] = [
  { value: 'share', label: '공유', onClick: () => alert('clicked') },
  { value: 'edit', label: '프로필 수정', onClick: () => alert('clicked') },
  { value: 'block', label: '차단', destructive: true, onClick: () => alert('clicked') },
]

const exampleCode = `<fff-top-bar nav="close" heading="상세 정보"></fff-top-bar>
<fff-top-bar heading="컬렉션에 추가">
  <fff-button slot="action" variant="tertiary">완료</fff-button>
</fff-top-bar>
<fff-top-bar heading="수줍이님">
  <fff-button-group slot="action">
    <fff-button>저장</fff-button>
    <fff-more-menu .actions=\${moreMenuActions}></fff-more-menu>
  </fff-button-group>
</fff-top-bar>`

const main = html`
  <fff-main>
    <fff-page-header
      heading="Top Bar"
      description="화면 상단에 놓이는 제목과 내비게이션 영역입니다. 현재 화면의 제목과 함께 뒤로 가기·닫기, 주요 액션을 한 줄에 배치하므로, 사용자는 지금 어디에 있는지 확인하고 이전 단계로 돌아가거나 핵심 행동을 바로 실행할 수 있습니다."
    ></fff-page-header>

    <fff-component-example>
      <fff-top-bar nav="close" heading="상세 정보"></fff-top-bar>
      <fff-text>
        기존 흐름 위에 띄워 연 화면은 뒤로가기 대신 닫기 버튼으로 원래 흐름에 돌아갑니다.
      </fff-text>
      <fff-separator></fff-separator>
      <fff-top-bar heading="컬렉션에 추가">
        <fff-button slot="action" variant="tertiary">완료</fff-button>
      </fff-top-bar>
      <fff-text>화면의 작업을 마치는 액션 하나는 텍스트 버튼으로 오른쪽 끝에 둡니다.</fff-text>
      <fff-separator></fff-separator>
      <fff-top-bar heading="수줍이님">
        <fff-button-group slot="action">
          <fff-button>저장</fff-button>
          <fff-more-menu .actions=${moreMenuActions}></fff-more-menu>
        </fff-button-group>
      </fff-top-bar>
      <fff-text>
        액션이 여럿이면 주요 액션만 꺼내 두고 나머지는 더보기 메뉴로 모읍니다. md 화면에서도 꺼내
        두는 액션은 3개까지입니다.
      </fff-text>
    </fff-component-example>
    <fff-component-code .code=${exampleCode}></fff-component-code>

    <fff-component-props .props=${componentProps}></fff-component-props>

    <fff-component-tokens .elements=${['fff-top-bar']}></fff-component-tokens>

    <fff-component-guide>
      <fff-text-block
        level="3"
        heading="언제 사용하나요"
        description="사용자가 목록이나 이전 단계에서 한 화면 깊이 들어왔을 때 씁니다. 화면 위를 덮는 작업 공간에서는 Top Bar 대신 Sheet의 제목 줄을 씁니다."
      ></fff-text-block>
    </fff-component-guide>

    <fff-component-related .items=${relatedComponents}></fff-component-related>

    <fff-component-references .items=${componentReferences}></fff-component-references>

    <fff-component-pager></fff-component-pager>
  </fff-main>
`

renderPage(main)
