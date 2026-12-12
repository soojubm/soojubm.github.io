import { FONT_STORAGE_KEY } from '@/constants'
import { readStorage, writeStorage } from '@/utils/storage'

export type Font = 'default' | 'pretendard' | 'sd-gothic-neo'

export const FONTS: { value: Font; label: string }[] = [
  { value: 'default', label: 'Default' },
  { value: 'pretendard', label: 'Pretendard' },
  { value: 'sd-gothic-neo', label: 'SD Gothic Neo' },
]

const DEFAULT_FONT: Font = 'default'

function isFont(value: string | null): value is Font {
  return FONTS.some(font => font.value === value)
}

export function getPreferredFont(): Font {
  const font = readStorage(FONT_STORAGE_KEY)
  return isFont(font) ? font : DEFAULT_FONT
}

export function applyFont(font = getPreferredFont()) {
  document.documentElement.dataset.font = font
  return font
}

export function saveFont(font: Font) {
  writeStorage(FONT_STORAGE_KEY, font)
  return applyFont(font)
}
