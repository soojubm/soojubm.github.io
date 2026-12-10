import { css, unsafeCSS } from 'lit'

import type { RadioSize } from '@/components/common/radio/radio'

import { surfaceBaseStyles } from '@/components/common/surface/surface.styles'
import { disabledStyles, focusRingStyles } from '@/stylesheets/shared.styles'
import { buildAttributeRules, type AttributeTokens } from '@/utils'

const radioSizeTokens: AttributeTokens<Exclude<RadioSize, 'medium'>> = {
  large: { '--radio-width': 'var(--size-24)', '--radio-height': 'var(--size-24)' },
}

export const radioStyles = css`
  :host {
    --radio-width: var(--size-16);
    --radio-height: var(--size-16);
    --radio-border: var(--border);
    --radio-border-radius: var(--border-radius-full);
    --radio-background-color: var(--background-base-color);
  }

  label {
    display: flex;
    align-items: center;
    gap: var(--space-2);
  }

  label > .indicator {
    display: inline-flex;
    align-items: center;
    cursor: pointer;
    position: relative;
    user-select: none;
    width: var(--radio-width);
    height: var(--radio-height);
    border: var(--radio-border);
    box-sizing: border-box;
    border-radius: var(--radio-border-radius);
    background: var(--radio-background-color);
  }

  input[type='radio']:checked + label > .indicator {
    --radio-background-color: var(--interaction-selected-foreground-color);
    --radio-border: var(--border-selected);
    animation: radiomark var(--transition-duration) ease-out;
    box-shadow: 0 0 0 calc(var(--radio-width) / 4) var(--background-base-color) inset;
  }

  input:focus-visible + label > .indicator {
    ${focusRingStyles};
  }

  input:disabled + label {
    ${disabledStyles};
  }

  ${unsafeCSS(buildAttributeRules('size', radioSizeTokens))}

  /* 선택하면 면 전체가 선택색으로 찼다가 안쪽 링이 자라 점으로 줄어든다. 끝 값은 선택된 규칙의 box-shadow를 그대로 쓴다. */
  @keyframes radiomark {
    from {
      box-shadow: 0 0 0 0 var(--background-base-color) inset;
    }
  }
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
