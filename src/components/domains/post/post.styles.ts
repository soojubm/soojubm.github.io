import { css } from 'lit'

import {
  hoverSurfaceActiveStyles,
  hoverSurfaceLayerStyles,
  hoverSurfaceStyles,
} from '@/stylesheets/shared.styles'

/** post 계열이 공유하는 링크 표면. 글 카드 전체가 하나의 링크가 되므로 색은 흐르는 값을 따른다. */
export const postLinkStyles = css`
  .link {
    display: flex;
    border-radius: var(--border-radius);
    color: inherit;
    ${hoverSurfaceStyles};
  }

  .link::before {
    ${hoverSurfaceLayerStyles};
  }

  a.link:hover {
    ${hoverSurfaceActiveStyles};
  }

  a.link:focus-visible {
    outline: var(--interaction-focus-outline);
    outline-offset: calc(var(--border-width) * -1);
  }
`
