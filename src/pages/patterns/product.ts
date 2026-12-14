import { html, render } from 'lit'

import { ICON_NAMES } from '@/components/common'
import { renderPage } from '@/components/layouts/base-layouts'
import { MEDIA_QUERY } from '@/constants'

const sectionNavOptions = [
  { value: 'detail', label: '상세' },
  { value: 'review', label: '리뷰' },
  { value: 'info', label: '상품정보' },
]

type Review = {
  rating: number
  content: string
  author: string
  datetime: string
  timestamp: number
}

const reviewRatingOptions = [
  { value: 'all', label: '전체 별점' },
  ...[5, 4, 3, 2, 1].map(rating => ({ value: String(rating), label: `${rating}점` })),
]

const reviewSortOptions = [
  { value: 'latest', label: '최신순' },
  { value: 'rating-high', label: '별점 높은순' },
  { value: 'rating-low', label: '별점 낮은순' },
]

const reviews: Review[] = [
  {
    rating: 5,
    content:
      'I have 2 kids so sleep is hard to come by, these have helped me to wake up feeling more refreshed and ready to start the day',
    author: 'Fleet Foxes',
    datetime: '2020년 12월 1일',
    timestamp: Date.parse('2020-12-01'),
  },
  {
    rating: 5,
    content: '포장이 꼼꼼하고 배송도 빨랐어요. 앨범 커버 색이 화면에서 본 그대로입니다.',
    author: 'Beach House',
    datetime: '2021년 2월 14일',
    timestamp: Date.parse('2021-02-14'),
  },
  {
    rating: 4,
    content: '핏은 마음에 드는데 소매가 생각보다 짧아요. 한 치수 크게 살 걸 그랬습니다.',
    author: 'Mitski',
    datetime: '2021년 3월 3일',
    timestamp: Date.parse('2021-03-03'),
  },
  {
    rating: 5,
    content: '오래 기다렸던 굿즈라 더 반갑네요. 선물용으로 한 장 더 샀습니다.',
    author: 'Cigarettes After Sex',
    datetime: '2021년 5월 20일',
    timestamp: Date.parse('2021-05-20'),
  },
  {
    rating: 3,
    content: '기대했던 것보다는 평범했어요. 가격을 생각하면 아쉽습니다.',
    author: 'Slowdive',
    datetime: '2021년 7월 8일',
    timestamp: Date.parse('2021-07-08'),
  },
  {
    rating: 2,
    content: '프린트 가장자리에 잉크가 번져서 왔어요. 교환 문의를 남겼습니다.',
    author: 'Wilco',
    datetime: '2021년 9월 30일',
    timestamp: Date.parse('2021-09-30'),
  },
]

// 요약과 평점 분포는 아래 목록과 같은 데이터에서 계산한다.
const reviewCount = reviews.length
const averageRating =
  Math.round((reviews.reduce((sum, review) => sum + review.rating, 0) / reviewCount) * 10) / 10
const ratingShares = [5, 4, 3, 2, 1].map(rating => {
  const share = Math.round(
    (reviews.filter(review => review.rating === rating).length / reviewCount) * 100,
  )

  return { label: `${rating}점`, share, value: `${share}%` }
})

const sizeOptions = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL']

const colorOptions = [
  { value: 'black', label: '블랙', color: 'var(--gray800)' },
  { value: 'gray', label: '그레이', color: 'var(--gray400)' },
  { value: 'white', label: '화이트', color: 'var(--gray0)' },
  { value: 'green', label: '그린', color: 'var(--green800)' },
  { value: 'red', label: '레드', color: 'var(--red800)' },
  { value: 'yellow', label: '옐로', color: 'var(--yellow800)' },
  { value: 'orange', label: '오렌지', color: 'var(--orange800)' },
]

const getColorLabel = (value: string) => {
  return colorOptions.find(option => option.value === value)?.label ?? value
}

// 본문에서 고른 옵션. 필드 라벨과 장바구니 상품 설명이 같은 값을 보인다.
const selectedOptions = { size: 'M', color: 'black' }

const formatSelectedOptions = () => {
  return `${selectedOptions.size} · ${getColorLabel(selectedOptions.color)}`
}

const productName = 'センチメンタル通り 티셔츠'
const productImageSrc = '/src/images/AlbumArt_{B5020207-474E-4720-B8A7-C6073790C400}_Large.jpg'

const unitPrice = 16000
const shippingFee = 4000
const freeShippingThreshold = 70000

const formatPrice = (amount: number) => `₩ ${amount.toLocaleString('ko-KR')}`

function getShippingFee(subtotal: number) {
  if (subtotal >= freeShippingThreshold) return 0
  return shippingFee
}

function formatShippingFee(fee: number) {
  if (fee === 0) return '무료'
  return formatPrice(fee)
}

function getCartPrices(quantity: number) {
  const subtotal = quantity * unitPrice
  const shipping = getShippingFee(subtotal)

  return {
    subtotal: formatPrice(subtotal),
    shipping: formatShippingFee(shipping),
    total: formatPrice(subtotal + shipping),
  }
}

const initialCartPrices = getCartPrices(1)

const productInfoItems = [
  { label: '제품명', value: productName },
  { label: '소재', value: '면 100%' },
  { label: '색상', value: colorOptions.map(option => option.label).join(', ') },
  { label: '치수', value: `${sizeOptions[0]}–${sizeOptions[sizeOptions.length - 1]}` },
  { label: '세탁방법', value: '뒤집어서 찬물 세탁, 건조기 사용 금지' },
  { label: '제조연월', value: '2024. 11.' },
  { label: '제조국', value: '대한민국' },
  { label: '문의전화', value: '02-000-2000' },
]

type PolicyGroup = {
  heading: string
  description?: string
  items?: { heading: string; description: string }[]
}

const shippingPolicies: PolicyGroup[] = [
  {
    heading: '배송 기간',
    items: [
      {
        heading: '일반 상품',
        description:
          '결제 완료일로부터 1~5일 정도 걸립니다. 평일 오전 10시 이전 주문은 당일 발송하며, 재고 상황에 따라 발송이 늦어지거나 주문이 취소될 수 있습니다.',
      },
      {
        heading: '가구',
        description:
          '제작이 필요한 상품은 기본 3주 이상 걸리고, 상품에 따라 더 길어질 수 있습니다. 자세한 일정은 주문 후 담당자가 전화로 안내해 드립니다.',
      },
    ],
  },
  {
    heading: '배송 방법과 배송비',
    description:
      '택배, 화물, 직접 배송으로 보내며 모든 상품은 결제·입금 확인 후 출고됩니다. 일반 상품의 기본 배송비는 4,000원이고 7만 원 이상 구매하면 무료로 보내 드립니다(우체국택배). 부피가 크거나 파손 우려가 있는 상품, 도서·산간 등 일부 지역은 배송비가 추가될 수 있습니다.',
  },
]

const refundPolicies: PolicyGroup[] = [
  {
    heading: '신청 방법과 배송비',
    items: [
      {
        heading: '회원 구매',
        description:
          '주문 페이지에서 교환·환불을 신청하면 택배 수거를 도와드립니다. 상품이 도착해 상태 확인을 마치면 교환·환불이 진행됩니다.',
      },
      {
        heading: '비회원 구매',
        description:
          '반품 가능 기간 안에 1:1 문의나 온라인 고객센터로 반품 사유와 함께 성함, 연락처, 주문번호, 상품명을 남겨 주세요. 무통장 입금으로 결제했다면 환불 계좌도 함께 남겨 주세요.',
      },
      {
        heading: '반송 택배',
        description:
          '지정 택배사인 로젠택배로 상품과 택, 박스 등 받으신 구성품을 그대로 보내 주세요.',
      },
      {
        heading: '반품 배송비',
        description:
          '단순 변심은 고객 부담으로 환불 금액에서 차감하며, 최종 구매 금액에 따라 달라질 수 있습니다. 제작 과정에서 생긴 불량으로 판단되면 판매자가 부담합니다.',
      },
    ],
  },
  {
    heading: '주의사항',
    description:
      '1:1 문의나 온라인 고객센터(전화·이메일)에서 안내를 받은 뒤 로젠택배로 반품해 주세요. 다른 택배사로 보내다 분실·훼손되면 교환·환불할 수 없습니다.',
    items: [
      {
        heading: '일반 상품',
        description:
          '개봉했거나 포장·택을 제거해 상품 가치가 떨어지면 교환·환불할 수 없습니다. 유리·도자기처럼 깨지기 쉬운 상품을 받으신 것만큼 포장하지 않아 배송 중 파손되면 환불되지 않을 수 있습니다.',
      },
      {
        heading: '가구',
        description: '모든 가구는 주문 제작이 필요한 수입 상품이라 교환·취소·환불할 수 없습니다.',
      },
      {
        heading: '가구 A/S',
        description:
          '원목 소재의 특성을 제외한 상품 자체의 이상은 결제일로부터 3년 이내에 온라인 고객센터로 문의하면 무상으로 A/S 받을 수 있습니다. 구매자 부주의로 생긴 이상은 유상으로 진행합니다.',
      },
    ],
  },
  {
    heading: '교환·환불이 어려운 경우',
    description:
      '온라인 스토어 특성상 색상, 소재, 사이즈의 미세한 차이는 반품 사유가 되지 않습니다.',
    items: [
      {
        heading: '색상',
        description: '사용하는 화면 환경에 따라 상품 색상이 다소 다르게 보일 수 있습니다.',
      },
      {
        heading: '사이즈',
        description: '실측 방법에 따라 다소 오차가 생길 수 있습니다.',
      },
      {
        heading: '소재',
        description:
          '천연 원목은 상품마다 색과 결, 옹이가 다릅니다. 가죽의 주름·미세한 스크래치, 유리의 기포, 제조 과정의 미세한 눌림·오염, 인쇄 품질 차이도 불량으로 보지 않습니다.',
      },
      {
        heading: '포장 상태',
        description:
          '포장이나 택을 개봉·훼손했거나, 사용 흔적이 있어 다시 판매할 수 없는 경우입니다.',
      },
      {
        heading: '주문 제작',
        description: '주문 제작으로 만든 상품과 주문 제작이 필요한 수입 가구입니다.',
      },
      {
        heading: '기간 초과',
        description: '상품 수령일로부터 7일이 지나 요청한 경우입니다.',
      },
      {
        heading: '분실·훼손',
        description: '반품 배송 중 상품이 분실되거나 훼손된 경우입니다.',
      },
    ],
  },
]

// 항목이 없는 묶음은 제목과 설명 한 쌍이라 text-block으로, 항목이 있으면 그 아래 항목을 이어 붙인다.
function renderPolicyGroup(group: PolicyGroup) {
  if (!group.items) {
    return html`
      <fff-text-block
        level="3"
        heading=${group.heading}
        description=${group.description ?? ''}
      ></fff-text-block>
    `
  }

  return html`
    <fff-content-section
      heading-level="3"
      heading=${group.heading}
      description=${group.description ?? ''}
    >
      <fff-grid columns="2" gap="4">
        ${group.items.map(
          item => html`
            <fff-text-block
              level="4"
              heading=${item.heading}
              description=${item.description}
            ></fff-text-block>
          `,
        )}
      </fff-grid>
    </fff-content-section>
  `
}

const main = html`
  <fff-main width="large">
    <fff-flex direction="column" gap="section-large">
      <fff-grid columns="2" gap="8">
        <fff-product-image
          src=${productImageSrc}
          alt="티셔츠 앞면에 들어간 앨범 커버 그래픽"
        ></fff-product-image>

        <fff-flex direction="column" gap="6">
          <fff-flex direction="column" gap="3">
            <fff-flex align-items="center" justify-content="space-between" gap="2">
              <fff-link href="#">Hachimitsupai</fff-link>
              <fff-button-group>
                <fff-bookmark-button shape="heart"></fff-bookmark-button>
                <fff-share-button></fff-share-button>
              </fff-button-group>
            </fff-flex>
            <fff-flex direction="column" gap="1">
              <fff-heading level="1">${productName}</fff-heading>
              <fff-product-price
                size="large"
                original-price="₩ 25,000"
                discount="36% 할인"
                price=${formatPrice(unitPrice)}
              ></fff-product-price>
            </fff-flex>
            <fff-paragraph>
              I have 2 kids so sleep is hard to come by, these have helped me to wake up feeling
              more refreshed and ready to start the day
            </fff-paragraph>
            <fff-review-summary
              rating=${averageRating}
              review-count=${reviewCount}
            ></fff-review-summary>
          </fff-flex>

          <fff-flex direction="column" gap="4">
            <fff-form-field id="size-field" label="사이즈 ${selectedOptions.size}">
              <fff-scroll id="size-options" gap="2" hide-scrollbar>
                ${sizeOptions.map(
                  size => html`
                    <fff-toggle-button value=${size} .pressed=${size === selectedOptions.size}>
                      ${size}
                    </fff-toggle-button>
                  `,
                )}
              </fff-scroll>
            </fff-form-field>

            <fff-form-field id="color-field" label="색상 ${getColorLabel(selectedOptions.color)}">
              <fff-scroll id="color-options" gap="2" hide-scrollbar>
                ${colorOptions.map(
                  option => html`
                    <fff-color-chip
                      value=${option.value}
                      color=${option.color}
                      aria-label=${option.label}
                      .pressed=${option.value === selectedOptions.color}
                    ></fff-color-chip>
                  `,
                )}
              </fff-scroll>
            </fff-form-field>
          </fff-flex>

          <fff-button
            id="product-cta"
            aria-controls="cart-sheet"
            aria-haspopup="dialog"
            variant="primary"
            size="large"
            full-width
          >
            장바구니 추가
          </fff-button>

          <fff-list-item-group gap="0">
            <fff-list-item
              .avatar=${{ variant: 'tertiary' }}
              icon=${ICON_NAMES.DELIVERY}
              label="Free shipping on all U.S. orders of $40+"
            ></fff-list-item>
            <fff-list-item
              .avatar=${{ variant: 'tertiary' }}
              icon=${ICON_NAMES.BOX}
              label="Free returns and exchanges"
            ></fff-list-item>
          </fff-list-item-group>
        </fff-flex>
      </fff-grid>

      <fff-fixed-top style="top: var(--navbar-height); background: var(--background-base-color)">
        <fff-toggle-button-group
          id="section-nav"
          value="detail"
          .options=${sectionNavOptions}
        ></fff-toggle-button-group>
      </fff-fixed-top>

      <!-- 마케팅 스토리: 중앙 정렬 + 특징 -->
      <fff-flex id="detail" direction="column" gap="3">
        <fff-flex justify-content="center">
          <fff-tag tone="purple">Why prebiotics?</fff-tag>
        </fff-flex>
        <fff-content-section
          centered
          heading-level="2"
          heading="Prebiotics are fibers that feed good bacteria"
          description="And good bacteria creates a healthy oral environment. In addition to positively impacting the things you can taste and feel, like fresher breath and less sensitive teeth, a balanced oral environment is directly linked to cardiovascular, respiratory, and immune health."
        >
          <fff-feature-group columns="4">
            <fff-feature
              centered
              icon=${ICON_NAMES.FLOWER}
              heading="Tangerine Oil"
              description="A microbial substrate that has a positive impact on the oral environment"
            ></fff-feature>
            <fff-feature
              centered
              icon=${ICON_NAMES.SPARKS}
              heading="Tangerine Oil"
              description="A microbial substrate that has a positive impact on the oral environment"
            ></fff-feature>
            <fff-feature
              centered
              icon=${ICON_NAMES.FAVORITE}
              heading="Tangerine Oil"
              description="A microbial substrate that has a positive impact on the oral environment"
            ></fff-feature>
            <fff-feature
              centered
              icon=${ICON_NAMES.LIKE}
              heading="Tangerine Oil"
              description="A microbial substrate that has a positive impact on the oral environment"
            ></fff-feature>
          </fff-feature-group>
        </fff-content-section>
      </fff-flex>

      <!-- 마케팅 스토리: 이미지 + 텍스트 -->
      <fff-grid columns="2" gap="8">
        <fff-flex direction="column" gap="3">
          <fff-tag tone="purple">Why prebiotics?</fff-tag>
          <fff-text-block
            level="2"
            heading="Prebiotics are fibers that feed good bacteria"
            description="And good bacteria creates a healthy oral environment. In addition to positively impacting the things you can taste and feel, like fresher breath and less sensitive teeth, a balanced oral environment is directly linked to cardiovascular, respiratory, and immune health."
          ></fff-text-block>
        </fff-flex>
        <fff-image ratio="4:3"></fff-image>
      </fff-grid>

      <!-- 마케팅 스토리: bleed 배경 + 특징 -->
      <fff-surface variant="filled" bleed="full">
        <fff-flex direction="column" gap="3">
          <fff-flex justify-content="center">
            <fff-tag tone="purple">Why prebiotics?</fff-tag>
          </fff-flex>
          <fff-content-section
            centered
            heading-level="2"
            heading="Prebiotics are fibers that feed good bacteria"
            description="And good bacteria creates a healthy oral environment. In addition to positively impacting the things you can taste and feel, like fresher breath and less sensitive teeth, a balanced oral environment is directly linked to cardiovascular, respiratory, and immune health."
          >
            <fff-feature-group columns="4">
              <fff-feature
                centered
                icon=${ICON_NAMES.LIKE}
                heading="Tangerine Oil"
                description="A microbial substrate that has a positive impact on the oral environment"
              ></fff-feature>
              <fff-feature
                centered
                icon=${ICON_NAMES.FAVORITE}
                heading="Tangerine Oil"
                description="A microbial substrate that has a positive impact on the oral environment"
              ></fff-feature>
              <fff-feature
                centered
                icon=${ICON_NAMES.FLOWER}
                heading="Tangerine Oil"
                description="A microbial substrate that has a positive impact on the oral environment"
              ></fff-feature>
              <fff-feature
                centered
                icon=${ICON_NAMES.SPARKS}
                heading="Tangerine Oil"
                description="A microbial substrate that has a positive impact on the oral environment"
              ></fff-feature>
            </fff-feature-group>
          </fff-content-section>
        </fff-flex>
      </fff-surface>

      <!-- 마케팅 스토리: 이미지 + 텍스트 -->
      <fff-grid columns="2" gap="8">
        <fff-image ratio="4:3"></fff-image>
        <fff-flex direction="column" gap="3">
          <fff-tag tone="purple">Why prebiotics?</fff-tag>
          <fff-text-block
            level="2"
            heading="Prebiotics are fibers that feed good bacteria"
            description="And good bacteria creates a healthy oral environment. In addition to positively impacting the things you can taste and feel, like fresher breath and less sensitive teeth, a balanced oral environment is directly linked to cardiovascular, respiratory, and immune health."
          ></fff-text-block>
        </fff-flex>
      </fff-grid>

      <fff-flex as="section" id="review" direction="column" gap="8">
        <fff-text-block
          centered
          level="2"
          heading="Loved By Over +70,000 Smiles!"
          description="Toothpaste so good, you’ll actually look forward to brushing —just ask our customers."
        ></fff-text-block>
        <fff-surface variant="outlined" radius="large">
          <fff-flex direction="column" align-items="center" gap="4">
            <fff-review-summary
              layout="stacked"
              rating=${averageRating}
              review-count=${reviewCount}
            ></fff-review-summary>
            <fff-chart-column
              style="--chart-column-width: var(--size-32)"
              .items=${ratingShares}
            ></fff-chart-column>
          </fff-flex>
        </fff-surface>
        <fff-flex direction="column" gap="4">
          <fff-flex justify-content="space-between" align-items="center" gap="2">
            <fff-text id="review-result"></fff-text>
            <fff-flex align-items="center" gap="2">
              <fff-select
                id="review-rating"
                aria-label="별점"
                value="all"
                .options=${reviewRatingOptions}
              ></fff-select>
              <fff-select
                id="review-sort"
                aria-label="정렬"
                value="latest"
                .options=${reviewSortOptions}
              ></fff-select>
            </fff-flex>
          </fff-flex>
          <fff-grid id="review-list" columns="2" gap="4"></fff-grid>
        </fff-flex>
      </fff-flex>

      <fff-content-section id="info" heading="상품상세정보 고지">
        <fff-meta-item-group direction="column" .items=${productInfoItems}></fff-meta-item-group>
      </fff-content-section>

      <fff-content-section heading="배송">
        <fff-content-section-list size="small">
          ${shippingPolicies.map(renderPolicyGroup)}
        </fff-content-section-list>
      </fff-content-section>

      <fff-content-section
        heading="교환 및 환불"
        description="전자상거래 등에서의 소비자보호에 관한 법률 제17조에 따라 상품 수령일로부터 7일 이내에 교환·환불할 수 있습니다."
      >
        <fff-content-section-list size="small">
          ${refundPolicies.map(renderPolicyGroup)}
        </fff-content-section-list>
      </fff-content-section>
    </fff-flex>
  </fff-main>

  <fff-fixed-bottom id="purchase-bar">
    <fff-product-purchase-bar
      image-src=${productImageSrc}
      name=${productName}
      price=${formatPrice(unitPrice)}
      original-price="₩ 25,000"
      discount="36% 할인"
    >
      <fff-button
        slot="action"
        aria-controls="cart-sheet"
        aria-haspopup="dialog"
        variant="primary"
        size="large"
      >
        장바구니 추가
      </fff-button>
    </fff-product-purchase-bar>
  </fff-fixed-bottom>

  <fff-sheet id="cart-sheet" placement="right" heading="장바구니">
    <fff-flex direction="column" gap="4">
      <fff-list-item
        id="cart-item"
        size="large"
        .avatar=${{ src: productImageSrc }}
        label=${productName}
        description=${formatSelectedOptions()}
      ></fff-list-item>

      <fff-quantity-field
        id="cart-quantity"
        value="1"
        min="1"
        max="99"
        label="수량"
      ></fff-quantity-field>

      <fff-separator></fff-separator>

      <fff-heading level="4">결제 금액</fff-heading>
      <fff-order-price-summary
        id="cart-summary"
        subtotal=${initialCartPrices.subtotal}
        shipping=${initialCartPrices.shipping}
        total=${initialCartPrices.total}
      ></fff-order-price-summary>

      <fff-paragraph>7만 원 이상 구매하면 배송비가 무료입니다.</fff-paragraph>
      <fff-button variant="primary" size="large" full-width>결제하기</fff-button>
    </fff-flex>
  </fff-sheet>
`

renderPage(main, { closeSidebar: true, initialize: setupProductPage })

type FormField = HTMLElement & { label: string }

type CartItem = HTMLElement & { description: string }

type OrderPriceSummary = HTMLElement & {
  subtotal: string
  shipping: string
  total: string
}

type ValueElement = HTMLElement & {
  value: string
}

function setupProductPage() {
  setupSectionNav()
  setupPurchaseBar()
  setupReviews()
  setupProductOptions()
  setupCartSheet()
}

// 고른 사이즈·색상을 필드 라벨과 장바구니 상품 설명에 함께 반영한다.
function setupProductOptions() {
  const sizeField = document.querySelector<FormField>('#size-field')
  const colorField = document.querySelector<FormField>('#color-field')
  const cartItem = document.querySelector<CartItem>('#cart-item')

  if (!sizeField || !colorField || !cartItem) return

  setupSingleChoice('#size-options', value => {
    selectedOptions.size = value
    sizeField.label = `사이즈 ${value}`
    cartItem.description = formatSelectedOptions()
  })
  setupSingleChoice('#color-options', value => {
    selectedOptions.color = value
    colorField.label = `색상 ${getColorLabel(value)}`
    cartItem.description = formatSelectedOptions()
  })
}

// 여는 동작은 aria-controls를 통해 fff-sheet가 소유한다. 여기서는 수량에 맞춰 금액만 다시 계산한다.
function setupCartSheet() {
  const cartQuantity = document.querySelector<ValueElement>('#cart-quantity')
  const cartSummary = document.querySelector<OrderPriceSummary>('#cart-summary')

  if (!cartQuantity || !cartSummary) return

  cartQuantity.addEventListener('input', () => {
    const quantity = Math.max(1, Number(cartQuantity.value) || 1)
    const prices = getCartPrices(quantity)

    cartSummary.subtotal = prices.subtotal
    cartSummary.shipping = prices.shipping
    cartSummary.total = prices.total
  })
}

// 칩은 각자 토글이지만 옵션은 하나만 고르므로, 눌린 칩 하나만 남기고 고른 값을 알린다.
function setupSingleChoice(groupSelector: string, onSelect: (value: string) => void) {
  const group = document.querySelector<HTMLElement>(groupSelector)

  if (!group) return

  const items = Array.from(group.children) as (ValueElement & { pressed: boolean })[]

  group.addEventListener('change', event => {
    const selected = event.target as ValueElement & { pressed: boolean }

    items.forEach(item => {
      item.pressed = item === selected
    })
    onSelect(selected.value)
  })
}

// 구간 이동 버튼 묶음: 누르면 해당 섹션으로 스크롤하고, 스크롤하면 현재 섹션의 버튼이 눌린 상태가 된다.
function setupSectionNav() {
  const nav = document.querySelector<ValueElement>('#section-nav')
  const sections = sectionNavOptions
    .map(option => document.getElementById(option.value))
    .filter((section): section is HTMLElement => section !== null)

  if (!nav || sections.length === 0) return

  // 스크롤 위치가 이 선보다 위로 올라온 마지막 섹션이 현재 섹션이다. 고정된 내비 바로 아래를 기준으로 삼는다.
  const getOffset = () => nav.getBoundingClientRect().bottom
  let isScrolling = false
  let scrollTimer = 0

  const syncCurrentSection = () => {
    if (isScrolling) return

    // 마지막 섹션은 내비 아래까지 올라오지 못하고 페이지 끝에 닿을 수 있어, 바닥에 닿으면 마지막 섹션으로 본다.
    const isAtBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
    if (isAtBottom) {
      nav.value = sections[sections.length - 1].id
      return
    }

    const offset = getOffset() + 1
    const current = sections.filter(section => section.getBoundingClientRect().top <= offset).pop()
    nav.value = current?.id ?? sections[0].id
  }

  nav.addEventListener('change', () => {
    const target = document.getElementById(nav.value)
    if (!target) return

    isScrolling = true
    window.clearTimeout(scrollTimer)
    scrollTimer = window.setTimeout(() => {
      isScrolling = false
    }, 800)

    const top = target.getBoundingClientRect().top + window.scrollY - getOffset()
    const reduceMotion = matchMedia(MEDIA_QUERY.reducedMotion).matches
    window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' })
  })

  window.addEventListener('scroll', syncCurrentSection, { passive: true })
}

// 구매 바는 본문의 구매 버튼이 화면에 보이는 동안 숨기고, 버튼이 시야를 벗어나면 보여 같은 동작이 두 번 겹치지 않게 한다.
function setupPurchaseBar() {
  const cta = document.getElementById('product-cta')
  const purchaseBar = document.getElementById('purchase-bar')

  if (!cta || !purchaseBar) return

  const observer = new IntersectionObserver(([entry]) => {
    purchaseBar.hidden = entry.isIntersecting
  })
  observer.observe(cta)
}

// 별점을 고르면 그 점수의 리뷰만, 정렬을 바꾸면 순서만 바뀐다. 두 값은 목록 하나를 함께 정해 한곳에서 다시 그린다.
function setupReviews() {
  const ratingSelect = document.querySelector<ValueElement>('#review-rating')
  const sortSelect = document.querySelector<ValueElement>('#review-sort')
  const result = document.querySelector<HTMLElement>('#review-result')
  const list = document.querySelector<HTMLElement>('#review-list')

  if (!ratingSelect || !sortSelect || !result || !list) return

  const sorters: Record<string, (a: Review, b: Review) => number> = {
    latest: (a, b) => b.timestamp - a.timestamp,
    'rating-high': (a, b) => b.rating - a.rating || b.timestamp - a.timestamp,
    'rating-low': (a, b) => a.rating - b.rating || b.timestamp - a.timestamp,
  }

  const renderReviews = () => {
    // '전체'(all)는 숫자가 아니라 0이 되어 거르지 않는다.
    const rating = Number(ratingSelect.value) || 0
    const filtered = rating ? reviews.filter(review => review.rating === rating) : reviews
    const sorted = [...filtered].sort(sorters[sortSelect.value] ?? sorters.latest)

    result.textContent = rating ? `${rating}점 리뷰 ${sorted.length}개` : `리뷰 ${sorted.length}개`

    if (sorted.length === 0) {
      render(
        html`
          <fff-paragraph>해당 별점의 리뷰가 없습니다.</fff-paragraph>
        `,
        list,
      )
      return
    }

    render(
      html`
        ${sorted.map(
          review => html`
            <fff-review-item
              rating=${review.rating}
              content=${review.content}
              author=${review.author}
              datetime=${review.datetime}
            ></fff-review-item>
          `,
        )}
      `,
      list,
    )
  }

  ratingSelect.addEventListener('change', renderReviews)
  sortSelect.addEventListener('change', renderReviews)
  renderReviews()
}
