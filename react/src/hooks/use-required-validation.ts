import { useFieldValidity, type ValidationChange } from './use-field-validity'

export type { ValidationChange }

// Lit의 RequiredValidation 문구와 같다.
const REQUIRED_TEXT = '필수 선택 항목입니다.'

interface RequiredValidationOptions {
  required: boolean
  isEmpty: () => boolean
  onValidationChange?: (detail: ValidationChange) => void
}

/** 필수 선택 컨트롤이 비어 있으면 validate()가 오류를 알린다. */
export function useRequiredValidation({
  required,
  isEmpty,
  onValidationChange,
}: RequiredValidationOptions) {
  const { validate, revalidate } = useFieldValidity({
    getError: () => (required && isEmpty() ? REQUIRED_TEXT : ''),
    onValidationChange,
  })

  return { validate, revalidate }
}
