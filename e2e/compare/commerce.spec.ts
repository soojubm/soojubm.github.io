import { expect, test, type Page } from '@playwright/test'

import { expectSamePixels, openBoth } from './support'

// 도메인 컴포넌트는 Lit 문서 페이지가 없어, 이 요소들을 쓰는 pattern 페이지를 연 뒤 같은 구성을 직접 만들어 견준다.
const HOST_ID = 'litHost'
const WIDTH = 560
const PHOTO = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAIAAACQkWg2AAABlklEQVR4nA3LQQEAIQgAQSMQwQhEIIIRjEAEIhjBCETguU8jGMEId/Of1hrS6A1tWGM0ZsMb0ViN3chGNU7jNl6jNUGELqhgwhCm4EIIS9hCCiUc4QpP/tCRTu9oxzqjMzveic7q7E52qnM6t/P6HxRRuqKKKUOZiiuhLGUrqZRylKs8/YMhRjfUMGMY03AjjGVsI40yjnGNZ38YyKAPdGCDMZgDH8RgDfYgBzU4gzt44w8TmfSJTmwyJnPik5isyZ7kpCZncidv/sERpzvqmDOc6bgTznK2k045x7nO8z8EEvRAAwtGMAMPIljBDjKo4AQ3ePGHhSz6Qhe2GIu58EUs1mIvclGLs7iLt/6wkU3f6MY2YzM3vonN2uxNbmpzNnfz9h8SSXqiiSUjmYknkaxkJ5lUcpKbvPxDIUUvtLBiFLPwIopV7CKLKk5xi1d/OMihH/Rgh3GYBz/EYR32IQ91OId7eOcPF7n0i17sMi7z4pe4rMu+5KUu53Iv7/7hIY/+0Ic9xmM+/BGP9diPfNTjPO7jPT6GdLgQ6NhxmQAAAABJRU5ErkJggg==',
  'base64',
)

const open = async (lit: Page, react: Page) => {
  await Promise.all(
    [lit, react].map(page =>
      page.route('**/test-photo.png', route =>
        route.fulfill({ contentType: 'image/png', body: PHOTO }),
      ),
    ),
  )
  await openBoth(lit, react, {
    id: 'commerce',
    litId: 'pattern',
    reducedMotion: true,
    icons: 'box',
  })
  await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
  await lit.evaluate(
    ([id, width]) => {
      const host = document.createElement('main')
      host.id = id as string
      host.style.cssText = `position:absolute;top:0;left:0;width:${width}px;padding:32px;box-sizing:content-box;background:var(--background-base-color);z-index:9999;display:flex;flex-direction:column;gap:40px`
      host.innerHTML = `
        <div data-demo="price">
          <div style="display:flex;flex-direction:column;gap:12px">
            <fff-product-price price="39,000원"></fff-product-price>
            <div style="width:90px"><fff-product-price size="small" price="39,000원" original-price="52,000원" discount="25%"></fff-product-price></div>
            <fff-product-price size="small" price="39,000원" original-price="52,000원" discount="25%"></fff-product-price>
            <fff-product-price size="large" price="39,000원" original-price="52,000원" discount="25%"></fff-product-price>
          </div>
        </div>
        <div data-demo="image" style="width:200px">
          <fff-product-image src="/test-photo.png" alt="상품 사진"></fff-product-image>
        </div>
        <div data-demo="review">
          <div style="display:flex;flex-direction:column;gap:16px">
            <fff-review-summary rating="4.3" review-count="1280"></fff-review-summary>
            <fff-review-summary rating="3.6" review-count="7" layout="stacked"></fff-review-summary>
            <fff-review-item rating="4" content="배송이 빠르고 품질도 좋아요. 다음에도 구매할게요." author="김서연" datetime="2026-01-14"></fff-review-item>
            <fff-review-item content="평점을 주지 않은 기본 항목"></fff-review-item>
          </div>
        </div>
        <div data-demo="checkout">
          <fff-checkout-screen>
            <fff-checkout-section heading="주문 상품">
              <fff-order-product-item name="무선 이어폰" option="블랙 / 기본" price="39,000원" image-src="/test-photo.png"></fff-order-product-item>
              <fff-order-product-item name="케이스" option="클리어" image-src="/test-photo.png"></fff-order-product-item>
            </fff-checkout-section>
            <fff-checkout-section heading="결제 금액">
              <fff-order-price-summary subtotal="45,000원" shipping="3,000원" discount="-5,000원" total="43,000원"></fff-order-price-summary>
              <fff-order-price-summary subtotal="45,000원" total="45,000원"></fff-order-price-summary>
            </fff-checkout-section>
          </fff-checkout-screen>
        </div>
        <div data-demo="bar">
          <fff-product-purchase-bar name="무선 이어폰" option="블랙 / 기본" image-src="/test-photo.png" price="39,000원" original-price="52,000원" discount="25%">
            <fff-button slot="action" variant="primary">구매하기</fff-button>
          </fff-product-purchase-bar>
        </div>`
      document.body.prepend(host)
    },
    [HOST_ID, WIDTH],
  )
  await expect(
    lit.locator(`#${HOST_ID} [data-demo="bar"]`).getByRole('button', { name: '구매하기' }),
  ).toBeVisible()
}

const litGroup = (page: Page, name: string) => page.locator(`#${HOST_ID} [data-demo="${name}"]`)
const reactGroup = (page: Page, name: string) => page.locator(`[data-demo="${name}"]`)

const expectSame = async (lit: Page, react: Page, name: string) => {
  expect(await reactGroup(react, name).ariaSnapshot()).toBe(
    await litGroup(lit, name).ariaSnapshot(),
  )
  await react.locator('main').evaluate(main => (main.style.visibility = 'hidden'))
  await reactGroup(react, name).evaluate(element => (element.style.visibility = 'visible'))
  await expectSamePixels(
    { page: lit, locator: litGroup(lit, name) },
    { page: react, locator: reactGroup(react, name) },
    { padding: 8 },
  )
  await react.locator('main').evaluate(main => (main.style.visibility = ''))
}

test.describe('Commerce: Lit과 React가 같다', () => {
  for (const [name, title] of [
    ['price', '가격(할인·크기)'],
    ['image', '상품 이미지'],
    ['review', '리뷰 요약·리뷰 항목'],
    ['checkout', '주문 화면(상품·금액 요약)'],
    ['bar', '구매 바'],
  ] as const) {
    test(`${title}의 접근성 트리와 화면이 같다`, async ({ page: lit, context }) => {
      const react = await context.newPage()
      await open(lit, react)

      await expectSame(lit, react, name)
    })
  }

  test('구매 바는 좁은 폭에서 가격과 버튼이 아래 줄로 내려가도 같다', async ({
    page: lit,
    context,
  }) => {
    const react = await context.newPage()
    await open(lit, react)
    await lit.locator(`#${HOST_ID}`).evaluate(host => (host.style.width = '320px'))
    await react.locator('main').evaluate(main => (main.style.width = '320px'))

    await expectSame(lit, react, 'bar')
  })

  test('별점 아이콘 이름이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    const litNames = await litGroup(lit, 'review')
      .locator('fff-review-summary')
      .first()
      .evaluate(summary =>
        [...(summary.shadowRoot?.querySelectorAll('fff-icon') ?? [])].map(icon =>
          icon.getAttribute('name'),
        ),
      )
    const reactNames = await reactGroup(react, 'review')
      .locator('[role="img"]')
      .first()
      .locator('i')
      .evaluateAll(icons =>
        icons.map(icon => (icon as HTMLElement).style.mask.match(/\/([^/]+)\.svg/)?.[1] ?? ''),
      )
    expect(reactNames).toEqual(litNames)
    expect(new Set(reactNames).size).toBe(2)
  })
})
