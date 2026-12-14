import { html } from 'lit'

import type {
  ComponentFeatureItem,
  ComponentStateItem,
  ComponentPropItemData,
  ComponentReferenceItemData,
  ComponentRelatedItemData,
} from '@/components/domains/component'
import type { MenuOptionItem } from '@/types'

import { ICON_NAMES } from '@/components/common'
import { sharedPropsOf, subComponentPropsOf } from '@/components/domains/component'
import { componentPropsOf, renderComponentPage } from '@/components/domains/component'

const relatedComponents: ComponentRelatedItemData[] = [
  { href: 'list-item.html', label: 'List Item' },
  { href: 'popover.html', label: 'Popover' },
]

const componentReferences: ComponentReferenceItemData[] = [
  {
    href: 'https://www.w3.org/WAI/ARIA/apg/patterns/menubar/',
    label: 'WAI-ARIA APG - Menubar Pattern',
  },
  {
    href: 'https://developer.apple.com/design/human-interface-guidelines/menus',
    label: 'Apple HIG - Menus',
  },
  {
    href: 'https://m3.material.io/components/menus/overview',
    label: 'Material Design 3 - Menus',
  },
  {
    href: 'https://seek-oss.github.io/braid-design-system/components/MenuItemCheckbox/',
    label: 'Braid Design System - MenuItemCheckbox',
  },
]

// 행 변형은 표시 prop을 함께 물려받으므로 공통 prop은 한 번만 적고, 변형마다 더하는 prop만 따로 적는다.
const menuItemTags = [
  'fff-menu-item-action',
  'fff-menu-item-link',
  'fff-menu-item-checkbox',
  'fff-menu-item-switch',
  'fff-menu-item-radio',
] as const
const sharedMenuItemProps = sharedPropsOf(...menuItemTags)

const componentProps: ComponentPropItemData[] = [
  ...sharedMenuItemProps,
  { name: "slot='trailing'", type: 'HTMLElement', optional: true },
  ...menuItemTags.flatMap(tag => subComponentPropsOf(tag, sharedMenuItemProps)),
  ...subComponentPropsOf('fff-menu-item-group'),
  ...subComponentPropsOf('fff-menu-item-radio-group'),
  ...subComponentPropsOf('fff-menu-item-checkbox-group'),
  { name: 'change', type: 'CustomEvent detail: checked', kind: 'event' },
  { name: 'toggle', type: 'CustomEvent detail: open', kind: 'event' },
]

const componentFeatures: ComponentFeatureItem[] = [
  {
    heading: 'Interactive - action',
    description:
      '명령을 실행하거나 다른 페이지로 이동합니다. 행 안의 버튼·스위치로 조작하는 행은 list-item을 씁니다.',
  },
  {
    heading: 'Interactive - selection',
    description: '옵션을 고르거나 켜고 끕니다.',
  },
]

const notificationOptions: MenuOptionItem[] = [
  { value: 'push', label: '푸시 알림', icon: ICON_NAMES.NOTIFICATION },
  { value: 'email', label: '이메일 알림', icon: ICON_NAMES.MAIL },
  { value: 'sms', label: '문자 알림', icon: ICON_NAMES.COMMENT },
]

const themeOptions: MenuOptionItem[] = [
  { value: 'light', label: '라이트 모드', icon: ICON_NAMES.LIGHT_MODE },
  { value: 'dark', label: '다크 모드', icon: ICON_NAMES.DARK_MODE },
  { value: 'system', label: '시스템 설정 동기화', icon: ICON_NAMES.SETTINGS },
]

const accessOptions: MenuOptionItem[] = [
  { value: 'public', label: '전체공개', description: '모든 사용자', icon: ICON_NAMES.GROUP },
  { value: 'friends', label: '친구만', description: '회원님의 친구', icon: ICON_NAMES.GROUP },
  {
    value: 'private',
    label: '나만 보기',
    description: '부끄러우니까 보지마요',
    icon: ICON_NAMES.LOCK,
  },
]

const menuItemGroupProps = componentPropsOf('fff-menu-item-group')

const moreItemsProps = componentPropsOf('fff-menu-item-action')

const menuCheckboxGroupProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-menu-item-checkbox-group'),
  { name: 'change', type: 'CustomEvent detail: values', kind: 'event' },
]

const menuRadioGroupProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-menu-item-radio-group'),
  { name: 'change', type: 'CustomEvent detail: value', kind: 'event' },
]

const menuSwitchProps = componentPropsOf('fff-menu-item-switch')

const menuLinkProps = componentPropsOf('fff-menu-item-link')

const componentStates: ComponentStateItem[] = [
  {
    state: 'checked',
    description: '고른 옵션이나 켜진 항목을 표현하는 맥락에서 갖습니다.',
  },
]

const main = html`
  <fff-main>
    <fff-page-header
      heading="MenuItem"
      description="메뉴 안에서 명령을 실행하거나 옵션을 선택하는 항목입니다. 사용자는 지금 할 수 있는 명령을 목록에서 비교하고 고를 수 있습니다."
    ></fff-page-header>

    <fff-flex direction="column" gap="4">
      <fff-tab-list
        value="size"
        variant="pill"
        .tabs=${[
          { value: 'size', label: 'Size' },
          { value: 'leading', label: 'Leading' },
          { value: 'destructive', label: 'Destructive' },
          { value: 'disabled', label: 'Disabled' },
        ]}
      ></fff-tab-list>
      <fff-tab-panel value="size">
        <fff-component-example>
          <fff-menu-item-group aria-label="크기 메뉴" size="large">
            <fff-menu-item-action icon=${ICON_NAMES.USER} label="Small"></fff-menu-item-action>
            <fff-menu-item-action
              size="medium"
              icon=${ICON_NAMES.GROUP}
              label="Frontend Group"
              description="프론트엔드 개발자 모임"
            ></fff-menu-item-action>
          </fff-menu-item-group>
        </fff-component-example>
      </fff-tab-panel>
      <fff-tab-panel value="leading">
        <fff-component-example>
          <fff-menu-item-group aria-label="리딩 메뉴">
            <fff-menu-item-action icon=${ICON_NAMES.USER} label="아이콘"></fff-menu-item-action>
            <fff-menu-item-action emoji="🦔" label="이모지"></fff-menu-item-action>
            <fff-menu-item-action label="리딩 없음"></fff-menu-item-action>
            <fff-menu-item-action
              .avatar=${{ src: '/src/images/soojubm.png', shape: 'circle' }}
              label="아바타"
            ></fff-menu-item-action>
          </fff-menu-item-group>
        </fff-component-example>
      </fff-tab-panel>
      <fff-tab-panel value="destructive">
        <fff-component-example>
          <fff-menu-item-action
            icon=${ICON_NAMES.DELETE}
            label="삭제"
            destructive
          ></fff-menu-item-action>
        </fff-component-example>
      </fff-tab-panel>
      <fff-tab-panel value="disabled">
        <fff-component-example>
          <fff-menu-item-group aria-label="비활성 메뉴">
            <fff-menu-item-action icon=${ICON_NAMES.USER} label="프로필"></fff-menu-item-action>
            <fff-menu-item-action
              icon=${ICON_NAMES.LOG_OUT}
              label="로그아웃"
              disabled
            ></fff-menu-item-action>
          </fff-menu-item-group>
        </fff-component-example>
      </fff-tab-panel>
    </fff-flex>

    <fff-component-props
      .props=${componentProps}
      .tokenElements=${['fff-menu-item-action']}
    ></fff-component-props>

    <fff-component-feature-list
      .features=${componentFeatures}
      .states=${componentStates}
    ></fff-component-feature-list>

    <fff-component-guide>
      <fff-content-section
        heading-level="3"
        heading="When to use"
        description="메뉴 안에서 지금 실행할 수 있는 명령이나 옵션을 보여 줄 때 사용합니다."
      ></fff-content-section>

      <fff-content-section heading-level="3" heading="Keyboard and screen reader">
        <fff-flex direction="column" gap="4">
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>Tab Key</fff-code-tag>
            <fff-paragraph>
              그룹에 한 번만 들어오고, 메뉴를 지나칠 때도 한 번에 건너뛴다.
            </fff-paragraph>
          </fff-flex>
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>Arrow Keys</fff-code-tag>
            <fff-paragraph>
              위아래로 항목을 옮긴다. 하나를 고르는 목록은 옮기는 즉시 선택된다.
            </fff-paragraph>
          </fff-flex>
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>Home·End Key</fff-code-tag>
            <fff-paragraph>첫 항목과 마지막 항목으로 바로 옮긴다.</fff-paragraph>
          </fff-flex>
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>Enter·Space Key</fff-code-tag>
            <fff-paragraph>
              명령을 실행한다. 방향키로 훑는 동안에는 아무것도 실행되지 않는다.
            </fff-paragraph>
          </fff-flex>
        </fff-flex>
      </fff-content-section>
    </fff-component-guide>

    <fff-component-section
      category="semantic"
      .props=${menuItemGroupProps}
      heading="MenuItemGroup"
      description="같은 주제의 명령을 제목 아래 한 묶음으로 모읍니다."
    >
      <fff-menu-item-group heading="공유">
        <fff-menu-item-action
          icon=${ICON_NAMES.EXTERNAL_LINK}
          label="링크 복사"
        ></fff-menu-item-action>
        <fff-menu-item-action
          icon=${ICON_NAMES.SHARE}
          label="다른 앱으로 공유"
        ></fff-menu-item-action>
      </fff-menu-item-group>
    </fff-component-section>

    <fff-component-section
      category="semantic"
      .props=${moreItemsProps}
      heading="More"
      description="자주 쓰는 명령만 먼저 보여 주고, 나머지는 더보기로 펼칩니다."
    >
      <fff-menu-item-group aria-label="더보기 메뉴">
        <fff-menu-item-action
          icon=${ICON_NAMES.EXTERNAL_LINK}
          label="링크 복사"
        ></fff-menu-item-action>
        <fff-menu-item-action icon=${ICON_NAMES.SHARE} label="공유"></fff-menu-item-action>
        <fff-menu-item-action icon=${ICON_NAMES.SHOW_MORE} label="더보기"></fff-menu-item-action>
      </fff-menu-item-group>
    </fff-component-section>

    <fff-component-section
      category="semantic"
      .props=${menuCheckboxGroupProps}
      heading="MenuItemCheckboxGroup"
    >
      <fff-menu-item-checkbox-group
        aria-label="알림 설정"
        .options=${notificationOptions}
        .values=${['push', 'email']}
      ></fff-menu-item-checkbox-group>
    </fff-component-section>

    <fff-component-section
      category="semantic"
      .props=${menuRadioGroupProps}
      heading="MenuItemRadioGroup"
    >
      <fff-menu-item-radio-group
        name="theme"
        value="dark"
        aria-label="테마 선택"
        .options=${themeOptions}
      ></fff-menu-item-radio-group>

      <fff-separator></fff-separator>

      <fff-menu-item-radio-group
        name="access"
        value="public"
        size="large"
        aria-label="공개 범위"
        .options=${accessOptions}
      ></fff-menu-item-radio-group>
    </fff-component-section>

    <fff-component-section
      category="semantic"
      .props=${menuSwitchProps}
      heading="MenuItemRadioSwitch"
    >
      <fff-menu-item-switch
        icon=${ICON_NAMES.WIFI}
        label="Wi-Fi"
        value="wifi"
      ></fff-menu-item-switch>
    </fff-component-section>

    <fff-component-section
      category="semantic"
      .props=${menuLinkProps}
      heading="MenuItemLink"
      description="메뉴에서 다른 페이지나 사이트로 이동하는 링크입니다."
    >
      <fff-menu-item-group size="large">
        <fff-menu-item-link
          size="medium"
          icon=${ICON_NAMES.BOOK}
          label="MDN Web Docs"
          href="https://developer.mozilla.org"
          description="외부 링크"
        ></fff-menu-item-link>
        <fff-menu-item-link
          size="medium"
          icon=${ICON_NAMES.GITHUB}
          label="GitHub"
          href="https://github.com"
          description="외부 링크"
        ></fff-menu-item-link>
      </fff-menu-item-group>
    </fff-component-section>
    <fff-component-related .items=${relatedComponents}></fff-component-related>
    <fff-component-references .items=${componentReferences}></fff-component-references>
    <fff-component-pager></fff-component-pager>
  </fff-main>
`

renderComponentPage(main)
