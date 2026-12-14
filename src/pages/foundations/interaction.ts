import '@/components/common'
import { html } from 'lit'

import { ICON_NAMES } from '@/components/common'
import '@/components/layouts/app-sidebar/sidebar-page-link'
import { code } from '@/components/domains/component'
import {
  renderStateTokens,
  stateFamilyNames,
  type StateName,
} from '@/components/domains/component/state-card'
import { renderPage } from '@/components/layouts/base-layouts'
import './interaction.css'

const optionItemCode = `type OptionItem = {
  value: string // 옵션의 key로 사용한다
  label: string
  icon?: IconName
  disabled?: boolean
}

type FilterOption = OptionItem & {
  selectAll?: boolean
}`

type SelectionComponent = { name: string; options: 'options' | 'children' }

const singleSelectionComponents: SelectionComponent[] = [
  { name: 'fff-radio-group', options: 'options' },
  { name: 'fff-radio-card-group', options: 'children' },
  { name: 'fff-toggle-button-group', options: 'options' },
  { name: 'fff-select', options: 'options' },
  { name: 'fff-filter-button-group', options: 'options' },
  { name: 'fff-menu-item-radio-group', options: 'options' },
]

const multipleSelectionComponents: SelectionComponent[] = [
  { name: 'fff-filter-button-group', options: 'options' },
  { name: 'fff-checkbox-group', options: 'options' },
  { name: 'fff-menu-item-checkbox-group', options: 'options' },
]

/** 선택 컴포넌트 이름과 옵션 전달 방식을 색으로 구분된 코드 태그로 나열한다. */
const renderSelectionComponents = (components: SelectionComponent[]) => html`
  <fff-flex direction="column" gap="2">
    ${components.map(
      ({ name, options }) => html`
        <fff-tag-group>
          <fff-code-tag>${name}</fff-code-tag>
          <fff-code-tag tone=${options === 'children' ? 'pink' : 'purple'}>${options}</fff-code-tag>
        </fff-tag-group>
      `,
    )}
  </fff-flex>
`

const selectedKeys = [
  'interaction-selected-background-color',
  'interaction-selected-foreground-color',
  'interaction-selected-border-color',
]

const renderStateCard = (state: StateName) => html`
  <fff-state-card state=${state}></fff-state-card>
`

const main = html`
  <fff-main>
    <fff-page-header
      heading="Interaction"
      description="어떤 요소가 상호작용할 수 있는지, 상호작용할 때 어떻게 반응하는지, 선택 옵션을 어떻게 고르는지를 일관된 시각 언어로 정의합니다. 상태가 색상에만 기대지 않고 같은 방식으로 드러나므로, 사용자는 무엇을 누를 수 있고 지금 어떤 상태인지 바로 알아봅니다."
    ></fff-page-header>

    <fff-page-body>
      <fff-tab-list
        value="state"
        variant="text"
        search-param="tab"
        .tabs=${[
          { value: 'state', label: 'State' },
          { value: 'selection', label: 'Selection' },
        ]}
      ></fff-tab-list>

      <fff-tab-panel value="state">
        <fff-content-section-list>
          <fff-content-section
            heading-level="3"
            heading="상호작용 단서"
            description="클릭 가능성은 형태로 드러냅니다. 이 단서는 장식이나 일반 강조로 쓰지 않습니다."
          >
            <fff-grid columns="3" gap="6">
              <fff-figure-card
                description="떠 있는 표면은 그 자체가 클릭 대상이거나 안에 클릭할 요소를 넣습니다. 표면 자체가 대상이면 hover에서 한 단계 더 떠올라 이를 확인시킵니다."
              >
                <span class="cue-figure" slot="figure" data-cue="elevated"></span>
                <fff-code-tag slot="tags">elevated</fff-code-tag>
              </fff-figure-card>
              <fff-figure-card
                description="채워진 배경은 안에 실행 가능한 액션이 있음을 나타냅니다."
              >
                <span class="cue-figure" slot="figure" data-cue="filled">
                  <span class="cue-action"></span>
                </span>
                <fff-code-tag slot="tags">filled</fff-code-tag>
              </fff-figure-card>
              <fff-figure-card
                description="primary 색 텍스트는 이동하거나 실행하는 링크입니다. 다만 primary가 글자색(foreground)과 같은 값이라 색만으로는 일반 텍스트와 구분되지 않습니다."
              >
                <span class="cue-figure" slot="figure" data-cue="link">
                  <fff-code-tag class="cue-badge" size="small" tone="orange">
                    duplicated
                  </fff-code-tag>
                  <span class="cue-text">Text</span>
                </span>
                <fff-code-tag slot="tags">text</fff-code-tag>
                <fff-code-tag slot="tags">primary-colored</fff-code-tag>
              </fff-figure-card>
              <fff-figure-card description="브랜드 색 아이콘은 이동하거나 실행하는 링크입니다.">
                <span class="cue-figure" slot="figure" data-cue="link-icon">
                  <fff-icon name=${ICON_NAMES.EXTERNAL_LINK}></fff-icon>
                </span>
                <fff-code-tag slot="tags">icon</fff-code-tag>
                <fff-caption>
                  아이콘은 눌러서 실행할 수 있다는 힌트입니다. 장식이나 상태 표시에는 브랜드 색을
                  쓰지 않습니다.
                </fff-caption>
              </fff-figure-card>
              <fff-figure-card
                description="밑줄은 텍스트 링크(링크 스타일에 따라 마우스 오버 상태 또는 기본 상태)에만 사용되며 강조를 위한 수단으로 사용해서는 안 됩니다."
              >
                <span class="cue-figure" slot="figure" data-cue="underline">
                  <span class="cue-text">Link</span>
                </span>
                <fff-code-tag slot="tags">text</fff-code-tag>
                <fff-code-tag slot="tags">underlined</fff-code-tag>
              </fff-figure-card>
            </fff-grid>
          </fff-content-section>

          <fff-content-section
            heading-level="3"
            heading="조작 상태"
            description="UI 요소의 상호작용 상태입니다."
          >
            <fff-grid columns="4" gap="6">
              ${stateFamilyNames.operation.map(renderStateCard)}
            </fff-grid>
          </fff-content-section>

          <fff-content-section
            heading-level="3"
            heading="결과 상태 / 선택 상태"
            description="UI 요소의 상호작용 결과 상태입니다."
          >
            ${renderStateTokens('selected', selectedKeys)}
            <fff-grid columns="4" gap="6">${stateFamilyNames.result.map(renderStateCard)}</fff-grid>
          </fff-content-section>

          <fff-content-section
            heading-level="3"
            heading="의미 상태"
            description='사용자 행동으로 인한 오류와 시스템 오류를 구분합니다. 시스템 오류로 실패하면 단순히 "오류"라고 하지 않고 무엇이 잘못됐는지 설명해, 사용자가 다시 시도할 수 있게 안내합니다.'
          >
            <fff-grid columns="4" gap="6">
              ${stateFamilyNames.semantic.map(renderStateCard)}
            </fff-grid>
          </fff-content-section>

          <fff-content-section
            heading-level="3"
            heading="데이터 상태"
            description="데이터를 요청하고 결과를 받기까지 사용자에게 보이는 상태입니다."
          >
            <fff-grid columns="4" gap="6">${stateFamilyNames.data.map(renderStateCard)}</fff-grid>
          </fff-content-section>

          <fff-content-section
            heading-level="3"
            heading="개체 상태"
            description="사람이나 콘텐츠 같은 개체가 지금 어떤 상태에 있는지를 알립니다."
          >
            <fff-grid columns="4" gap="6">${stateFamilyNames.entity.map(renderStateCard)}</fff-grid>
          </fff-content-section>
        </fff-content-section-list>
      </fff-tab-panel>

      <fff-tab-panel value="selection">
        <fff-content-section-list>
          <fff-flex direction="column" gap="3">
            <fff-grid columns="2" gap="4">
              <fff-content-section
                heading-level="3"
                heading="단일 선택"
                description="선택 옵션 가운데 하나만 고르며, 다른 선택 옵션을 고르면 이전 선택이 해제됩니다."
              >
                <fff-code-tag tone="orange">value: string</fff-code-tag>
                ${renderSelectionComponents(singleSelectionComponents)}
              </fff-content-section>
              <fff-content-section
                heading-level="3"
                heading="다중 선택"
                description="선택 옵션마다 켜고 꺼서 원하는 만큼 고릅니다."
              >
                <fff-code-tag tone="orange">values: string[]</fff-code-tag>
                ${renderSelectionComponents(multipleSelectionComponents)}
              </fff-content-section>
            </fff-grid>
            <fff-notice>
              <fff-text size="14">
                ${code('fff-tab')}은 ${code('aria-selected')}를 쓰지만 값을 고르는 selection이
                아니라 보이는 콘텐츠를 바꾸는 content switching 맥락에 속합니다.
              </fff-text>
            </fff-notice>
          </fff-flex>

          <fff-text-block
            level="3"
            heading="기본값"
            description="선택되지 않은 상태로 제공합니다. 사용자가 의도하지 않은 선택값은 편향된 응답 결과를 가져오는 부작용이 있을 수 있습니다."
          ></fff-text-block>

          <fff-content-section
            heading-level="3"
            heading="상태 소유"
            description="선택 상태는 그룹 컴포넌트가 갖습니다. 단일 체크박스나 스위치, 설정 아이템처럼 켜고 끄는 맥락의 컴포넌트만 자기 상태를 갖습니다."
          ></fff-content-section>

          <fff-content-section heading-level="3" heading="옵션 타입">
            <fff-code-block language="typescript" .code=${optionItemCode}></fff-code-block>
          </fff-content-section>
        </fff-content-section-list>
      </fff-tab-panel>
    </fff-page-body>
  </fff-main>
`

renderPage(main)
