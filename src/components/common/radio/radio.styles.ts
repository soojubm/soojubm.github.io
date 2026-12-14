import { css, unsafeCSS } from 'lit'

import type { RadioSize } from '@/components/common/radio/radio'

import { surfaceBaseStyles } from '@/components/common/surface/surface.styles'
import { disabledStyles, focusRingStyles } from '@/stylesheets/shared.styles'
import { buildAttributeRules, type AttributeTokens } from '@/utils'

const radioSizeTokens: AttributeTokens<Exclude<RadioSize, 'medium'>> = {
  large: { '--radio-width': 'var(--size-24)', '--radio-height': 'var(--size-24)' },
}

/** 라디오 모양 토큰의 기본값. 사용하는 쪽이 토큰을 둘 선택자 안에 펼친다. */
export const radioTokenStyles = css`
  --radio-width: var(--size-16);
  --radio-height: var(--size-16);
  --radio-border: var(--border);
  --radio-border-radius: var(--border-radius-full);
  --radio-background-color: var(--background-base-color);
`

/** 라디오 원의 모양. 입력 없이 모양만 담으므로 사용하는 쪽이 원 선택자 안에 펼친다. */
export const radioIndicatorStyles = css`
  display: inline-flex;
  align-items: center;
  position: relative;
  width: var(--radio-width);
  height: var(--radio-height);
  border: var(--radio-border);
  box-sizing: border-box;
  border-radius: var(--radio-border-radius);
  background: var(--radio-background-color);
`

/** 선택된 원. 면 전체가 선택색으로 찼다가 안쪽 링이 자라 점으로 줄어든다. 사용하는 쪽이 선택 상태의 원 선택자 안에 펼친다. */
export const radioCheckedStyles = css`
  --radio-background-color: var(--interaction-selected-foreground-color);
  --radio-border: var(--border-selected);
  animation: radiomark var(--transition-duration) var(--transition-easing);
  box-shadow: 0 0 0 calc(var(--radio-width) / 4) var(--background-base-color) inset;
`

/** radioCheckedStyles의 애니메이션. 끝 값은 선택된 규칙의 box-shadow를 그대로 쓴다. */
export const radioKeyframes = css`
  @keyframes radiomark {
    from {
      box-shadow: 0 0 0 0 var(--background-base-color) inset;
    }
  }
`

export const radioStyles = css`
  :host {
    ${radioTokenStyles}
  }

  label {
    display: flex;
    align-items: center;
    gap: var(--space-2);
  }

  label > .indicator {
    cursor: pointer;
    user-select: none;
    ${radioIndicatorStyles}
  }

  input[type='radio']:checked + label > .indicator {
    ${radioCheckedStyles}
  }

  input:focus-visible + label > .indicator {
    ${focusRingStyles};
  }

  input:disabled + label {
    ${disabledStyles};
  }

  ${unsafeCSS(buildAttributeRules('size', radioSizeTokens))}

  ${radioKeyframes}
`

export const radioCardStyles = css`
  :host {
    display: block;
    --radio-card-background-color: var(--background-base-color);
    --radio-card-border: var(--border);
  }

  label {
    ${surfaceBaseStyles};
    --surface-border-radius: var(--border-radius-large);
    --surface-background-color: var(--radio-card-background-color);
    --surface-border: var(--radio-card-border);

    flex-direction: row;
    align-items: flex-start;
    gap: var(--space-3);
  }

  /* label이 align-items: flex-start라 슬롯 콘텐츠가 늘어나도 인디케이터가 첫 줄에 정렬되고 찌그러지지 않게 한다. */
  label > .indicator {
    flex-shrink: 0;
    margin-block-start: var(--space-1);
  }

  slot {
    display: flex;
    flex-direction: column;
    gap: var(--space-1);
  }

  input:not(:checked):not(:disabled) + label:hover {
    --radio-card-background-color: var(--interaction-hover-background-color);
  }

  input[type='radio']:checked + label {
    --radio-card-border: var(--border-selected);
    --radio-card-background-color: var(--interaction-selected-background-color);
  }

  input:focus-visible + label {
    ${focusRingStyles};
  }

  input:focus-visible + label > .indicator {
    outline: none;
  }
`
