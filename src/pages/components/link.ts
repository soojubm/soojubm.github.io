import { html } from 'lit'

import type { PagerLink } from '@/components/common/link/semantics/pager'
import type {
  ComponentFeatureItem,
  ComponentPropItemData,
  ComponentRelatedItemData,
} from '@/components/domains/component'

import { ICON_NAMES } from '@/components/common'
import { componentPropsOf, subComponentPropsOf } from '@/components/domains/component'
import { renderPage } from '@/components/layouts/base-layouts'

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

const pagerCode = `<fff-pager
  aria-label="문서 이동"
  .previous=\${previousLink}
  .next=\${nextLink}
></fff-pager>`

const linkPromptCode = `<fff-link-prompt icon="text-bubble" message="궁금증이 해결되지 않는다면?" link-label="지금 문의하기" href="#"></fff-link-prompt>`

const readMoreParagraphCode = `<fff-read-more-paragraph max-length="120" content="긴 문단의 전체 내용"></fff-read-more-paragraph>
<fff-keyword-tag-group .keywords=\${keywords}></fff-keyword-tag-group>`

const exampleCode = `<fff-link href="#" external>고래잡이</fff-link>`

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
    <fff-component-code .code=${exampleCode}></fff-component-code>

    <fff-component-props .props=${componentProps}></fff-component-props>

    <fff-component-tokens .elements=${['fff-link']}></fff-component-tokens>

    <fff-component-feature-list .features=${componentFeatures}></fff-component-feature-list>

    <fff-component-guide>
      <fff-text-list
        .texts=${['Link는 text button과 달리 항상 텍스트 단락 안에서 사용한다.']}
      ></fff-text-list>
    </fff-component-guide>

    <fff-component-section
      heading="Read More Paragraph"
      description="긴 문단의 앞부분만 보여 주고 원할 때 전체를 펼칩니다. 사용자는 앞부분을 보고 계속 읽을지 정할 수 있습니다."
      .code=${readMoreParagraphCode}
    >
      <fff-flex direction="column" gap="3">
        <fff-read-more-paragraph
          max-length="120"
          content="이런 생각을 한 건 다들 식탁에 앉은 후였고, 나는 재미있는 고래잡이 이야기를 들을 기대에 부풀었다. 그런데 이거 참 놀랍게도 거의 모두가 깊은 침묵에 잠겼다. 그것도 모자라 다들 난감해하는 눈치였다. 아니, 폭풍우가 몰아치는 가운데 엄청나게 큰 고래, 그것도 생전 처음 보는 고래를 수줍은 기색 없이 잡아 올리고 눈도 깜빡하지 않은 채 사투를 벌여서 죽이는 용맹한 바닷사람들이 직업도 똑같고 취향까지 비슷한 사람들이 모여 앉은 아침 식탁에서는 그린 산맥의 목장을 한 번도 떠나 본 적 없는 양 떼마냥 부끄러워하며 서로를 힐끔거릴 뿐이었다. 이 얼마나 희한한 광경인가! 숫기 없는 곰, 소심한 전사 같은 고래잡이들이라니!"
        ></fff-read-more-paragraph>
        <fff-keyword-tag-group
          .keywords=${['이것은헤시태그', '해시태그는클릭할수있다?', '해시태그를통한검색']}
        ></fff-keyword-tag-group>
      </fff-flex>
    </fff-component-section>

    <fff-component-section
      heading="Link Prompt"
      description="안내 문구와 링크를 한 묶음으로 두어 도움이나 다음 행동으로 이끕니다. 문구가 상황을 말하고 링크가 행동을 제안하므로, 사용자는 막혔을 때 어디로 가야 하는지 알 수 있습니다."
      .code=${linkPromptCode}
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
      heading="Pager"
      description="순서가 있는 콘텐츠에서 이전·다음 콘텐츠로 이어 가는 링크입니다. 목적지의 제목을 보여 주므로, 사용자는 어디로 가는지 알고 이동할 수 있습니다. 내비게이션 이름과 링크 문구는 콘텐츠에 맞게 사용하는 쪽이 정합니다."
      .code=${pagerCode}
    >
      <fff-pager aria-label="문서 이동" .previous=${previousLink} .next=${nextLink}></fff-pager>
    </fff-component-section>

    <fff-component-related .items=${relatedComponents}></fff-component-related>

    <fff-component-pager></fff-component-pager>
  </fff-main>
`

renderPage(main)
