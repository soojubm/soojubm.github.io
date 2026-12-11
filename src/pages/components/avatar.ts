import { html } from 'lit'

import type {
  ComponentPropItemData,
  ComponentRelatedItemData,
} from '@/components/domains/component'

import {
  AVATAR_SHAPES,
  AVATAR_SIZES,
  AVATAR_VARIANTS,
  ICON_NAMES,
  type AvatarItem,
  type StatusDotVariant,
} from '@/components/common'
import { componentPropsOf, renderComponentPage } from '@/components/domains/component'

const relatedComponents: ComponentRelatedItemData[] = [
  { href: 'list-item.html', label: 'List Item' },
  { href: 'image.html', label: 'Image' },
  { href: 'dot.html', label: 'Dot' },
]

const componentProps: ComponentPropItemData[] = [...componentPropsOf('fff-avatar')]

const groupAvatars: AvatarItem[] = [
  { name: '수줍이', src: '/src/images/soojubm.png' },
  { name: 'Min Ji' },
  { name: '김하늘' },
  {},
]

const avatarStatuses: StatusDotVariant[] = ['online', 'live', 'new', 'unread']

const userAvatarProps = componentPropsOf('fff-user-avatar')

const avatarGroupProps = componentPropsOf('fff-avatar-group')

const toOptions = (values: readonly string[]) => values.map(value => ({ value, label: value }))
const avatarTokenVariants = toOptions(AVATAR_VARIANTS)
const avatarTokenShapes = toOptions(AVATAR_SHAPES)
const avatarTokenSizes = toOptions(AVATAR_SIZES)

// select를 고르면 토큰 카드가 그 variant·size에서 먹는 값으로 바뀐다.
const syncAvatarTokens = () => {
  const variant = document.querySelector<HTMLElement & { value: string }>('#avatar-token-variant')
  const size = document.querySelector<HTMLElement & { value: string }>('#avatar-token-size')
  const shape = document.querySelector<HTMLElement & { value: string }>('#avatar-token-shape')
  const items = document.querySelectorAll<HTMLElement & { state: Record<string, string> }>(
    'fff-token-item[element="fff-avatar"]',
  )
  const update = () => {
    items.forEach(item => {
      item.state = {
        variant: variant?.value ?? '',
        size: size?.value ?? '',
        shape: shape?.value ?? '',
      }
    })
  }
  variant?.addEventListener('change', update)
  size?.addEventListener('change', update)
  shape?.addEventListener('change', update)
}

const main = html`
  <fff-main>
    <fff-page-header
      heading="Avatar"
      description="사용자나 회사 등 개체를 대표하는 시각 정보입니다. 정보 더미의 주체로서 인접한 정보 더미 중 최상위 위계를 갖습니다."
    ></fff-page-header>

    <fff-flex direction="column" gap="4">
      <fff-tab-list
        value="variant"
        variant="pill"
        .tabs=${[
          { value: 'variant', label: 'Variant' },
          { value: 'size', label: 'Size' },
          { value: 'shape', label: 'Shape' },
          { value: 'status', label: 'Status' },
          { value: 'fallback', label: 'Fallback' },
        ]}
      ></fff-tab-list>
      <fff-tab-panel value="variant">
        <fff-component-example>
          <fff-flex gap="2">
            ${AVATAR_VARIANTS.map(
              variant => html`
                <fff-avatar variant=${variant} size="40" icon=${ICON_NAMES.PROFILE}></fff-avatar>
              `,
            )}
          </fff-flex>
        </fff-component-example>
      </fff-tab-panel>
      <fff-tab-panel value="size">
        <fff-component-example>
          <fff-flex gap="2" align-items="flex-end">
            ${[...AVATAR_SIZES].map(
              size => html`
                <fff-avatar size=${size} shape="circle" src="/src/images/soojubm.png"></fff-avatar>
              `,
            )}
          </fff-flex>
        </fff-component-example>
      </fff-tab-panel>
      <fff-tab-panel value="shape">
        <fff-component-example>
          <fff-flex gap="2">
            <fff-avatar size="40" shape="circle" src="/src/images/soojubm.png"></fff-avatar>
            <fff-avatar size="40" icon=${ICON_NAMES.GITHUB}></fff-avatar>
          </fff-flex>
        </fff-component-example>
      </fff-tab-panel>
      <fff-tab-panel value="status">
        <fff-component-example>
          <fff-flex gap="2">
            ${avatarStatuses.map(
              status => html`
                <fff-avatar
                  size="40"
                  shape="circle"
                  status=${status}
                  src="/src/images/soojubm.png"
                ></fff-avatar>
              `,
            )}
            <fff-avatar size="40" status="online" icon=${ICON_NAMES.GITHUB}></fff-avatar>
          </fff-flex>
        </fff-component-example>
      </fff-tab-panel>
      <fff-tab-panel value="fallback">
        <fff-component-example>
          <fff-avatar size="40"></fff-avatar>
        </fff-component-example>
      </fff-tab-panel>
    </fff-flex>

    <fff-component-props .props=${componentProps}></fff-component-props>

    <fff-component-tokens>
      <fff-toolbar aria-label="토큰 상태">
        <fff-toggle-button-group
          id="avatar-token-variant"
          aria-label="variant"
          value="primary"
          .options=${avatarTokenVariants}
        ></fff-toggle-button-group>
        <fff-toggle-button-group
          id="avatar-token-size"
          aria-label="size"
          value="40"
          .options=${avatarTokenSizes}
        ></fff-toggle-button-group>
        <fff-toggle-button-group
          id="avatar-token-shape"
          aria-label="shape"
          value="square"
          .options=${avatarTokenShapes}
        ></fff-toggle-button-group>
      </fff-toolbar>

      <fff-token-group aria-label="avatar 토큰">
        <fff-token-item element="fff-avatar" key="avatar-width"></fff-token-item>
        <fff-token-item element="fff-avatar" key="avatar-height"></fff-token-item>
        <fff-token-item element="fff-avatar" key="avatar-background-color"></fff-token-item>
        <fff-token-item element="fff-avatar" key="avatar-icon-color"></fff-token-item>
        <fff-token-item element="fff-avatar" key="avatar-border"></fff-token-item>
        <fff-token-item element="fff-avatar" key="avatar-border-radius"></fff-token-item>
        <fff-token-item element="fff-avatar" key="avatar-font-size"></fff-token-item>
      </fff-token-group>
    </fff-component-tokens>

    <fff-grid columns="3" gap="8" style="margin-top: var(--space-section)">
      <fff-figure-card
        description="사용자·브랜드·객체를 시각적으로 대변합니다. 이미지를 불러오지 못해도 대체 표현으로 정체성을 유지합니다."
      >
        <fff-icon slot="figure" size="large" name=${ICON_NAMES.REPRESENTATIVE}></fff-icon>
        <fff-text slot="tags" size="14" style="font-family: var(--font-family-code)">
          Representative
        </fff-text>
      </fff-figure-card>

      <fff-figure-card
        description="접속 여부처럼 대상의 지금 상태를 함께 나타냅니다. 식별 정보에 상태 메타 데이터를 결합하면 하나의 독립된 정보 노출 단위로도 기능합니다."
      >
        <fff-icon slot="figure" size="large" name=${ICON_NAMES.STATEFUL}></fff-icon>
        <fff-text slot="tags" size="14" style="font-family: var(--font-family-code)">
          Stateful
        </fff-text>
      </fff-figure-card>

      <fff-figure-card description="하나의 대상에 여럿이 함께할 때 묶어 씁니다.">
        <fff-icon slot="figure" size="large" name=${ICON_NAMES.GROUPABLE}></fff-icon>
        <fff-text slot="tags" size="14" style="font-family: var(--font-family-code)">
          Groupable
        </fff-text>
      </fff-figure-card>
    </fff-grid>

    <fff-component-section
      heading="UserAvatar"
      description="사람을 대표하는 아바타입니다."
      .props=${userAvatarProps}
    >
      <fff-flex gap="2" align-items="flex-end">
        <fff-user-avatar
          size="80"
          name="수줍이"
          src="/src/images/soojubm.png"
          online
        ></fff-user-avatar>
        <fff-user-avatar
          size="48"
          name="수줍이"
          src="/src/images/soojubm.png"
          online
        ></fff-user-avatar>
        <fff-user-avatar size="40" name="수줍이" online></fff-user-avatar>
        <fff-user-avatar size="32" name="Min Ji"></fff-user-avatar>
      </fff-flex>
    </fff-component-section>

    <fff-component-section
      heading="AvatarGroup"
      description="여러 사람을 함께 보여 줄 때 씁니다."
      .props=${avatarGroupProps}
    >
      <fff-avatar-group .avatars=${groupAvatars} label="수줍이 외 3명"></fff-avatar-group>
    </fff-component-section>

    <fff-component-related .items=${relatedComponents}></fff-component-related>

    <fff-component-pager></fff-component-pager>
  </fff-main>
`

renderComponentPage(main, { initialize: syncAvatarTokens })
