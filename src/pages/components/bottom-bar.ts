import { html } from 'lit'

import type {
  ComponentPropItemData,
  ComponentReferenceItemData,
  ComponentRelatedItemData,
} from '@/components/domains/component'
import type { BottomBarItem } from '@/components/layouts/bottom-bar'

import { componentPropsOf } from '@/components/domains/component'
import { renderPage } from '@/components/layouts/base-layouts'

const componentReferences: ComponentReferenceItemData[] = [
  {
    href: 'https://m3.material.io/components/navigation-bar/overview',
    label: 'Material Design 3 - Navigation Bar',
  },
  {
    href: 'https://developer.apple.com/design/human-interface-guidelines/tab-bars',
    label: 'Apple HIG - Tab Bars',
  },
]

const relatedComponents: ComponentRelatedItemData[] = [
  { href: 'top-bar.html', label: 'Top Bar' },
  { href: 'tab-list.html', label: 'Tab List' },
]

const componentProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-bottom-bar'),
  { name: 'change', type: 'CustomEvent detail: value (항목 index)', kind: 'event' },
]

const navItems: BottomBarItem[] = [
  { label: '홈', href: '#', icon: 'house', active: true },
  { label: '검색', href: '#', icon: 'loop' },
  { label: '설정', href: '#', icon: 'gear' },
]

const exampleCode = `<fff-bottom-bar .items=\${navItems}></fff-bottom-bar>`

const main = html`
  <fff-main>
    <fff-page-header
      heading="Bottom Bar"
      description="서비스의 최상위 목적지 사이를 오가는 내비게이션입니다. 정보 구조의 가장 위 단계를 맡아, 사용자는 지금 어느 영역에 있는지 알고 다른 영역으로 바로 옮겨 갈 수 있습니다."
    ></fff-page-header>

    <fff-component-example>
      <fff-bottom-bar .items=${navItems}></fff-bottom-bar>
    </fff-component-example>
    <fff-component-code .code=${exampleCode}></fff-component-code>

    <fff-component-props .props=${componentProps}></fff-component-props>

    <fff-component-tokens .elements=${['fff-bottom-bar']}></fff-component-tokens>

    <fff-component-guide>
      <fff-content-section heading-level="3" heading="아이폰 듀오 대응">
        <fff-component-notice heading="화면이 둘로 나뉘는 기기에서 Bottom Bar의 위치를 정한다">
          아이폰 듀오처럼 바깥 화면과 펼친 안쪽 화면을 오가는 기기에서 Bottom Bar를 어디에 둘지 아직
          정하지 않았습니다.
        </fff-component-notice>
      </fff-content-section>
    </fff-component-guide>

    <fff-component-related .items=${relatedComponents}></fff-component-related>

    <fff-component-references .items=${componentReferences}></fff-component-references>

    <fff-component-pager></fff-component-pager>
  </fff-main>
`

renderPage(main)
