import { useImperativeHandle, useRef, useState, type ReactNode, type Ref } from 'react'

import { MultipleSelection } from '../../../../src/controllers/multiple-selection'
import { useRequiredValidation, type ValidationChange } from '../../hooks/use-required-validation'
import { Checkbox, CheckboxGroup, type CheckboxOption } from '../checkbox'
import { FieldContext, FormContext, useFormControl } from '../form/form-context'
import { FieldValidation } from '../input/field-parts'
import { Surface } from '../surface'
import { termsAgreementStyles } from './terms-agreement.css'

export type TermsOption = CheckboxOption & { required?: boolean }

export interface TermsAgreementHandle {
  /** 필수 약관 중 동의하지 않은 것이 있으면 오류를 알리고 false를 돌려준다. */
  validate(): boolean
}

export interface TermsAgreementProps {
  options: TermsOption[]
  /** 제어할 때 쓴다. 정하지 않으면 스스로 선택을 갖는다. */
  values?: string[]
  defaultValues?: string[]
  name?: string
  onChange?: (detail: { values: string[] }) => void
  onValidationChange?: (detail: ValidationChange) => void
  ref?: Ref<TermsAgreementHandle>
  /** 모두 동의 체크박스의 문구. */
  children?: ReactNode
}

export function TermsAgreement({
  options,
  values: controlledValues,
  defaultValues = [],
  name,
  onChange,
  onValidationChange,
  ref,
  children = '모두 동의합니다.',
}: TermsAgreementProps) {
  const [ownValues, setOwnValues] = useState(defaultValues)
  const values = controlledValues ?? ownValues
  // 눌린 직후 렌더 전에 revalidate가 부르는 isEmpty가 최신 선택을 보도록 따로 쥔다.
  const latestValues = useRef(values)
  latestValues.current = values

  const validation = useRequiredValidation({
    required: options.some(option => option.required),
    isEmpty: () =>
      options.some(option => option.required && !latestValues.current.includes(option.value)),
    text: '필수 약관에 모두 동의해 주세요.',
    onValidationChange,
  })

  useImperativeHandle(ref, () => ({ validate: validation.validate }))

  const rootRef = useRef<HTMLDivElement>(null)
  useFormControl(() => ({
    name,
    disabled: false,
    validate: validation.validate,
    getValue: () => latestValues.current,
    focus: () => rootRef.current?.querySelector('input')?.focus(),
    element: () => rootRef.current,
  }))

  const commit = (nextValues: string[]) => {
    latestValues.current = nextValues
    setOwnValues(nextValues)
    validation.revalidate()
    onChange?.({ values: nextValues })
  }

  const selection = new MultipleSelection({
    getValues: () => values,
    setValues: commit,
    getOptions: () => options,
  })

  return (
    <div ref={rootRef} className={termsAgreementStyles}>
      {/* 안쪽 체크박스는 폼에 따로 잡히지 않고, 이 컴포넌트가 하나로 등록한다. */}
      <FormContext value={null}>
        <FieldContext value={null}>
          <Surface variant="elevated">
            <Checkbox
              size="large"
              checked={selection.isAllSelected()}
              indeterminate={selection.isPartiallySelected()}
              onChange={() => selection.toggleAll()}
            >
              {children}
            </Checkbox>
          </Surface>

          <CheckboxGroup
            name={name}
            size="large"
            options={options}
            values={values}
            onChange={detail => commit(detail.values)}
          />
        </FieldContext>
      </FormContext>
      {validation.validityText && <FieldValidation>{validation.validityText}</FieldValidation>}
    </div>
  )
}
