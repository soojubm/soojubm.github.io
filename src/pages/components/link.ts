import { html } from 'lit'

import type { PagerLink } from '@/components/common/link/semantics/pager'
import type {
  ComponentFeatureItem,
  ComponentPropItemData,
  ComponentRelatedItemData,
} from '@/components/domains/component'

import { ICON_NAMES } from '@/components/common'
import {
  componentPropsOf,
  subComponentPropsOf,
  renderComponentPage,
} from '@/components/domains/component'

const relatedComponents: ComponentRelatedItemData[] = [
  { href: 'button.html', label: 'Button' },
  { href: 'breadcrumb.html', label: 'Breadcrumb' },
]

const componentProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-link'),
  ...subComponentPropsOf('fff-link-prompt'),
  ...subComponentPropsOf('fff-pager'),
]

const componentFeatures: ComponentFeatureItem[] = [
  {
    heading: 'Interactive - action',
    description: '누르면 다른 위치로 이동합니다. 상호작용 가능함은 일관된 기표로 드러냅니다.',
  },
]

const previousLink: PagerLink = {
  href: '#',
  heading: 'Breadcrumb',
  description: '이전 문서',
}
const nextLink: PagerLink = { href: '#', heading: 'Button', description: '다음 문서' }

const linkPromptSectionProps = componentPropsOf('fff-link-prompt')

const pagerSectionProps = componentPropsOf('fff-pager')

const main = html`
  <fff-main>
    <fff-page-header
      heading="Link"
      description="다른 페이지나 위치로 이동하는 내비게이션 요소입니다. 주소를 가진 이동이므로, 사용자는 어디로 가는지 예상하고 그 위치를 북마크하거나 공유할 수 있습니다."
    ></fff-page-header>

    <fff-component-aka .items=${['Anchor']}></fff-component-aka>

    <fff-component-example>
      <fff-link href="#" external="true">고래잡이</fff-link>
    </fff-component-example>

    <fff-component-props
      .props=${componentProps}
      .tokenElements=${['fff-link']}
    ></fff-component-props>

    <fff-component-guide>
      <fff-component-feature-list .features=${componentFeatures}></fff-component-feature-list>
      <fff-text-list
        .texts=${['Link는 text button과 달리 항상 텍스트 단락 안에서 사용한다.']}
      ></fff-text-list>
    </fff-component-guide>

    <fff-component-section
      category="semantic"
      .props=${linkPromptSectionProps}
      heading="Link Prompt"
      description="안내 문구와 링크를 한 묶음으로 두어 도움이나 다음 행동으로 이끕니다. 문구가 상황을 말하고 링크가 행동을 제안하므로, 사용자는 막혔을 때 어디로 가야 하는지 알 수 있습니다."
    >
      <fff-flex direction="column" gap="2">
        <fff-link-prompt
          icon=${ICON_NAMES.COMMENT}
          message="궁금증이 해결되지 않는다면?"
          link-label="지금 문의하기"
          href="#"
        ></fff-link-prompt>
        <fff-link-prompt
          icon=${ICON_NAMES.COMMENT}
          message="Something's not right?"
          link-label="Get in touch with us."
          href="#"
        ></fff-link-prompt>
      </fff-flex>
    </fff-component-section>

    <fff-component-section
      category="semantic"
      .props=${pagerSectionProps}
      heading="Pager"
      description="순서가 있는 콘텐츠에서 이전·다음 콘텐츠로 이어 가는 링크입니다. 목적지의 제목을 보여 주므로, 사용자는 어디로 가는지 알고 이동할 수 있습니다. 내비게이션 이름과 링크 문구는 콘텐츠에 맞게 사용하는 쪽이 정합니다."
    >
      <fff-pager aria-label="문서 이동" .previous=${previousLink} .next=${nextLink}></fff-pager>
    </fff-component-section>
    <fff-component-related .items=${relatedComponents}></fff-component-related>
    <fff-component-pager></fff-component-pager>
  </fff-main>
`

renderComponentPage(main)
