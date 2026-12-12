import { expect, test } from '@playwright/test'

import { PAGE_IDS } from './pages'
import { collectErrors, openPage, revealTabPanels } from './support'

// 접근성 트리는 화면이 아니라 구조·이름·상태를 고정한다. 구현이 Lit이든 React든 같아야 하는 계약이다.
for (const id of PAGE_IDS) {
  test(`${id} 접근성 트리`, async ({ page }) => {
    const errors = collectErrors(page)
    // 아이콘은 CSS mask라 접근성 트리에 나타나지 않는다. 외부 API 없이 빈 아이콘으로 연다.
    await openPage(page, id, { icons: 'blank' })
    await revealTabPanels(page)

    expect(errors, '페이지에서 오류가 나지 않아야 한다').toEqual([])
    await expect(page.locator('body')).toMatchAriaSnapshot({ name: `${id}.aria.yml` })
  })
}
