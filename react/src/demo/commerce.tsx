import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { Button } from '../components/button'
import {
  CheckoutScreen,
  CheckoutSection,
  OrderPriceSummary,
  OrderProductItem,
  ProductImage,
  ProductPrice,
  ProductPurchaseBar,
  ReviewItem,
  ReviewSummary,
} from '../components/commerce'

// 도메인 컴포넌트는 Lit 쪽에 문서 페이지가 없어, 시험이 같은 구성을 Lit 페이지에 직접 만들어 견준다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

function Demo() {
  return (
    <main style={{ display: 'flex', flexDirection: 'column', gap: 40, padding: 32, width: 560 }}>
      <div data-demo="price">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <ProductPrice price="39,000원" />
          <div style={{ width: 90 }}>
            <ProductPrice size="small" price="39,000원" originalPrice="52,000원" discount="25%" />
          </div>
          <ProductPrice size="small" price="39,000원" originalPrice="52,000원" discount="25%" />
          <ProductPrice size="large" price="39,000원" originalPrice="52,000원" discount="25%" />
        </div>
      </div>
      <div data-demo="image" style={{ width: 200 }}>
        <ProductImage src="/test-photo.png" alt="상품 사진" />
      </div>
      <div data-demo="review">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <ReviewSummary rating={4.3} reviewCount={1280} />
          <ReviewSummary rating={3.6} reviewCount={7} layout="stacked" />
          <ReviewItem
            rating={4}
            content="배송이 빠르고 품질도 좋아요. 다음에도 구매할게요."
            author="김서연"
            datetime="2026-01-14"
          />
          <ReviewItem content="평점을 주지 않은 기본 항목" />
        </div>
      </div>
      <div data-demo="checkout">
        <CheckoutScreen>
          <CheckoutSection heading="주문 상품">
            <OrderProductItem
              name="무선 이어폰"
              option="블랙 / 기본"
              price="39,000원"
              imageSrc="/test-photo.png"
            />
            <OrderProductItem name="케이스" option="클리어" imageSrc="/test-photo.png" />
          </CheckoutSection>
          <CheckoutSection heading="결제 금액">
            <OrderPriceSummary
              subtotal="45,000원"
              shipping="3,000원"
              discount="-5,000원"
              total="43,000원"
            />
            <OrderPriceSummary subtotal="45,000원" total="45,000원" />
          </CheckoutSection>
        </CheckoutScreen>
      </div>
      <div data-demo="bar">
        <ProductPurchaseBar
          name="무선 이어폰"
          option="블랙 / 기본"
          imageSrc="/test-photo.png"
          price="39,000원"
          originalPrice="52,000원"
          discount="25%"
          action={<Button variant="primary">구매하기</Button>}
        />
      </div>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
