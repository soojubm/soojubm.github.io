import '@/components/common'
import '@/components/common/avatar/domain/user-snippet'
import '@/components/domains/commerce/review-item'
import '@/components/domains/component'
import '@/components/domains/media-card'
import '@/components/domains/portfolio-item'
import '@/components/domains/post'
import '@/components/domains/pricing'
import '@/components/domains/stream-card'
import { html } from 'lit'

import { ICON_NAMES } from '@/components/common'

export const cardPanel = html`
  <fff-tab-panel value="card">
    <fff-content-section-list>
      <fff-content-section heading-level="3" heading="Post">
        <fff-post-list>
          <fff-post-item
            href="#"
            thumbnail="/src/images/cake_gosum.jpg"
            heading="뉴닉이 풀어 쓴 경제상식사전"
            category="경제"
            datetime="2026-11-02"
          ></fff-post-item>
        </fff-post-list>
      </fff-content-section>

      <fff-content-section heading-level="3" heading="Profile">
        <fff-grid columns="3">
          <fff-user-snippet
            name="수줍이"
            description="UI Designer"
            .avatar=${{ src: '/src/images/soojubm.png' }}
            tag-label="접속 중"
          ></fff-user-snippet>
        </fff-grid>
      </fff-content-section>

      <fff-content-section heading-level="3" heading="Feature">
        <fff-feature-group columns="4">
          <fff-feature
            centered
            icon=${ICON_NAMES.FLOWER}
            heading="계절 큐레이션"
            description="지금 읽기 좋은 글을 골라 보여 줍니다."
          ></fff-feature>
        </fff-feature-group>
      </fff-content-section>

      <fff-content-section heading-level="3" heading="Portfolio">
        <fff-grid columns="3">
          <fff-portfolio-item
            label="뉴닉"
            description="프로덕트 디자인 및 프론트엔드 개발"
            src="/src/images/newneek/gosum-spinner.png"
            badge="최신"
            .keywords=${['디자인', '프론트엔드개발']}
          ></fff-portfolio-item>
        </fff-grid>
      </fff-content-section>

      <fff-content-section heading-level="3" heading="Media">
        <fff-grid columns="3">
          <fff-media-card
            year="1967"
            country="미국"
            heading="폭력 탈옥"
            subtitle="Cool Hand Luke"
            director="Stuart Rosenberg"
          ></fff-media-card>
        </fff-grid>
      </fff-content-section>

      <fff-content-section heading-level="3" heading="Review">
        <fff-grid columns="3">
          <fff-review-item
            rating="5"
            content="포장이 꼼꼼하고 배송도 빨랐어요."
            author="Beach House"
            datetime="2026년 11월 14일"
          ></fff-review-item>
        </fff-grid>
      </fff-content-section>

      <fff-content-section heading-level="3" heading="Stream">
        <fff-grid columns="3">
          <fff-stream-card
            thumbnail="/src/images/arko-main.jpg"
            channel="듀단."
            heading="메이플 쇼케이스 다시보기 ㄷㄷ"
            .avatar=${{ src: '/src/images/soojubm.png' }}
            .keywords=${['한국어', '메이플스토리', 'CC', '듀단']}
          ></fff-stream-card>
        </fff-grid>
      </fff-content-section>

      <fff-content-section heading-level="3" heading="아바타가 있는 카드">
        <fff-grid columns="3" gap="6">
          <fff-figure-card
            description="채널이나 작성자가 있는 콘텐츠에서 아바타로 누구의 콘텐츠인지 먼저 알립니다."
          >
            <fff-flex slot="figure" align-items="center" gap="3">
              <fff-user-avatar name="듀단" src="/src/images/soojubm.png"></fff-user-avatar>
              <fff-flex direction="column">
                <fff-text color="light">듀단.</fff-text>
                <fff-heading level="4">메이플 쇼케이스 다시보기</fff-heading>
              </fff-flex>
            </fff-flex>
            <fff-code-tag slot="tags" tone="blue">fff-user-avatar</fff-code-tag>
            <fff-code-tag slot="tags">fff-stream-card</fff-code-tag>
          </fff-figure-card>
        </fff-grid>
      </fff-content-section>

      <fff-content-section heading-level="3" heading="Pricing">
        <fff-grid columns="3">
          <fff-pricing-card
            plan="Pro"
            description="꾸준히 기록할 때"
            price="₩ 9,900"
            period="월"
            .features=${['컬렉션 무제한', '고급 검색']}
          >
            <fff-most-popular-tag slot="badge">추천</fff-most-popular-tag>
            <fff-button slot="action" variant="primary" full-width>구독하기</fff-button>
          </fff-pricing-card>
        </fff-grid>
      </fff-content-section>
    </fff-content-section-list>
  </fff-tab-panel>
`
