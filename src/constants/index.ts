import { unsafeCSS } from 'lit'

const BREAKPOINT = {
  wide: '1560px',
  laptop: '1439px',
  default: '1200px',
  narrow: '800px',
  compact: '480px',
} as const

export const MEDIA_QUERY = {
  wide: `(max-width: ${BREAKPOINT.wide})`,
  laptop: `(max-width: ${BREAKPOINT.laptop})`,
  default: `(max-width: ${BREAKPOINT.default})`,
  narrow: `(max-width: ${BREAKPOINT.narrow})`,
  compact: `(max-width: ${BREAKPOINT.compact})`,
  reducedMotion: '(prefers-reduced-motion: reduce)',
} as const

export const MEDIA = {
  wide: unsafeCSS(MEDIA_QUERY.wide),
  laptop: unsafeCSS(MEDIA_QUERY.laptop),
  default: unsafeCSS(MEDIA_QUERY.default),
  narrow: unsafeCSS(MEDIA_QUERY.narrow),
  compact: unsafeCSS(MEDIA_QUERY.compact),
} as const

export const THEME_STORAGE_KEY = 'theme'
export const LARGE_TEXT_STORAGE_KEY = 'large-text'
export const FONT_STORAGE_KEY = 'font'
