/** 패널이 열릴 방향. 트리거의 어느 변에 어느 정렬로 붙을지를 나타낸다. */
export type PopoverPlacement = 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end'

type Edges = Pick<DOMRect, 'top' | 'bottom' | 'left' | 'right'>
type Size = { width: number; height: number }

// 선호한 방향으로 열면 화면 밖으로 넘칠 때 축마다 뒤집을 방향
const BLOCK_FLIPPED = {
  'bottom-start': 'top-start',
  'bottom-end': 'top-end',
  'top-start': 'bottom-start',
  'top-end': 'bottom-end',
} as const satisfies Record<PopoverPlacement, PopoverPlacement>

const INLINE_FLIPPED = {
  'bottom-start': 'bottom-end',
  'bottom-end': 'bottom-start',
  'top-start': 'top-end',
  'top-end': 'top-start',
} as const satisfies Record<PopoverPlacement, PopoverPlacement>

// 선호 방향이 넘치고 반대쪽이 덜 넘칠 때만 뒤집는다. 둘 다 넘치면 덜 넘치는 쪽이 낫다.
function shouldFlip(preferredOverflow: number, oppositeOverflow: number) {
  return preferredOverflow > 0 && oppositeOverflow < preferredOverflow
}

/** 패널이 화면 안에 들어가는 방향을 고른다. 선호 방향이 넘치면 축마다 반대쪽으로 뒤집는다. */
export function fitPlacement(
  placement: PopoverPlacement,
  anchor: Edges,
  panel: Size,
  viewport: Size,
): PopoverPlacement {
  const overflowAbove = panel.height - anchor.top
  const overflowBelow = anchor.bottom + panel.height - viewport.height
  // start 정렬은 트리거 왼쪽 끝에서 오른쪽으로, end 정렬은 오른쪽 끝에서 왼쪽으로 자란다
  const overflowRight = anchor.left + panel.width - viewport.width
  const overflowLeft = panel.width - anchor.right

  const opensUp = placement.startsWith('top')
  const opensLeft = placement.endsWith('end')
  const flipBlock = opensUp
    ? shouldFlip(overflowAbove, overflowBelow)
    : shouldFlip(overflowBelow, overflowAbove)
  const flipInline = opensLeft
    ? shouldFlip(overflowLeft, overflowRight)
    : shouldFlip(overflowRight, overflowLeft)

  const blockFitted = flipBlock ? BLOCK_FLIPPED[placement] : placement
  return flipInline ? INLINE_FLIPPED[blockFitted] : blockFitted
}
