import { cx } from '../../styles/cx'
import { Text } from '../text'
import {
  spinnerIndicatorStyles,
  spinnerLabelStyles,
  spinnerStyles,
  spinnerVariantStyles,
} from './spinner.css'

export interface SpinnerProps {
  variant?: 'element' | 'section'
  /** 보조 기술에 읽히는 이름. section에서는 화면에도 보인다. */
  label?: string
}

export function Spinner({ variant = 'element', label = '로딩 중' }: SpinnerProps) {
  return (
    <span className={cx(spinnerStyles, spinnerVariantStyles[variant])}>
      <span role="status" aria-label={label} className={spinnerIndicatorStyles} />
      {variant === 'section' && (
        <span aria-hidden="true" className={spinnerLabelStyles}>
          <Text>{label}</Text>
        </span>
      )}
    </span>
  )
}
