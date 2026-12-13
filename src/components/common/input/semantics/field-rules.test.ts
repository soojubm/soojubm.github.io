import { describe, expect, it } from 'vitest'

import { getFieldError } from '@/components/common/input/semantics/field-rules'

const base = { required: false }

describe('getFieldError', () => {
  it('비어 있으면 필수일 때만 오류다', () => {
    expect(getFieldError('', { required: true })).toBe('필수 입력 항목입니다.')
    expect(getFieldError('', base)).toBe('')
  })

  it('비어 있으면 다른 규칙은 보지 않는다', () => {
    expect(getFieldError('', { ...base, type: 'email', minLength: 5 })).toBe('')
  })

  it('이메일·URL 형식을 본다', () => {
    expect(getFieldError('a@b', { ...base, type: 'email' })).toBe(
      '올바른 이메일 형식으로 입력하세요.',
    )
    expect(getFieldError('a@b.co', { ...base, type: 'email' })).toBe('')
    expect(getFieldError('not a url', { ...base, type: 'url' })).toBe(
      '올바른 URL 형식으로 입력하세요.',
    )
    expect(getFieldError('https://a.co', { ...base, type: 'url' })).toBe('')
  })

  it('글자 수 범위를 본다', () => {
    expect(getFieldError('abc', { ...base, minLength: 4 })).toBe('4자 이상 입력하세요.')
    expect(getFieldError('abcd', { ...base, minLength: 4 })).toBe('')
    expect(getFieldError('abcde', { ...base, maxLength: 4 })).toBe('4자 이하로 입력하세요.')
    expect(getFieldError('abcd', { ...base, maxLength: 4 })).toBe('')
  })

  it('pattern은 값 전체가 맞아야 하고, 깨진 정규식은 통과시킨다', () => {
    expect(getFieldError('ab1', { ...base, pattern: '[a-z]+' })).toBe(
      '요구하는 형식에 맞게 입력하세요.',
    )
    expect(getFieldError('abc', { ...base, pattern: '[a-z]+' })).toBe('')
    expect(getFieldError('abc', { ...base, pattern: '[' })).toBe('')
  })

  it('숫자 범위를 본다', () => {
    expect(getFieldError('x', { ...base, min: 1 })).toBe('올바른 값을 입력하세요.')
    expect(getFieldError('0', { ...base, min: 1 })).toBe('1 이상으로 입력하세요.')
    expect(getFieldError('11', { ...base, max: 10 })).toBe('10 이하로 입력하세요.')
    expect(getFieldError('5', { ...base, min: 1, max: 10 })).toBe('')
  })

  it('먼저 어긋난 규칙의 문구를 돌려준다', () => {
    expect(getFieldError('a', { ...base, type: 'email', minLength: 5 })).toBe(
      '올바른 이메일 형식으로 입력하세요.',
    )
  })

  it('규칙을 모두 통과하면 소비자의 validator가 마지막으로 판정한다', () => {
    const validator = (value: string) => (value === 'taken' ? '이미 쓰는 값입니다.' : undefined)
    expect(getFieldError('taken', { ...base, validator })).toBe('이미 쓰는 값입니다.')
    expect(getFieldError('free', { ...base, validator })).toBe('')
  })
})
