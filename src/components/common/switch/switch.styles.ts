import { css } from 'lit'

import { disabledStyles, focusRingStyles } from '@/stylesheets/shared.styles'

/** 스위치 모양 토큰의 기본값. 사용하는 쪽이 토큰을 둘 선택자 안에 펼친다. */
export const switchTokenStyles = css`
  --switch-width: var(--size-32);
  --switch-height: var(--size-16);
  --switch-border-radius: var(--border-radius);
  --switch-background-color: var(--background-subtle-color);
  --switch-thumb-size: var(--switch-height);
  --switch-thumb-border: var(--border);
  --switch-thumb-background-color: var(--background-base-color);
`

/** 스위치 트랙의 모양. 입력 없이 모양만 담으므로 사용하는 쪽이 트랙 선택자 안에 펼친다. */
export const switchTrackStyles = css`
  display: block;
  width: var(--switch-width);
  height: var(--switch-height);
  border-radius: var(--switch-border-radius);
  box-sizing: border-box;
  background: var(--switch-background-color);
  transition: all var(--transition-duration) var(--transition-easing);
`

/** 스위치 썸의 모양. 기준 상자의 왼쪽 위에 놓이므로 기준 상자는 사용하는 쪽이 정한다. */
export const switchThumbStyles = css`
  content: '';
  display: block;
  width: var(--switch-thumb-size);
  height: var(--switch-thumb-size);
  border: var(--switch-thumb-border);
  border-radius: var(--switch-border-radius);
  box-sizing: border-box;
  background: var(--switch-thumb-background-color);
  position: absolute;
  left: 0;
  top: 0;
  transition: transform var(--transition-duration) var(--transition-easing);
`

/** 켜진 스위치. 트랙을 선택색으로 채우고 썸(::after)을 끝으로 옮긴다. 사용하는 쪽이 켜진 상태의 선택자 안에 펼친다. */
export const switchCheckedStyles = css`
  --switch-background-color: var(--interaction-selected-foreground-color);

  &::after {
    /* 이동 거리는 트랙 너비에서 썸 크기를 뺀 값이다. */
    transform: translateX(calc(var(--switch-width) - var(--switch-thumb-size)));
  }
`

export const switchStyles = css`
  :host {
    ${switchTokenStyles}
    display: block;
    height: var(--switch-height);
    position: relative;
  }

  input:focus-visible + label:before {
    ${focusRingStyles};
  }

  input {
    opacity: 0;
    position: absolute;
    inset: calc(var(--space-2) * -1);
    inline-size: 100%;

    &:checked + label {
      ${switchCheckedStyles}
    }

    &:disabled + label {
      ${disabledStyles};
    }
  }

  label {
    display: flex;
    gap: var(--space-2);
    line-height: var(--switch-height);
    cursor: pointer;

    &:before {
      content: '';
      ${switchTrackStyles}
    }

    &:after {
      ${switchThumbStyles}
    }
  }
`
