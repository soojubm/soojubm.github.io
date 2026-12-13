import { useContext, useRef, useState } from 'react'

import { FieldContext } from '../components/form/form-context'

export interface ValidationChange {
  valid: boolean
  validationText: string
}

interface FieldValidityOptions {
  /** 지금 값의 오류 문구. 통과하면 빈 문자열. */
  getError: () => string
  onValidationChange?: (detail: ValidationChange) => void
}

/**
 * 규칙 검증 결과를 갖고, 오류 문구가 바뀔 때만 알리는 훅.
 * validate()는 제출 같은 시점에 부르고, 오류가 표시된 뒤에는 revalidate()로 고치는 즉시 거둔다.
 */
export function useFieldValidity(options: FieldValidityOptions) {
  const field = useContext(FieldContext)
  const [validityText, setValidityText] = useState('')
  const current = useRef('')
  // validate가 불리는 시점의 최신 값을 읽도록 매 렌더마다 갱신한다.
  const latest = useRef({ options, field })
  latest.current = { options, field }

  const validate = () => {
    const nextText = latest.current.options.getError()
    if (nextText === current.current) return !nextText

    current.current = nextText
    setValidityText(nextText)
    latest.current.options.onValidationChange?.({ valid: !nextText, validationText: nextText })
    latest.current.field?.reportValidation(nextText)
    return !nextText
  }

  const revalidate = () => {
    if (current.current) validate()
  }

  return { validityText, hasError: () => Boolean(current.current), validate, revalidate }
}
