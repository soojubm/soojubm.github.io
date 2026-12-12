export type Orientation = 'horizontal' | 'vertical'

// 방향키를 이동 방향(+1/-1)으로 좁힌다. 방향과 무관한 키는 undefined.
export function directionFor(key: string, orientation: Orientation): 1 | -1 | undefined {
  const forward = orientation === 'vertical' ? 'ArrowDown' : 'ArrowRight'
  const backward = orientation === 'vertical' ? 'ArrowUp' : 'ArrowLeft'

  if (key === forward) return 1
  if (key === backward) return -1
  return undefined
}

// 비활성 항목을 건너뛰며 방향으로 다음 포커스 가능한 인덱스를 찾는다. 순환하지 않으면 경계에서 멈춘다.
export function nextFocusableIndex(
  from: number,
  step: 1 | -1,
  focusable: boolean[],
  wrap: boolean,
): number {
  const { length } = focusable

  for (let offset = 1; offset <= length; offset++) {
    const index = from + step * offset
    if (!wrap && (index < 0 || index >= length)) return from

    const candidate = (index + length) % length
    if (focusable[candidate]) return candidate
  }
  return from
}

// 포커스가 그룹 안에 있으면 그 항목이, 밖에 있으면 기준 항목이 tab stop이다. 둘 다 못 쓰면 첫 포커스 가능 항목.
export function resolveTabStop(focusable: boolean[], focused: number, active: number): number {
  if (focused >= 0 && focusable[focused]) return focused
  if (active >= 0 && focusable[active]) return active

  return focusable.indexOf(true)
}

interface KeyTargetOptions {
  orientation: Orientation
  wrap: boolean
  focusable: boolean[]
  // 방향키는 이 항목에서 출발한다
  tabStop: number
}

// 키를 이동할 인덱스로 해석한다. 처리 대상이 아니면 undefined.
export function targetIndexForKey(key: string, options: KeyTargetOptions): number | undefined {
  const { orientation, wrap, focusable, tabStop } = options

  if (key === 'Home') return nextFocusableIndex(-1, 1, focusable, wrap)
  if (key === 'End') return nextFocusableIndex(focusable.length, -1, focusable, wrap)

  const step = directionFor(key, orientation)
  if (step === undefined) return undefined

  return nextFocusableIndex(tabStop, step, focusable, wrap)
}
