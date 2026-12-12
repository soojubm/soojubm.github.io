import { css } from 'lit'

import { sliderInputStyles, sliderTokenStyles } from '@/components/common/slider/slider.styles'

export const rangeSliderStyles = css`
  :host {
    ${sliderTokenStyles}
    display: block;
  }

  [role='group'] {
    display: grid;
    grid-template-columns: 1fr auto;
    align-items: center;
  }

  .control {
    grid-column: 1 / -1;
    display: grid;
    align-items: center;
  }

  .track {
    grid-area: 1 / 1;
    /* 손잡이 중심이 양 끝에서 손잡이 상자 반 개만큼 안쪽이라 트랙도 그만큼 줄인다. */
    margin-inline: calc(var(--slider-thumb-hit-size) / 2);
    height: var(--slider-track-height);
    border-radius: var(--border-radius);
    background: linear-gradient(
      to right,
      var(--slider-track-background-color) calc(var(--range-slider-start) * 100%),
      var(--slider-fill-background-color) calc(var(--range-slider-start) * 100%),
      var(--slider-fill-background-color) calc(var(--range-slider-end) * 100%),
      var(--slider-track-background-color) calc(var(--range-slider-end) * 100%)
    );
  }

  input {
    ${sliderInputStyles}
    grid-area: 1 / 1;
    /* 두 입력이 겹쳐 있어 입력 자체는 클릭을 통과시키고 손잡이만 받는다. */
    pointer-events: none;

    &::-webkit-slider-runnable-track {
      height: var(--slider-track-height);
      background: transparent;
    }

    &::-moz-range-track {
      height: var(--slider-track-height);
      background: transparent;
    }

    &::-webkit-slider-thumb {
      pointer-events: auto;
    }

    &::-moz-range-thumb {
      pointer-events: auto;
    }
  }
`
