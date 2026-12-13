import { useRef, type FormEvent, type FormHTMLAttributes } from 'react'

import { Button } from '../button'
import { FormContext, type FormControlRegistration, type FormValue } from './form-context'
import { formActionStyles, formStyles } from './form.css'

export interface FormProps extends Omit<FormHTMLAttributes<HTMLFormElement>, 'onSubmit'> {
  primaryAction?: { label: string; disabled?: boolean }
  onSubmit?: (detail: { values: Record<string, FormValue> }) => void
}

export function Form({ primaryAction, onSubmit, className, children, ...rest }: FormProps) {
  const controls = useRef(new Set<() => FormControlRegistration>())

  const registry = {
    register: (read: () => FormControlRegistration) => {
      controls.current.add(read)
      return () => {
        controls.current.delete(read)
      }
    },
  }

  // 마운트 순서가 아니라 화면 순서로 읽는다. 나중에 생긴 컨트롤도 제자리에 놓인다.
  const readControls = () =>
    [...controls.current]
      .map(read => read())
      .filter(control => !control.disabled)
      .sort((a, b) => {
        const [first, second] = [a.element(), b.element()]
        if (!first || !second) return 0
        return first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
      })

  // 오류를 한꺼번에 보여 주려고 첫 실패에서 멈추지 않고 모든 필드를 검증한다.
  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const enabled = readControls()
    const invalid = enabled.filter(control => control.validate() === false)
    if (invalid.length > 0) {
      invalid[0].focus()
      return
    }

    const named = enabled.filter(control => control.name)
    const values = Object.fromEntries(
      named.map(control => [control.name, control.getValue()]),
    ) as Record<string, FormValue>
    onSubmit?.({ values })
  }

  return (
    // 검증은 브라우저가 아니라 컨트롤이 직접 판정하므로 네이티브 검증은 끈다.
    <form
      {...rest}
      noValidate
      className={[formStyles, className].filter(Boolean).join(' ')}
      onSubmit={handleFormSubmit}
    >
      <FormContext value={registry}>{children}</FormContext>
      {primaryAction && (
        <div className={formActionStyles}>
          <Button
            variant="primary"
            size="large"
            type="submit"
            fullWidth
            disabled={primaryAction.disabled}
          >
            {primaryAction.label}
          </Button>
        </div>
      )}
    </form>
  )
}
