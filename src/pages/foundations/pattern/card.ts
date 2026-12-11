import '@/components/common'
import '@/components/common/avatar/domain/user-snippet'
import '@/components/domains/commerce/review-item'
import '@/components/domains/media-card'
import '@/components/domains/portfolio-item'
import '@/components/domains/post'
import '@/components/domains/pricing'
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
          <fff-post-item
            href="#"
            thumbnail="/src/images/work-studium.jpg"
            heading="작업 공간을 정리하는 방법"
            category="디자인"
            datetime="2026-10-18"
          ></fff-post-item>
          <fff-post-item
            href="#"
            thumbnail="/src/images/budha.png"
            heading="레터링을 시작하며"
            category="취미"
            datetime="2026-09-30"
          ></fff-post-item>
          <fff-post-item
            href="#"
            thumbnail="/src/images/work-famus.jpg"
            heading="작업물을 정리하며"
            category="디자인"
            datetime="2026-09-12"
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
          <fff-user-snippet name="김하늘" description="Frontend Developer"></fff-user-snippet>
          <fff-user-snippet name="Min Ji" description="Product Manager"></fff-user-snippet>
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
          <fff-feature
            centered
            icon=${ICON_NAMES.SPARKS}
            heading="맞춤 추천"
            description="저장한 항목과 닮은 콘텐츠를 이어 줍니다."
          ></fff-feature>
          <fff-feature
            centered
            icon=${ICON_NAMES.FAVORITE}
            heading="컬렉션"
            description="마음에 든 항목을 모아 두고 함께 관리합니다."
          ></fff-feature>
          <fff-feature
            centered
            icon=${ICON_NAMES.LIKE}
            heading="반응"
            description="좋아한 항목을 다시 찾아볼 수 있습니다."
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
          <fff-portfolio-item
            label="프리랜서"
            description="웹사이트·프로덕트 디자인 작업"
            src="/src/images/work-studium.jpg"
            .keywords=${['프리랜서', '워드프레스']}
          ></fff-portfolio-item>
          <fff-portfolio-item
            label="레터링"
            description="레터링 작업물"
            src="/src/images/budha.png"
            .keywords=${['취미생활', '레터링']}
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
          <fff-media-card
            year="2012"
            country="미국"
            heading="프로메테우스"
            subtitle="Prometheus"
            director="Ridley Scott"
          ></fff-media-card>
          <fff-media-card
            year="2000"
            country="홍콩"
            heading="화양연화"
            subtitle="In the Mood for Love"
            director="Wong Kar-wai"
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
          <fff-review-item
            rating="4"
            content="기대한 만큼 만족스러워요."
            author="김하늘"
            datetime="2026년 10월 3일"
          ></fff-review-item>
          <fff-review-item
            rating="3"
            content="색감이 화면과 조금 달랐어요."
            author="Min Ji"
            datetime="2026년 9월 21일"
          ></fff-review-item>
        </fff-grid>
      </fff-content-section>

      <fff-content-section heading-level="3" heading="Pricing">
        <fff-pricing-card-group>
          <fff-pricing-card
            plan="Free"
            description="가볍게 시작할 때"
            price="₩ 0"
            .features=${['컬렉션 3개', '기본 검색']}
          >
            <fff-button slot="action" variant="secondary" full-width>시작하기</fff-button>
          </fff-pricing-card>
          <fff-pricing-card
            plan="Pro"
            description="꾸준히 기록할 때"
            price="₩ 9,900"
            period="월"
            .features=${['컬렉션 무제한', '고급 검색']}
          >
            <fff-tag slot="badge">
              <span aria-hidden="true">🔥</span>
              추천
            </fff-tag>
            <fff-button slot="action" variant="primary" full-width>구독하기</fff-button>
          </fff-pricing-card>
          <fff-pricing-card
            plan="Team"
            description="함께 관리할 때"
            price="₩ 29,000"
            period="월"
            .features=${['멤버 초대', '권한 관리']}
          >
            <fff-button slot="action" variant="secondary" full-width>문의하기</fff-button>
          </fff-pricing-card>
        </fff-pricing-card-group>
      </fff-content-section>
    </fff-content-section-list>
  </fff-tab-panel>
`
