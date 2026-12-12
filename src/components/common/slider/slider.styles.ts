import { css } from 'lit'

import { disabledStyles, focusRingStyles } from '@/stylesheets/shared.styles'

/** 슬라이더 모양 토큰의 기본값. :host 안에 펼친다. */
export const sliderTokenStyles = css`
  --slider-track-height: var(--space-2);
  --slider-thumb-size: var(--size-16);
  --slider-thumb-hit-size: var(--size-32);
  --slider-track-background-color: var(--background-subtle-color);
  --slider-fill-background-color: var(--interaction-selected-foreground-color);
  --slider-thumb-background-color: var(--background-base-color);
`

/**
 * 손잡이는 선택 범위 크기의 상자로 두고, 보이는 원은 투명한 테두리로 줄여 안쪽에만 그린다.
 * 윤곽선은 테두리가 투명이라 안쪽 inset 그림자로 그린다.
 */
const sliderThumbStyles = css`
  width: var(--slider-thumb-hit-size);
  height: var(--slider-thumb-hit-size);
  border: calc((var(--slider-thumb-hit-size) - var(--slider-thumb-size)) / 2) solid transparent;
  border-radius: var(--border-radius-full);
  box-sizing: border-box;
  background: var(--slider-thumb-background-color);
  background-clip: padding-box;
  box-shadow: inset 0 0 0 var(--border-width) var(--border-base-color);
`

/** 네이티브 range 입력의 손잡이·포커스·비활성. 트랙은 사용하는 쪽이 정한다. input 선택자 안에 펼친다. */
export const sliderInputStyles = css`
  appearance: none;
  width: 100%;
  height: var(--slider-thumb-hit-size);
  margin: 0;
  background: transparent;
  cursor: pointer;

  &:disabled {
    ${disabledStyles};
  }

  &::-webkit-slider-thumb {
    ${sliderThumbStyles}
    appearance: none;
    margin-top: calc((var(--slider-track-height) - var(--slider-thumb-hit-size)) / 2);
  }

  &::-moz-range-thumb {
    ${sliderThumbStyles}
  }

  &:focus-visible {
    outline: none;
  }

  &:focus-visible::-webkit-slider-thumb {
    ${focusRingStyles};
  }

  &:focus-visible::-moz-range-thumb {
    ${focusRingStyles};
  }
`

export const sliderStyles = css`
  :host {
    ${sliderTokenStyles}
    display: grid;
    grid-template-columns: 1fr auto;
    align-items: center;
  }

  label {
    cursor: pointer;
  }

  input {
    grid-column: 1 / -1;
  }

  input {
    ${sliderInputStyles}

    /* 손잡이 중심은 양 끝에서 손잡이 상자 반 개만큼 안쪽이라 채움 길이도 그만큼 보정한다. */
    --slider-fill-end: calc(
      var(--slider-thumb-hit-size) / 2 +
        (100% - var(--slider-thumb-hit-size)) * var(--slider-progress)
    );

    &::-webkit-slider-runnable-track {
      height: var(--slider-track-height);
      border-radius: var(--border-radius);
      background: linear-gradient(
        to right,
        var(--slider-fill-background-color) var(--slider-fill-end),
        var(--slider-track-background-color) var(--slider-fill-end)
      );
    }

    &::-moz-range-track {
      height: var(--slider-track-height);
      border-radius: var(--border-radius);
      background: var(--slider-track-background-color);
    }

    &::-moz-range-progress {
      height: var(--slider-track-height);
      border-radius: var(--border-radius);
      background: var(--slider-fill-background-color);
    }
  }
`
