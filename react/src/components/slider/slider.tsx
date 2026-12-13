import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from 'react'

import { sliderInputStyles, sliderLabelStyles, sliderStyles } from './slider.css'

export interface SliderProps {
  name?: string
  /** 정하면 값을 바깥이 쥔다. */
  value?: number
  defaultValue?: number
  min?: number
  max?: number
  step?: number
  /** 값 뒤에 붙는 단위. 화면 표시와 `aria-valuetext`가 같은 문구를 쓴다. */
  unit?: string
  disabled?: boolean
  /** 옮길 때마다 알린다. */
  onInput?: (detail: { value: number }) => void
  /** 손을 떼거나 키로 값을 확정할 때 알린다. */
  onChange?: (detail: { value: number }) => void
  /** 슬라이더의 이름이 되는 라벨. */
  children?: ReactNode
}

// 값에 천 단위 구분을 넣고 단위를 붙인다. 화면 표시와 aria-valuetext가 같은 문구를 쓴다.
const formatSliderValue = (value: number, unit: string) => `${value.toLocaleString()}${unit}`

export function Slider({
  name,
  value: controlledValue,
  defaultValue = 0,
  min = 0,
  max = 100,
  step = 1,
  unit = '',
  disabled = false,
  onInput,
  onChange,
  children,
}: SliderProps) {
  const id = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const [innerValue, setInnerValue] = useState(defaultValue)
  const value = controlledValue ?? innerValue
  const latest = useRef({ onChange })
  latest.current = { onChange }

  // 네이티브 change(확정)는 React의 onChange(입력마다)와 달라 직접 듣는다.
  useEffect(() => {
    const input = inputRef.current
    if (!input) return

    const handleChange = () => latest.current.onChange?.({ value: Number(input.value) })
    input.addEventListener('change', handleChange)
    return () => input.removeEventListener('change', handleChange)
  }, [])

  const range = max - min
  const progress = range > 0 ? (value - min) / range : 0
  const valueText = formatSliderValue(value, unit)

  return (
    <div className={sliderStyles}>
      <label htmlFor={id} className={sliderLabelStyles}>
        {children}
      </label>
      <output htmlFor={id} aria-hidden="true">
        {valueText}
      </output>
      <input
        ref={inputRef}
        id={id}
        name={name}
        type="range"
        aria-valuetext={valueText}
        className={sliderInputStyles}
        style={{ '--slider-progress': String(progress) } as CSSProperties}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        value={value}
        onChange={event => {
          const next = Number(event.target.value)
          if (controlledValue === undefined) setInnerValue(next)
          onInput?.({ value: next })
        }}
      />
    </div>
  )
}
