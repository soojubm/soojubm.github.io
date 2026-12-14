import { expect, test, type Page } from '@playwright/test'

import { expectSamePixels, openBoth } from './support'

// 도메인 컴포넌트는 Lit 문서 페이지가 없어, 이 요소들을 이미 쓰는 pricing 페이지를 연 뒤 같은 구성을 직접 만들어 견준다.
const HOST_ID = 'litHost'
const WIDTH = 896

const open = async (lit: Page, react: Page, width = WIDTH) => {
  await openBoth(lit, react, { id: 'pricing', reducedMotion: true, icons: 'box' })
  await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
  await lit.evaluate(
    ([id, hostWidth]) => {
      const host = document.createElement('main')
      host.id = id as string
      host.style.cssText = `position:absolute;top:0;left:0;width:${hostWidth}px;padding:32px;box-sizing:content-box;background:var(--background-base-color);z-index:9999`
      const card = (
        plan: string,
        description: string,
        price: string,
        period: string,
        features: string[],
        action: string,
        badge = '',
      ) => {
        const element = `<fff-pricing-card plan="${plan}" description="${description}" price="${price}" period="${period}" data-features='${JSON.stringify(
          features,
        )}'>${badge}${action}</fff-pricing-card>`
        return element
      }
      host.innerHTML = `<div data-demo="pricing"><fff-pricing-card-group>
        ${card(
          'Free',
          '개인이 가볍게 시작합니다.',
          '₩0',
          '',
          ['프로젝트 3개', '기본 지원'],
          '<fff-button slot="action" full-width aria-label="Free 시작하기">시작하기</fff-button>',
        )}
        ${card(
          'Pro',
          '혼자서 꾸준히 쓰는 분께 맞습니다.',
          '₩9,900',
          '월 결제',
          ['프로젝트 무제한', '우선 지원', '버전 기록'],
          '<fff-button slot="action" variant="primary" full-width aria-label="Pro 업그레이드">업그레이드</fff-button>',
          '<fff-tag slot="badge" tone="blue">인기</fff-tag>',
        )}
        ${card(
          'Team',
          '팀이 함께 씁니다.',
          '₩29,900',
          '월 결제 · 좌석당',
          ['모든 Pro 기능', '권한 관리'],
          '<fff-button slot="action" full-width aria-label="Team 문의하기">문의하기</fff-button>',
        )}
      </fff-pricing-card-group></div>`
      host
        .querySelectorAll<HTMLElement & { features: string[] }>('fff-pricing-card')
        .forEach(element => {
          element.features = JSON.parse(element.dataset.features ?? '[]')
        })
      document.body.prepend(host)
    },
    [HOST_ID, width],
  )
}

const litGroup = (page: Page) => page.locator(`#${HOST_ID} [data-demo="pricing"]`)
const reactGroup = (page: Page) => page.locator('[data-demo="pricing"]')

test.describe('PricingCard: Lit과 React가 같다', () => {
  test('접근성 트리와 모양이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    expect(await reactGroup(react).ariaSnapshot()).toBe(await litGroup(lit).ariaSnapshot())
    await react.locator('main').evaluate(main => (main.style.visibility = 'hidden'))
    await reactGroup(react).evaluate(element => (element.style.visibility = 'visible'))
    await expectSamePixels(
      { page: lit, locator: litGroup(lit) },
      { page: react, locator: reactGroup(react) },
      { padding: 0 },
    )
  })

  test('좁은 폭에서는 카드가 한 줄씩 쌓인다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react, 360)
    await react.locator('main').evaluate(main => {
      main.style.width = '360px'
      main.style.visibility = 'hidden'
    })
    await reactGroup(react).evaluate(element => (element.style.visibility = 'visible'))
    await expectSamePixels(
      { page: lit, locator: litGroup(lit) },
      { page: react, locator: reactGroup(react) },
      { padding: 0 },
    )
  })
})
