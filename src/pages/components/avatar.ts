import { html } from 'lit'

import type { ComponentFeatureItem, ComponentRelatedItemData } from '@/components/domains/component'

import {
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

const componentProps = componentPropsOf('fff-avatar')

const componentFeatures: ComponentFeatureItem[] = [
  {
    heading: 'Representative',
    description:
      '사용자·브랜드·객체를 시각적으로 대변합니다. 이미지를 불러오지 못해도 대체 표현으로 정체성을 유지합니다.',
  },
  {
    heading: 'Stateful - semantic',
    description:
      '접속 여부처럼 대상의 지금 상태를 함께 담은 아바타입니다. 사용자는 대상이 누구인지와 지금 어떤 상태인지를 한 자리에서 확인합니다.',
  },
  {
    heading: 'Groupable',
    description: '하나의 대상에 여럿이 함께할 때 묶어 씁니다.',
  },
]

const groupAvatars: AvatarItem[] = [
  { name: '수줍이', src: '/src/images/soojubm.png' },
  { name: 'Min Ji' },
  { name: '김하늘' },
  {},
]

const avatarStatuses: StatusDotVariant[] = ['online', 'live', 'new', 'unread']

const userAvatarProps = componentPropsOf('fff-user-avatar')

const avatarGroupProps = componentPropsOf('fff-avatar-group')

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

    <fff-component-props
      .props=${componentProps}
      .tokenElements=${['fff-avatar']}
      .tokenStates=${['variant', 'size', 'shape']}
    ></fff-component-props>

    <fff-component-feature-list .features=${componentFeatures}></fff-component-feature-list>

    <fff-component-section
      category="semantic"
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
      category="semantic"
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

renderComponentPage(main)
