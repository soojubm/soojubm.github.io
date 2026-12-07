import { html } from 'lit'

import type {
  ComponentPropItemData,
  ComponentRelatedItemData,
} from '@/components/domains/component'

import { componentPropsOf } from '@/components/domains/component'
import { renderPage } from '@/components/layouts/base-layouts'

const relatedComponents: ComponentRelatedItemData[] = [
  { href: 'layout.html', label: 'Layout' },
  { href: 'content-section.html', label: 'Content Section' },
]

const flexProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-flex'),
  { name: 'slot: default', type: 'HTMLElement', optional: true },
]

const gridProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-grid'),
  { name: 'slot: default', type: 'HTMLElement', optional: true },
]

const main = html`
  <fff-main>
    <fff-page-header
      heading="Flex &amp; Grid"
      description="자식을 한 줄이나 격자로 배치하는 레이아웃 컴포넌트입니다. 방향·정렬·간격을 정해진 값에서 골라 배치하므로, 사용자는 어느 화면에서나 같은 간격으로 정돈된 구조를 읽습니다."
    ></fff-page-header>

    <fff-component-section heading="Flex" description="자식을 가로나 세로 한 줄로 배치합니다.">
      <fff-flex-preview></fff-flex-preview>
    </fff-component-section>
    <fff-component-props .props=${flexProps}></fff-component-props>

    <fff-component-section heading="Grid" description="반복되는 항목을 열 단위로 늘어놓습니다.">
      <fff-grid-preview></fff-grid-preview>
    </fff-component-section>
    <fff-component-props .props=${gridProps}></fff-component-props>

    <fff-component-related .items=${relatedComponents}></fff-component-related>

    <fff-component-pager></fff-component-pager>
  </fff-main>
`

renderPage(main)
