import { describe, expect, it } from 'vitest'

import { fitPlacement } from '@/components/overlay/popover/popover-placement'

const viewport = { width: 1000, height: 800 }
const panel = { width: 200, height: 300 }
const anchorAt = (left: number, top: number) => ({
  left,
  right: left + 80,
  top,
  bottom: top + 30,
})

describe('fitPlacement', () => {
  it('들어가면 선호한 방향 그대로 둔다', () => {
    expect(fitPlacement('bottom-start', anchorAt(100, 100), panel, viewport)).toBe('bottom-start')
    expect(fitPlacement('top-end', anchorAt(500, 500), panel, viewport)).toBe('top-end')
  })

  it('아래로 넘치면 위로 뒤집는다', () => {
    expect(fitPlacement('bottom-start', anchorAt(100, 600), panel, viewport)).toBe('top-start')
  })

  it('위로 넘치면 아래로 뒤집는다', () => {
    expect(fitPlacement('top-start', anchorAt(100, 100), panel, viewport)).toBe('bottom-start')
  })

  it('오른쪽으로 넘치면 end 정렬로 뒤집는다', () => {
    expect(fitPlacement('bottom-start', anchorAt(900, 100), panel, viewport)).toBe('bottom-end')
  })

  it('왼쪽으로 넘치면 start 정렬로 뒤집는다', () => {
    expect(fitPlacement('bottom-end', anchorAt(0, 100), panel, viewport)).toBe('bottom-start')
  })

  it('두 축이 모두 넘치면 둘 다 뒤집는다', () => {
    expect(fitPlacement('bottom-start', anchorAt(900, 600), panel, viewport)).toBe('top-end')
  })

  it('양쪽이 같은 폭으로 넘치면 뒤집지 않는다', () => {
    const shortViewport = { width: 1000, height: 400 }

    // 아래로 115, 위로 115 넘친다
    expect(fitPlacement('bottom-start', anchorAt(100, 185), panel, shortViewport)).toBe(
      'bottom-start',
    )
  })

  it('양쪽 모두 넘치면 덜 넘치는 쪽을 고른다', () => {
    const shortViewport = { width: 1000, height: 400 }

    // 아래로 80, 위로 150 넘친다
    expect(fitPlacement('bottom-start', anchorAt(100, 150), panel, shortViewport)).toBe(
      'bottom-start',
    )
    // 위로 넘치는 폭이 아래보다 작다
    expect(fitPlacement('top-start', anchorAt(100, 200), panel, shortViewport)).toBe('top-start')
  })
})
