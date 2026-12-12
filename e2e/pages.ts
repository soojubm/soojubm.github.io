import { SITEMAP, getNodePages } from '../src/sitemap'

/** 사이트맵에 오른 모든 페이지. 새 페이지를 사이트맵에 더하면 테스트에도 자동으로 들어온다. */
export const PAGE_IDS = [
  ...new Set(SITEMAP.flatMap(node => getNodePages(node).map(page => page.id))),
]
