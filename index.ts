import './src/components'

import { findSitemapItem } from './src/sitemap'
import { getCurrentPageId } from './src/utils'
import { applyFont, getPreferredFont } from './src/utils/font'
import { applyLargeText } from './src/utils/large-text'
import { applyTheme } from './src/utils/theme'

const WINDOWS_FONT_FAMILY = "'Alan Sans', 'Pretendard', sans-serif"

document.addEventListener('DOMContentLoaded', initializePage)

function initializePage() {
  applyTheme()
  applyLargeText()
  applyFont()
  applyWindowsFont()
  updateDocumentTitle()
}

function applyWindowsFont() {
  if (!/Windows/i.test(navigator.userAgent) || getPreferredFont() !== 'default') return

  document.documentElement.style.setProperty('--font-family', WINDOWS_FONT_FAMILY)
}

/**
 * 탭 제목 앞에 사이트맵의 문서 이름을 붙인다.
 * 홈과 사이트맵에 없는 페이지는 템플릿의 사이트 이름을 그대로 쓴다.
 */
function updateDocumentTitle() {
  const pageId = getCurrentPageId()
  if (pageId === 'index') return

  const page = findSitemapItem(pageId)
  if (!page) return

  document.title = `${page.name} | ${document.title}`
}
