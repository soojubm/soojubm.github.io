import { expect, test } from '@playwright/test'

import { PAGE_IDS } from './pages'
import { openPage, revealTabPanels, type TestTheme } from './support'

for (const id of PAGE_IDS) {
  test(`${id} 화면`, async ({ page }, testInfo) => {
    const theme = (testInfo.project.metadata.theme ?? 'light') as TestTheme
    await openPage(page, id, { theme })
    await revealTabPanels(page)

    await expect(page).toHaveScreenshot(`${id}.png`, { fullPage: true })
  })
}
