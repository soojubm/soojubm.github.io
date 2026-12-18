import { Text } from '../text'
import {
  progressRingCircleStyles,
  progressRingLayerStyles,
  progressRingStyles,
  progressRingSvgStyles,
  progressRingTrackStyles,
  progressRingValueStyles,
} from './chart.css'
import { cx } from '../../styles/cx'

export interface ChartProgressRingProps {
  /** 0–100 사이 퍼센트 */
  value?: number
}

// 값은 가운데 글자로도 보이고 의미는 옆 라벨이 맡으므로 보조 기술에는 드러내지 않는다.
export function ChartProgressRing({ value = 0 }: ChartProgressRingProps) {
  return (
    <div aria-hidden="true" className={progressRingStyles}>
      <svg viewBox="0 0 36 36" className={progressRingSvgStyles}>
        <circle
          className={cx(progressRingCircleStyles, progressRingTrackStyles)}
          cx="18"
          cy="18"
          r="15.9155"
        />
        <circle
          className={cx(progressRingCircleStyles, progressRingValueStyles)}
          cx="18"
          cy="18"
          r="15.9155"
          style={{ strokeDashoffset: 100 - value }}
        />
      </svg>
      <span className={progressRingLayerStyles}>
        <Text>{value}%</Text>
      </span>
    </div>
  )
}
