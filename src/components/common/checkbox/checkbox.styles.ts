import { css, unsafeCSS } from 'lit'

import type { CheckboxSize } from '@/components/common/checkbox/checkbox'

import { disabledStyles, focusRingStyles } from '@/stylesheets/shared.styles'
import { buildAttributeRules, type AttributeTokens } from '@/utils'

const checkboxSizeTokens: AttributeTokens<Exclude<CheckboxSize, 'medium'>> = {
  large: { '--checkbox-width': 'var(--size-24)', '--checkbox-height': 'var(--size-24)' },
}

/** 체크박스 모양 토큰의 기본값. 사용하는 쪽이 토큰을 둘 선택자 안에 펼친다. */
export const checkboxTokenStyles = css`
  --checkbox-width: var(--size-16);
  --checkbox-height: var(--size-16);
  --checkbox-border: var(--border);
  --checkbox-border-radius: var(--border-radius);
  --checkbox-background-color: var(--background-base-color);
`

/** 체크 상자와 체크 표시(::after)의 모양. 입력 없이 모양만 담으므로 사용하는 쪽이 상자 선택자 안에 펼친다. */
export const checkboxIndicatorStyles = css`
  display: inline-flex;
  align-items: center;
  position: relative;
  width: var(--checkbox-width);
  height: var(--checkbox-height);
  border: var(--checkbox-border);
  box-sizing: border-box;
  border-radius: var(--checkbox-border-radius);
  background: var(--checkbox-background-color);

  &::after {
    content: '';
    display: block;
    width: calc(var(--checkbox-width) * 0.375);
    height: calc(var(--checkbox-height) / 8);
    border-left: var(--border-width) solid;
    border-bottom: var(--border-width) solid;
    border-color: var(--interaction-selected-border-color);
    position: absolute;
    left: calc(var(--checkbox-width) / 4);
    top: calc(var(--checkbox-height) * 0.3125);
    transform: rotate(-50deg) scale(0);
  }
`

/** 선택된 상자. 체크 표시가 0에서 커진다. 사용하는 쪽이 선택 상태의 상자 선택자 안에 펼친다. */
export const checkboxCheckedStyles = css`
  --checkbox-border: var(--border-selected);

  &::after {
    transform: rotate(-50deg) scale(1);
    animation: checkmark var(--transition-duration) var(--transition-easing);
  }
`

/** checkboxCheckedStyles의 애니메이션. 끝 값은 선택된 규칙의 transform을 그대로 쓴다. */
export const checkboxKeyframes = css`
  @keyframes checkmark {
    from {
      transform: rotate(-50deg) scale(0);
    }
  }
`

export const checkboxStyles = css`
  :host {
    ${checkboxTokenStyles}
  }

  label {
    display: flex;
    align-items: center;
    height: var(--checkbox-height);
    gap: var(--space-2);
  }

  label > .indicator {
    cursor: pointer;
    user-select: none;
    ${checkboxIndicatorStyles}
  }

  /* 부분 선택의 막대는 체크 표시가 아니므로 선택 모양과 체크 애니메이션에서 뺀다. */
  input[type='checkbox']:checked:not(:indeterminate) + label > .indicator {
    ${checkboxCheckedStyles}
  }

  input:focus-visible + label > .indicator {
    ${focusRingStyles};
  }

  input[type='checkbox']:indeterminate + label > .indicator {
    --checkbox-border: var(--border-selected);
    --checkbox-background-color: var(--interaction-selected-background-color);
  }

  input[type='checkbox']:indeterminate + label > .indicator::after {
    display: block;
    width: calc(var(--checkbox-width) / 2);
    background: var(--interaction-selected-background-color);
    border: none;
    left: calc(var(--checkbox-width) / 4);
    top: 48%;
    transform: rotate(0deg);
  }

  input:disabled + label {
    ${disabledStyles};
  }

  ${unsafeCSS(buildAttributeRules('size', checkboxSizeTokens))}

  ${checkboxKeyframes}
`
