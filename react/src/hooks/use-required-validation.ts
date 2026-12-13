import { useRef } from 'react'

// Lit의 RequiredValidation 문구와 같다.
const REQUIRED_TEXT = '필수 선택 항목입니다.'

export interface ValidationChange {
  valid: boolean
  validationText: string
}

interface RequiredValidationOptions {
  required: boolean
  isEmpty: () => boolean
  onValidationChange?: (detail: ValidationChange) => void
}

/**
 * 필수 선택 컨트롤이 비어 있으면 validate()가 오류를 알리고, 오류가 표시된 뒤에는 revalidate()가 고치는 즉시 거둔다.
 * 오류 문구가 바뀔 때만 onValidationChange로 알린다.
 */
export function useRequiredValidation(options: RequiredValidationOptions) {
  const validityText = useRef('')
  // validate가 호출되는 시점의 최신 값을 읽도록 매 렌더마다 갱신한다.
  const latest = useRef(options)
  latest.current = options

  const validate = () => {
    const { required, isEmpty, onValidationChange } = latest.current
    const nextText = required && isEmpty() ? REQUIRED_TEXT : ''
    if (nextText === validityText.current) return !nextText

    validityText.current = nextText
    onValidationChange?.({ valid: !nextText, validationText: nextText })
    return !nextText
  }

  const revalidate = () => {
    if (validityText.current) validate()
  }

  return { validate, revalidate }
}
