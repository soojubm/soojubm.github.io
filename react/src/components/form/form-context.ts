import { createContext, useContext, useEffect, useRef } from 'react'

export type FormValue = string | string[] | boolean

export interface FormControlRegistration {
  name?: string
  disabled: boolean
  validate(): boolean
  getValue(): FormValue | undefined
  focus(): void
  /** 문서 순서를 가리는 기준 요소. */
  element(): Element | null
}

interface FormContextValue {
  register(read: () => FormControlRegistration): () => void
}

/** 폼이 값을 모으고 검증할 컨트롤을 등록받는 창구. 폼 밖이면 null이다. */
export const FormContext = createContext<FormContextValue | null>(null)

/** 필드가 라벨·설명·검증 문구를 감싼 컨트롤에 전하는 값. 필드 밖이면 null이다. */
export interface FieldContextValue {
  label: string
  ariaDescription: string
  invalid: boolean
  reportValidation(text: string): void
}

export const FieldContext = createContext<FieldContextValue | null>(null)

// 렌더마다 최신 값을 읽는 getter를 등록하므로, 컨트롤은 값이 바뀌어도 다시 등록하지 않는다.
export function useFormControl(read: () => FormControlRegistration) {
  const form = useContext(FormContext)
  const latest = useRef(read)
  latest.current = read

  useEffect(() => form?.register(() => latest.current()), [form])
}
