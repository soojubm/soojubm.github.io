import { describe, expect, it } from 'vitest'

import {
  directionFor,
  nextFocusableIndex,
  resolveTabStop,
  targetIndexForKey,
} from '@/controllers/roving-focus'

describe('directionFor', () => {
  it('가로 방향에서는 좌우 화살표만 이동 방향이 된다', () => {
    expect(directionFor('ArrowRight', 'horizontal')).toBe(1)
    expect(directionFor('ArrowLeft', 'horizontal')).toBe(-1)
    expect(directionFor('ArrowDown', 'horizontal')).toBeUndefined()
  })

  it('세로 방향에서는 상하 화살표만 이동 방향이 된다', () => {
    expect(directionFor('ArrowDown', 'vertical')).toBe(1)
    expect(directionFor('ArrowUp', 'vertical')).toBe(-1)
    expect(directionFor('ArrowRight', 'vertical')).toBeUndefined()
  })

  it('방향과 무관한 키는 무시한다', () => {
    expect(directionFor('Enter', 'horizontal')).toBeUndefined()
  })
})

describe('nextFocusableIndex', () => {
  const allFocusable = [true, true, true]

  it('다음 항목으로 옮긴다', () => {
    expect(nextFocusableIndex(0, 1, allFocusable, false)).toBe(1)
    expect(nextFocusableIndex(2, -1, allFocusable, false)).toBe(1)
  })

  it('비활성 항목은 건너뛴다', () => {
    expect(nextFocusableIndex(0, 1, [true, false, true], false)).toBe(2)
    expect(nextFocusableIndex(2, -1, [true, false, true], false)).toBe(0)
  })

  it('순환하지 않으면 경계에서 멈춘다', () => {
    expect(nextFocusableIndex(2, 1, allFocusable, false)).toBe(2)
    expect(nextFocusableIndex(0, -1, allFocusable, false)).toBe(0)
  })

  it('경계 너머에 포커스할 항목이 없으면 제자리에 둔다', () => {
    expect(nextFocusableIndex(1, 1, [true, true, false], false)).toBe(1)
  })

  it('순환하면 반대편 끝으로 이어진다', () => {
    expect(nextFocusableIndex(2, 1, allFocusable, true)).toBe(0)
    expect(nextFocusableIndex(0, -1, allFocusable, true)).toBe(2)
    expect(nextFocusableIndex(2, 1, [false, true, true], true)).toBe(1)
  })

  it('포커스할 항목이 하나도 없으면 제자리에 둔다', () => {
    expect(nextFocusableIndex(1, 1, [false, false, false], true)).toBe(1)
  })
})

describe('resolveTabStop', () => {
  it('포커스가 그룹 안에 있으면 그 항목이 tab stop이다', () => {
    expect(resolveTabStop([true, true, true], 2, 0)).toBe(2)
  })

  it('포커스가 밖에 있으면 기준 항목이 tab stop이다', () => {
    expect(resolveTabStop([true, true, true], -1, 1)).toBe(1)
  })

  it('포커스된 항목이 비활성이면 기준 항목으로 넘어간다', () => {
    expect(resolveTabStop([true, true, false], 2, 0)).toBe(0)
  })

  it('기준 항목도 못 쓰면 첫 포커스 가능 항목이다', () => {
    expect(resolveTabStop([false, true, true], -1, 0)).toBe(1)
    expect(resolveTabStop([false, true, true], -1, -1)).toBe(1)
  })

  it('포커스 가능한 항목이 없으면 -1이다', () => {
    expect(resolveTabStop([false, false], -1, 0)).toBe(-1)
    expect(resolveTabStop([], -1, -1)).toBe(-1)
  })
})

describe('targetIndexForKey', () => {
  const base: Parameters<typeof targetIndexForKey>[1] = {
    orientation: 'horizontal',
    wrap: false,
    focusable: [false, true, true, true, false],
    tabStop: 2,
  }

  it('Home과 End는 첫 항목과 마지막 항목으로 가되 비활성 항목은 건너뛴다', () => {
    expect(targetIndexForKey('Home', base)).toBe(1)
    expect(targetIndexForKey('End', base)).toBe(3)
  })

  it('방향키는 tab stop에서 출발한다', () => {
    expect(targetIndexForKey('ArrowRight', base)).toBe(3)
    expect(targetIndexForKey('ArrowLeft', base)).toBe(1)
  })

  it('방향 축에 맞지 않는 키는 undefined다', () => {
    expect(targetIndexForKey('ArrowDown', base)).toBeUndefined()
    expect(targetIndexForKey('a', base)).toBeUndefined()
  })

  it('세로 방향이면 상하 화살표를 따른다', () => {
    expect(targetIndexForKey('ArrowDown', { ...base, orientation: 'vertical' })).toBe(3)
  })

  it('순환 옵션이 켜지면 끝에서 반대편으로 이어진다', () => {
    expect(targetIndexForKey('ArrowRight', { ...base, wrap: true, tabStop: 3 })).toBe(1)
  })
})
