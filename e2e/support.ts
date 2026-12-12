import type { Page } from '@playwright/test'

import { THEME_STORAGE_KEY } from '../src/constants'

export type TestTheme = 'light' | 'dark' | 'brutal' | 'glass'

const FIXED_NOW = new Date('2026-01-15T09:00:00+09:00')

/** shadow root 안까지 내려가며 fff- 요소와 이미지가 그려질 때까지 기다린다. */
const settleRendering = async () => {
  type Updatable = Element & { updateComplete?: Promise<unknown> }

  const collect = (root: ParentNode, found: Updatable[]) => {
    for (const element of Array.from(root.querySelectorAll('*'))) {
      found.push(element)
      if (element.shadowRoot) collect(element.shadowRoot, found)
    }
    return found
  }

  // 오래 걸리는 항목 하나가 전체를 붙잡지 않게 한다. 못 끝낸 것은 스냅샷 비교가 드러낸다.
  const within = (promise: Promise<unknown>, ms = 5000) =>
    Promise.race([promise.catch(() => undefined), new Promise(resolve => setTimeout(resolve, ms))])

  await within(document.fonts.ready)

  // 한 번 그린 결과가 새 자식 요소를 만들 수 있어, 더 기다릴 것이 없을 때까지 되풀이한다.
  for (let round = 0; round < 5; round++) {
    const elements = collect(document, [])
    const pending = elements.flatMap(element =>
      element.updateComplete ? [element.updateComplete] : [],
    )
    const images = elements.filter(
      (element): element is HTMLImageElement => element instanceof HTMLImageElement,
    )

    // 화면 밖 lazy 이미지는 스크롤 전에는 받지 않아 기준선에서 빠지므로 바로 받게 한다.
    images.forEach(image => (image.loading = 'eager'))
    await Promise.all(
      [...pending, ...images.map(image => within(image.decode()))].map(item => within(item)),
    )
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    if (collect(document, []).length === elements.length) return
  }
}

/** 렌더가 끝난 상태로 맞춘다. 화면 기준선과 aria 스냅샷이 실행마다 달라지지 않게 한다. */
export const settle = async (page: Page) => {
  await page.waitForLoadState('networkidle')
  await page.evaluate(settleRendering)
}

/**
 * 모든 fff-tab-panel을 펼친다. 문서 페이지는 탭마다 예제를 숨겨 두어 기본 상태로는 첫 탭만 기준선에 들어간다.
 * 패널의 active는 fff-tab-list가 갱신할 때마다 다시 채워 덮어쓰이므로, 상태 대신 스타일로 보이게 한다.
 * 탭 전환 동작은 behavior 테스트가 따로 지킨다.
 */
export const revealTabPanels = async (page: Page) => {
  await page.evaluate(() => {
    const sheet = new CSSStyleSheet()
    sheet.replaceSync('fff-tab-panel { display: block !important; }')

    const adopt = (root: Document | ShadowRoot) => {
      root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet]
      Array.from(root.querySelectorAll('*'))
        .flatMap(element => (element.shadowRoot ? [element.shadowRoot] : []))
        .forEach(adopt)
    }
    adopt(document)
  })
  await settle(page)
}

// 아이콘은 api.iconify.design에서 CSS mask로 받아 온다. 외부 API는 속도 제한(429)을 걸고 응답도 실행마다 달라질 수 있어
// 테스트는 받지 않고 같은 그림으로 바꿔 쓴다. 글리프 모양은 기준선에 들어가지 않는다.
const ICON_STUBS = {
  // 아무것도 그리지 않는다. 구조·동작만 보는 테스트용.
  blank: '<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 1 1"/>',
  // 아이콘 칸을 현재 글자색으로 채운다. 화면 기준선에서 아이콘의 위치·크기·색을 지킨다.
  box: '<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 1 1"><rect width="1" height="1"/></svg>',
} as const

export type IconStub = keyof typeof ICON_STUBS

export const stubIcons = (page: Page, stub: IconStub) =>
  page.route('https://api.iconify.design/**', route =>
    route.fulfill({
      headers: { 'access-control-allow-origin': '*', 'content-type': 'image/svg+xml' },
      body: ICON_STUBS[stub],
    }),
  )

interface OpenPageOptions {
  theme?: TestTheme
  icons?: IconStub
}

/** 페이지를 시간·테마·아이콘을 고정한 채 열고 렌더가 끝날 때까지 기다린다. */
export const openPage = async (page: Page, id: string, options: OpenPageOptions = {}) => {
  const { theme = 'light', icons = 'box' } = options

  await stubIcons(page, icons)
  await page.clock.setFixedTime(FIXED_NOW)
  await page.addInitScript(
    ([key, value]) => localStorage.setItem(key, value),
    [THEME_STORAGE_KEY, theme],
  )
  await page.goto(`/${id}.html`)
  await settle(page)
}

/** 페이지에서 난 예외와 console error를 모은다. */
export const collectErrors = (page: Page) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(`pageerror: ${error.message}`))
  page.on('console', message => {
    if (message.type() === 'error') errors.push(`console: ${message.text()}`)
  })
  return errors
}

/** 페이지 안 요소의 이벤트를 모아 두고, 나중에 꺼내 본다. detail은 JSON으로 직렬화되는 값만 담는다. */
export const recordEvents = async (page: Page, selector: string, type: string) => {
  await page.evaluate(
    ([target, eventType]) => {
      const events: unknown[] = []
      document
        .querySelector(target)
        ?.addEventListener(eventType, event => events.push((event as CustomEvent).detail))
      Object.assign(window, { recorded: events })
    },
    [selector, type],
  )

  return () => page.evaluate(() => (window as unknown as { recorded: unknown[] }).recorded)
}
