import { emit } from '@/utils'

const REQUIRED_TEXT = '필수 선택 항목입니다.'

interface RequiredValidationOptions {
  isRequired: () => boolean
  isEmpty: () => boolean
  /** 오류 문구. 정하지 않으면 필수 선택 문구를 쓴다. */
  text?: string
  /** 호스트가 오류 문구를 직접 그릴 때 문구가 바뀐 시점에 받는다. */
  onChange?: (validityText: string) => void
}

/**
 * 필수 선택 컨트롤이 비어 있으면 validate()가 오류를 알리는 클래스.
 * 오류가 표시된 뒤에는 revalidate()로 다시 검증해 고치는 즉시 오류를 거둔다.
 * 오류 문구는 감싼 fff-form-field가 validation-change를 받아 보여 준다.
 */
export class RequiredValidation {
  private validityText = ''

  constructor(private host: EventTarget, private options: RequiredValidationOptions) {}

  validate() {
    const isInvalid = this.options.isRequired() && this.options.isEmpty()
    const validityText = isInvalid ? this.options.text ?? REQUIRED_TEXT : ''
    if (validityText === this.validityText) return !validityText

    this.validityText = validityText
    this.options.onChange?.(validityText)
    emit(this.host, 'validation-change', { valid: !validityText, validationText: validityText })
    return !validityText
  }

  revalidate() {
    if (this.validityText) this.validate()
  }
}
