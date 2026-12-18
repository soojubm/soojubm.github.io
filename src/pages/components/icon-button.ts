import { html } from 'lit'

import type {
  ComponentFeatureItem,
  ComponentPropItemData,
  ComponentRelatedItemData,
} from '@/components/domains/component'

import { ICON_NAMES } from '@/components/common'
import { componentPropsOf, renderComponentPage } from '@/components/domains/component'

const relatedComponents: ComponentRelatedItemData[] = [
  { href: 'button.html', label: 'Button' },
  { href: 'toggle-button.html', label: 'Toggle Button' },
  { href: 'content.html?tab=iconography', label: 'Iconography' },
]

const componentProps = componentPropsOf('fff-icon-button')

const componentFeatures: ComponentFeatureItem[] = [
  {
    heading: 'Interactive - action',
    description:
      '누르면 바로 실행되는 보조 액션입니다. 좁은 공간에 반복되는 행동을 두고, 화면의 핵심 행동은 레이블이 보이는 버튼에 맡깁니다.',
  },
  {
    heading: 'Glanceable',
    description:
      '레이블 없이 아이콘 하나로 용도를 즉시 알아볼 수 있어야 하며, 용도는 툴팁으로도 보여 줍니다.',
  },
]

const hamburgerProps = componentPropsOf('fff-hamburger-button')

const moreProps = componentPropsOf('fff-more-button')

const prevNextProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-prev-button'),
  { name: 'prev', type: 'CustomEvent', kind: 'event' },
  { name: 'next', type: 'CustomEvent', kind: 'event' },
]

const closeProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-close-button'),
  { name: 'close', type: 'CustomEvent', kind: 'event' },
]

const dismissProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-dismiss-button'),
  { name: 'dismiss', type: 'CustomEvent', kind: 'event' },
]

const deleteProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-delete-button'),
  { name: 'delete', type: 'CustomEvent', kind: 'event' },
]

const copyProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-copy-button'),
  { name: 'copy', type: 'CustomEvent detail: value', kind: 'event' },
]

const clearProps = componentPropsOf('fff-clear-button')

const shareProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-share-button'),
  { name: 'share', type: 'CustomEvent', kind: 'event' },
]

const main = html`
  <fff-main>
    <fff-page-header
      heading="Icon Button"
      description="레이블 없이 메타포 아이콘 하나로 행동을 나타내는 간결한 버튼입니다. 좁은 공간에 반복되는 보조 액션을 두고 용도는 툴팁으로 알려 주므로, 사용자는 화면을 복잡하게 만들지 않고도 자주 쓰는 기능에 바로 닿을 수 있습니다."
    ></fff-page-header>

    <fff-flex direction="column" gap="4">
      <fff-tab-list
        value="variant"
        variant="pill"
        .tabs=${[
          { value: 'variant', label: 'Variant' },
          { value: 'size', label: 'Size' },
          { value: 'state', label: 'State' },
        ]}
      ></fff-tab-list>
      <fff-tab-panel value="variant">
        <fff-component-example>
          <fff-button-group>
            <fff-icon-button
              variant="primary"
              icon=${ICON_NAMES.FORWARD}
              aria-label="Primary"
              tooltip-placement="bottom"
            ></fff-icon-button>
            <fff-icon-button
              variant="secondary"
              icon=${ICON_NAMES.FORWARD}
              aria-label="Secondary"
              tooltip-placement="bottom"
            ></fff-icon-button>
            <fff-icon-button
              variant="tertiary"
              icon=${ICON_NAMES.FORWARD}
              aria-label="Tertiary"
              tooltip-placement="bottom"
            ></fff-icon-button>
            <fff-icon-button
              variant="elevated"
              icon=${ICON_NAMES.FORWARD}
              aria-label="Elevated"
              tooltip-placement="bottom"
            ></fff-icon-button>
            <fff-icon-button
              variant="primary"
              destructive
              icon=${ICON_NAMES.DELETE}
              aria-label="Destructive"
              tooltip-placement="bottom"
            ></fff-icon-button>
          </fff-button-group>
        </fff-component-example>
      </fff-tab-panel>
      <fff-tab-panel value="size">
        <fff-component-example>
          <fff-button-group>
            <fff-icon-button
              icon=${ICON_NAMES.CLOSE}
              size="medium"
              aria-label="medium"
            ></fff-icon-button>
            <fff-icon-button
              icon=${ICON_NAMES.CLOSE}
              size="small"
              aria-label="small"
            ></fff-icon-button>
          </fff-button-group>
        </fff-component-example>
      </fff-tab-panel>
      <fff-tab-panel value="state">
        <fff-component-example>
          <fff-button-group>
            <fff-icon-button
              variant="primary"
              icon=${ICON_NAMES.FORWARD}
              aria-label="다음"
              tooltip-placement="bottom"
              disabled
            ></fff-icon-button>
            <fff-icon-button
              icon=${ICON_NAMES.LIKE}
              aria-label="좋아요"
              tooltip-placement="bottom"
              disabled
            ></fff-icon-button>
            <fff-icon-button
              variant="elevated"
              icon=${ICON_NAMES.BACK}
              aria-label="이전"
              tooltip-placement="bottom"
              disabled
            ></fff-icon-button>
          </fff-button-group>
        </fff-component-example>
      </fff-tab-panel>
    </fff-flex>

    <fff-component-props
      .props=${componentProps}
      .tokenStyles=${['iconButtonBaseStyles']}
      .tokenElements=${['fff-icon-button']}
      .tokenStates=${['variant', 'size']}
    ></fff-component-props>

    <fff-component-feature-list .features=${componentFeatures}></fff-component-feature-list>

    <fff-component-guide>
      <fff-content-section
        heading-level="3"
        heading="When to use"
        description="좁은 공간에서 복사·삭제처럼 반복되는 보조 행동을 실행할 때 사용합니다. 화면의 핵심 행동은 레이블이 보이는 Button을 사용합니다."
      ></fff-content-section>

      <fff-content-section heading-level="3" heading="Screen reader">
        <fff-flex direction="column" gap="4">
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>aria-label</fff-code-tag>
            <fff-paragraph>
              텍스트가 없어 이 이름이 버튼의 이름이다. 이름이 없으면 보조기술 사용자는 무슨 버튼인지
              알 수 없다.
            </fff-paragraph>
          </fff-flex>
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>aria-pressed</fff-code-tag>
            <fff-paragraph>켜고 끄는 버튼이면 지금 켜져 있는지 알린다.</fff-paragraph>
          </fff-flex>
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>aria-expanded</fff-code-tag>
            <fff-paragraph>눌러 여는 패널이 있으면 지금 열려 있는지 알린다.</fff-paragraph>
          </fff-flex>
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>aria-current</fff-code-tag>
            <fff-paragraph>현재 위치를 가리키는 버튼이면 지금 있는 곳임을 알린다.</fff-paragraph>
          </fff-flex>
        </fff-flex>
      </fff-content-section>
    </fff-component-guide>

    <fff-component-section
      category="semantic"
      heading="HamburgerButton"
      .props=${hamburgerProps}
      .tokenStyles=${['iconButtonBaseStyles']}
      description="내비게이션 메뉴를 여닫습니다."
    >
      <fff-hamburger-button aria-controls="hamburger-menu-example"></fff-hamburger-button>
      <div id="hamburger-menu-example" hidden></div>
    </fff-component-section>

    <fff-component-section
      category="semantic"
      heading="MoreButton"
      .props=${moreProps}
      .tokenStyles=${['iconButtonBaseStyles']}
      description="추가 액션 메뉴를 엽니다."
    >
      <fff-more-button></fff-more-button>
    </fff-component-section>

    <fff-component-section
      category="semantic"
      heading="PrevButton, NextButton"
      .props=${prevNextProps}
      .tokenStyles=${['iconButtonBaseStyles']}
      description="이전·다음 항목으로 이동합니다."
    >
      <fff-button-group>
        <fff-prev-button></fff-prev-button>
        <fff-next-button></fff-next-button>
      </fff-button-group>
    </fff-component-section>

    <fff-component-section
      category="semantic"
      heading="Close Button"
      .props=${closeProps}
      .tokenStyles=${['iconButtonBaseStyles']}
      description="레이어를 닫습니다."
    >
      <fff-close-button></fff-close-button>
    </fff-component-section>

    <fff-component-section
      category="semantic"
      heading="Dismiss Button"
      .props=${dismissProps}
      .tokenStyles=${['iconButtonBaseStyles']}
      description="배너·알림·토스트를 화면에서 치웁니다. 콘텐츠 자체는 지우지 않습니다."
    >
      <fff-dismiss-button></fff-dismiss-button>
    </fff-component-section>

    <fff-component-section
      category="semantic"
      heading="Delete Button / Remove Button"
      .props=${deleteProps}
      .tokenStyles=${['iconButtonBaseStyles']}
      description="항목을 영구 삭제합니다. 다이얼로그로 확인하므로 버튼은 눈에 띄지 않게 둡니다."
    >
      <fff-delete-button tooltip-placement="bottom"></fff-delete-button>
    </fff-component-section>

    <fff-component-section
      category="semantic"
      heading="Copy Button"
      .props=${copyProps}
      .tokenStyles=${['iconButtonBaseStyles']}
      description="텍스트를 클립보드에 복사합니다. 복사되면 잠시 완료 상태로 바뀌어, 따로 알리지 않아도 복사됐음을 전합니다."
    >
      <fff-copy-button tooltip-placement="bottom" value="copied text"></fff-copy-button>
    </fff-component-section>

    <fff-component-section
      category="semantic"
      heading="Clear Button"
      .props=${clearProps}
      .tokenStyles=${['iconButtonBaseStyles']}
      description="검색 입력값을 지웁니다."
    >
      <fff-clear-button aria-label="입력 지우기"></fff-clear-button>
    </fff-component-section>
    <fff-component-section
      category="semantic"
      heading="ToTopButton"
      .tokenStyles=${['iconButtonBaseStyles']}
      description="페이지의 최상단으로 스크롤합니다."
    >
      <fff-to-top-button></fff-to-top-button>
    </fff-component-section>
    <fff-component-section
      category="semantic"
      heading="Share Button"
      .props=${shareProps}
      .tokenStyles=${['iconButtonBaseStyles']}
      description="콘텐츠를 공유합니다. 무엇을 어떻게 공유할지는 사용하는 쪽이 정합니다."
    >
      <fff-share-button tooltip-placement="bottom"></fff-share-button>
    </fff-component-section>
    <fff-component-related .items=${relatedComponents}></fff-component-related>
    <fff-component-pager></fff-component-pager>
  </fff-main>
`

renderComponentPage(main)
