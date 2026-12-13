// 입력 필드의 규칙 검증. DOM·Lit에 기대지 않는 순수 함수라 유닛 테스트와 다른 프레임워크가 그대로 쓴다.

export type InputType =
  | 'text'
  | 'search'
  | 'tel'
  | 'url'
  | 'email'
  | 'password'
  | 'number'
  | 'date'
  | 'time'
  | 'datetime-local'
  | 'month'
  | 'week'
  | 'color'
  | 'hidden'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const isUrl = (value: string) => {
  try {
    new URL(value)
    return true
  } catch {
    return false
  }
}

const matchesPattern = (value: string, pattern: string) => {
  try {
    return new RegExp(`^(?:${pattern})$`).test(value)
  } catch {
    return true
  }
}

export interface FieldRules {
  type?: InputType
  required: boolean
  minLength?: number
  maxLength?: number
  pattern?: string
  min?: number
  max?: number
  validator?: FieldValidator
}

/** 값을 받아 오류 문구를 돌려준다. 통과하면 빈 문자열이나 undefined. */
export type FieldValidator = (value: string) => string | undefined

// 브라우저 검증에 기대지 않고 필드가 규칙을 직접 판정한다. 먼저 어긋난 규칙의 문구를 돌려준다.
export const getFieldError = (value: string, rules: FieldRules) => {
  if (!value) return rules.required ? '필수 입력 항목입니다.' : ''

  const isInvalidEmail = rules.type === 'email' && !EMAIL_PATTERN.test(value)
  if (isInvalidEmail) return '올바른 이메일 형식으로 입력하세요.'
  if (rules.type === 'url' && !isUrl(value)) return '올바른 URL 형식으로 입력하세요.'

  const isTooShort = rules.minLength !== undefined && value.length < rules.minLength
  if (isTooShort) return `${rules.minLength}자 이상 입력하세요.`

  const isTooLong = rules.maxLength !== undefined && value.length > rules.maxLength
  if (isTooLong) return `${rules.maxLength}자 이하로 입력하세요.`

  const isPatternMismatch = rules.pattern && !matchesPattern(value, rules.pattern)
  if (isPatternMismatch) return '요구하는 형식에 맞게 입력하세요.'

  if (rules.min !== undefined || rules.max !== undefined) {
    const numeric = Number(value)
    if (Number.isNaN(numeric)) return '올바른 값을 입력하세요.'
    if (rules.min !== undefined && numeric < rules.min) return `${rules.min} 이상으로 입력하세요.`
    if (rules.max !== undefined && numeric > rules.max) return `${rules.max} 이하로 입력하세요.`
  }

  return rules.validator?.(value) ?? ''
}
