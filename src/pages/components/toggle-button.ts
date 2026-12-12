import { html } from 'lit'

import type {
  ComponentFeatureItem,
  ComponentPropItemData,
  ComponentReferenceItemData,
  ComponentRelatedItemData,
} from '@/components/domains/component'
import type { OptionItem } from '@/types'

import { ICON_NAMES, type FilterOption } from '@/components/common'
import {
  componentPropsOf,
  subComponentPropsOf,
  renderComponentPage,
} from '@/components/domains/component'

const relatedComponents: ComponentRelatedItemData[] = [
  { href: 'button.html', label: 'Button' },
  { href: 'switch.html', label: 'Switch' },
]

const componentReferences: ComponentReferenceItemData[] = [
  {
    href: 'https://m3.material.io/components/button-groups/overview',
    label: 'Material Design 3 - Button Groups',
  },
  {
    href: 'https://polaris-react.shopify.com/components/lists/resource-list',
    label: 'Shopify Polaris - Resource List',
  },
]

const componentProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-toggle-button'),
  ...subComponentPropsOf('fff-toggle-button-group'),
  { name: 'change', type: 'CustomEvent detail: pressed', kind: 'event' },
  { name: 'fff-toggle-button-group change', type: 'CustomEvent detail: value', kind: 'event' },
]

const componentFeatures: ComponentFeatureItem[] = [
  {
    heading: 'Interactive - selection',
    description:
      '누를 때마다 눌림 여부가 바뀌어 선택 여부를 드러냅니다. 그룹에서는 하나만 선택됩니다.',
  },
  {
    heading: 'Stateful - selection',
    description:
      'pressed 상태로 눌려 켜져 있는지를 드러냅니다. 사용자는 이 옵션이 지금 적용 중인지 확인합니다.',
  },
]

const iconOnlyViewOptions: OptionItem[] = [
  { value: 'grid', icon: 'grid', label: 'Grid view' },
  { value: 'list', icon: 'list', label: 'List view' },
]

const labelOnlyViewOptions: OptionItem[] = [
  { label: 'Grid', value: 'grid' },
  { label: 'List', value: 'list' },
]

const labeledIconViewOptions: OptionItem[] = [
  { label: 'Grid', value: 'grid', icon: 'grid' },
  { label: 'List', value: 'list', icon: 'list' },
]

const densityOptions: OptionItem[] = [
  { label: 'Compact', value: 'compact', icon: 'minus' },
  { label: 'Default', value: 'default', icon: 'circle' },
  { label: 'Comfortable', value: 'comfortable', icon: 'plus', disabled: true },
]

const orderStatusValues = ['all']
const orderStatusOptions: FilterOption[] = [
  { value: 'all', label: '전체' },
  { value: 'deposit', label: '입금확인' },
  { value: 'paid', label: '결제완료' },
  { value: 'shipping', label: '배송중' },
]

const genreValues = ['novel', 'movie']
const genreOptions: FilterOption[] = [
  { value: 'novel', label: '소설' },
  { value: 'movie', label: '영화' },
  { value: 'typo', label: '타이포그래피' },
  { value: 'music', label: '음악' },
]

const colorChipOptions = [
  { value: 'black', label: '블랙', color: 'var(--gray800)' },
  { value: 'gray', label: '그레이', color: 'var(--gray400)' },
  { value: 'white', label: '화이트', color: 'var(--gray0)' },
  { value: 'green', label: '그린', color: 'var(--green800)' },
  { value: 'red', label: '레드', color: 'var(--red800)' },
  { value: 'yellow', label: '옐로', color: 'var(--yellow800)' },
]

const toggleGroupProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-toggle-button-group'),
  { name: 'change', type: 'CustomEvent detail: value', kind: 'event' },
]

const toolbarSectionProps = componentPropsOf('fff-toolbar')

const filterGroupProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-filter-button-group'),
  { name: 'change', type: 'CustomEvent detail: values', kind: 'event' },
]

const viewModeSwitcherProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-view-mode-switcher'),
  { name: 'change', type: 'CustomEvent detail: value', kind: 'event' },
]

const colorChipSectionProps = componentPropsOf('fff-color-chip')

const followButtonProps = componentPropsOf('fff-follow-button')

const bookmarkButtonProps = componentPropsOf('fff-bookmark-button')

const main = html`
  <fff-main>
    <fff-page-header
      heading="ToggleButton"
      description="누를 때마다 켜짐과 꺼짐이 바뀌는 버튼입니다. 눌린 상태가 버튼에 표시되고 여러 개를 묶으면 하나만 선택되므로, 사용자는 현재 적용된 설정을 한눈에 보고 한 번의 클릭으로 전환할 수 있습니다."
    ></fff-page-header>

    <fff-component-aka .items=${['Toggle', 'Switch button', 'Pressed button']}></fff-component-aka>

    <fff-component-example>
      <fff-button-group>
        <fff-toggle-button value="bookmark" icon=${ICON_NAMES.BOOKMARK} pressed>
          북마크
        </fff-toggle-button>
        <fff-toggle-button value="like" icon=${ICON_NAMES.LIKE}>좋아요</fff-toggle-button>
        <fff-toggle-button value="notification" icon=${ICON_NAMES.NOTIFICATION}>
          알림
        </fff-toggle-button>
        <fff-toggle-button value="disabled" disabled>비활성</fff-toggle-button>
      </fff-button-group>
    </fff-component-example>

    <fff-component-props
      .props=${componentProps}
      .tokenElements=${['fff-toggle-button']}
    ></fff-component-props>

    <fff-component-feature-list .features=${componentFeatures}></fff-component-feature-list>

    <fff-component-guide>
      <fff-text-list
        .texts=${[
          '맥락이 다른 액션을 묶어 제공할 때는 단일선택·다중선택·삭제·펼침메뉴 같은 성격을 기표로 충분히 드러낸다.',
        ]}
      ></fff-text-list>

      <fff-content-section
        heading-level="3"
        heading="접근성"
        .texts=${['아이콘만 보이는 항목도 보조기술에는 이름이 읽히도록 항목마다 레이블을 준다.']}
      >
        <fff-flex direction="column" gap="4">
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>Tab Key</fff-code-tag>
            <fff-paragraph>그룹에 한 번만 들어온다.</fff-paragraph>
          </fff-flex>
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>Arrow Keys</fff-code-tag>
            <fff-paragraph>항목 사이로 옮긴다.</fff-paragraph>
          </fff-flex>
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>Home·End Key</fff-code-tag>
            <fff-paragraph>첫 항목과 마지막 항목으로 바로 옮긴다.</fff-paragraph>
          </fff-flex>
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>Enter·Space Key</fff-code-tag>
            <fff-paragraph>
              눌러 고른다. 옮기기만 해서는 선택이 바뀌지 않아, 훑어보는 동안 적용된 값이 그대로
              남는다.
            </fff-paragraph>
          </fff-flex>
        </fff-flex>
      </fff-content-section>
    </fff-component-guide>

    <fff-component-section
      category="semantic"
      .props=${toggleGroupProps}
      heading="ToggleButtonGroup"
    >
      <fff-tab-list
        slot="tabs"
        value="label"
        variant="pill"
        .tabs=${[
          { value: 'label', label: 'Label' },
          { value: 'icon', label: 'Icon' },
          { value: 'icon-label', label: 'Icon + Label' },
          { value: 'disabled', label: 'Disabled' },
        ]}
      ></fff-tab-list>
      <fff-tab-panel value="label">
        <fff-toggle-button-group
          value="grid"
          .options=${labelOnlyViewOptions}
        ></fff-toggle-button-group>
      </fff-tab-panel>
      <fff-tab-panel value="icon">
        <fff-toggle-button-group
          hidden-label
          value="grid"
          .options=${iconOnlyViewOptions}
        ></fff-toggle-button-group>
      </fff-tab-panel>
      <fff-tab-panel value="icon-label">
        <fff-toggle-button-group
          value="grid"
          .options=${labeledIconViewOptions}
        ></fff-toggle-button-group>
      </fff-tab-panel>
      <fff-tab-panel value="disabled">
        <fff-toggle-button-group
          value="compact"
          .options=${densityOptions}
        ></fff-toggle-button-group>
      </fff-tab-panel>
    </fff-component-section>

    <fff-component-section
      category="semantic"
      .props=${toolbarSectionProps}
      heading="Toolbar"
      description="여러 ToggleButtonGroup을 하나의 도구 막대로 묶습니다. Tab 한 번으로 들어와 방향키로 그룹을 넘나들므로, 설정이 여러 개여도 키보드 사용자가 막대 전체를 한 번에 지나칠 수 있습니다. 보조기술에는 막대가 도구 막대(toolbar)로, 안의 묶음이 각자 이름을 가진 그룹(group)으로 전달되어 버튼이 어떤 설정에 속하는지 알 수 있습니다."
    >
      <fff-toolbar aria-label="보기 설정">
        <fff-toggle-button-group
          aria-label="보기"
          value="grid"
          .options=${labelOnlyViewOptions}
        ></fff-toggle-button-group>
        <fff-toggle-button-group
          aria-label="밀도"
          value="compact"
          .options=${densityOptions}
        ></fff-toggle-button-group>
      </fff-toolbar>
    </fff-component-section>

    <fff-component-section
      category="semantic"
      .props=${filterGroupProps}
      heading="FilterButtonGroup"
      description="콘텐츠 필터링을 위한 옵션 버튼입니다. 그룹으로 묶어 단일 선택 또는 다중 선택을 지원합니다."
    >
      <fff-tab-list
        slot="tabs"
        value="single"
        variant="pill"
        .tabs=${[
          { value: 'single', label: 'Single' },
          { value: 'multiple', label: 'Multiple' },
        ]}
      ></fff-tab-list>
      <fff-tab-panel value="single">
        <fff-filter-button-group
          mode="single"
          .values=${orderStatusValues}
          .options=${orderStatusOptions}
        ></fff-filter-button-group>
      </fff-tab-panel>
      <fff-tab-panel value="multiple">
        <fff-filter-button-group
          mode="multiple"
          .values=${genreValues}
          .options=${genreOptions}
        ></fff-filter-button-group>
      </fff-tab-panel>
    </fff-component-section>

    <fff-component-section
      category="semantic"
      .props=${viewModeSwitcherProps}
      heading="ViewModeSwitcher"
      description="그리드/목록 보기처럼 화면 표시 방식을 전환하는 아이콘 전용 세그먼트 컨트롤입니다."
    >
      <fff-view-mode-switcher></fff-view-mode-switcher>
    </fff-component-section>

    <fff-component-section
      category="semantic"
      .props=${colorChipSectionProps}
      heading="ColorChip"
      description="색 하나를 고르는 토글입니다. 이름을 화면에 함께 보여 주면 색을 구분하기 어려운 사용자도 이름으로 고를 수 있습니다. 이름을 보여 주지 않을 때는 보조기술 사용자를 위해 색 이름을 따로 전합니다."
    >
      <fff-tab-list
        slot="tabs"
        value="color"
        variant="pill"
        .tabs=${[
          { value: 'color', label: 'Color' },
          { value: 'label', label: 'Label' },
        ]}
      ></fff-tab-list>
      <fff-tab-panel value="color">
        <fff-button-group>
          <fff-color-chip
            value="black"
            color="var(--gray800)"
            aria-label="블랙"
            pressed
          ></fff-color-chip>
          <fff-color-chip value="green" color="var(--green800)" aria-label="그린"></fff-color-chip>
        </fff-button-group>
      </fff-tab-panel>
      <fff-tab-panel value="label">
        <fff-grid columns="2" gap="6">
          ${colorChipOptions.map(
            option => html`
              <fff-color-chip
                value=${option.value}
                color=${option.color}
                .pressed=${option.value === 'black'}
              >
                ${option.label}
              </fff-color-chip>
            `,
          )}
        </fff-grid>
      </fff-tab-panel>
    </fff-component-section>

    <fff-component-section category="semantic" .props=${followButtonProps} heading="FollowButton">
      <fff-follow-button></fff-follow-button>
    </fff-component-section>

    <fff-component-section
      category="semantic"
      .props=${bookmarkButtonProps}
      heading="BookmarkButton"
    >
      <fff-button-group>
        <fff-bookmark-button shape="star"></fff-bookmark-button>
        <fff-bookmark-button shape="star" pressed></fff-bookmark-button>
        <fff-bookmark-button shape="bookmark"></fff-bookmark-button>
        <fff-bookmark-button shape="bookmark" pressed></fff-bookmark-button>
        <fff-bookmark-button shape="heart"></fff-bookmark-button>
        <fff-bookmark-button shape="heart" pressed></fff-bookmark-button>
      </fff-button-group>
    </fff-component-section>
    <fff-component-related .items=${relatedComponents}></fff-component-related>
    <fff-component-references .items=${componentReferences}></fff-component-references>
    <fff-component-pager></fff-component-pager>
  </fff-main>
`

renderComponentPage(main)
