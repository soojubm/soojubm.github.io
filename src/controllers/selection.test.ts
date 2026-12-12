import { describe, expect, it } from 'vitest'

import { MultipleSelection } from '@/controllers/multiple-selection'
import { SingleSelection } from '@/controllers/single-selection'

const createSingle = (initial = '') => {
  const state = { value: initial }
  const selection = new SingleSelection({
    getValue: () => state.value,
    setValue: value => (state.value = value),
  })
  return { state, selection }
}

const createMultiple = (
  initial: string[],
  options: { value: string; disabled?: boolean; selectAll?: boolean }[],
) => {
  const state = { values: initial }
  const selection = new MultipleSelection({
    getValues: () => state.values,
    setValues: values => (state.values = values),
    getOptions: () => options,
  })
  return { state, selection }
}

describe('SingleSelection', () => {
  it('선택하면 그 항목 하나만 값이 된다', () => {
    const { state, selection } = createSingle('a')

    selection.select({ value: 'b' })

    expect(state.value).toBe('b')
    expect(selection.isOptionSelected({ value: 'b' })).toBe(true)
    expect(selection.isOptionSelected({ value: 'a' })).toBe(false)
  })

  it('선택 해제하면 값이 빈다', () => {
    const { state, selection } = createSingle('a')

    selection.setSelected({ value: 'a' }, false)

    expect(state.value).toBe('')
    expect(selection.isEmpty()).toBe(true)
  })
})

describe('MultipleSelection', () => {
  const options = [
    { value: 'all', selectAll: true },
    { value: 'a' },
    { value: 'b' },
    { value: 'c' },
  ]

  it('select는 선택을 켜고 끈다', () => {
    const { state, selection } = createMultiple([], options)

    selection.select({ value: 'a' })
    expect(state.values).toEqual(['a'])

    selection.select({ value: 'a' })
    expect(state.values).toEqual([])
  })

  it('같은 값을 두 번 켜도 중복되지 않는다', () => {
    const { state, selection } = createMultiple(['a'], options)

    selection.setSelected({ value: 'a' }, true)

    expect(state.values).toEqual(['a'])
  })

  it('전체 선택은 고를 수 있는 항목을 모두 켠다', () => {
    const { state, selection } = createMultiple(['a'], options)

    selection.select({ value: 'all', selectAll: true })

    expect(state.values).toEqual(['a', 'b', 'c'])
    expect(selection.isAllSelected()).toBe(true)
    expect(selection.isOptionSelected({ value: 'all', selectAll: true })).toBe(true)
  })

  it('전체 선택은 disabled 항목과 목록 밖의 값을 건드리지 않는다', () => {
    const withDisabled = [
      { value: 'all', selectAll: true },
      { value: 'a' },
      { value: 'b', disabled: true },
    ]
    const { state, selection } = createMultiple(['b', 'outside'], withDisabled)

    selection.toggleAll()
    expect(state.values).toEqual(['b', 'outside', 'a'])

    selection.toggleAll()
    expect(state.values).toEqual(['b', 'outside'])
  })

  it('일부만 골랐으면 부분 선택이고, toggleAll은 전부 선택한다', () => {
    const { state, selection } = createMultiple(['a'], options)

    expect(selection.isPartiallySelected()).toBe(true)
    expect(selection.isAllSelected()).toBe(false)

    selection.toggleAll()
    expect(state.values).toEqual(['a', 'b', 'c'])
    expect(selection.isPartiallySelected()).toBe(false)
  })

  it('고를 수 있는 항목이 없으면 전체 선택도 부분 선택도 아니다', () => {
    const { selection } = createMultiple([], [{ value: 'all', selectAll: true }])

    expect(selection.isAllSelected()).toBe(false)
    expect(selection.isPartiallySelected()).toBe(false)
    expect(selection.isEmpty()).toBe(true)
  })
})
