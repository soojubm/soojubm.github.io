import { css } from 'lit'

import { surfaceBaseStyles, surfaceBleedStyles } from '@/components/common/surface/surface.styles'
import { MEDIA } from '@/constants'
import { type AttributeTokens } from '@/utils'

export const exampleWidthTokens: AttributeTokens<'narrow'> = {
  narrow: { '--component-content-max-width': 'var(--layout-width-narrow)' },
}

export const componentContentFrameStyles = css`
  /* 프레임 안 콘텐츠는 폭이 들쭉날쭉하지 않도록 좁은 폭을 기본으로 두고, 넓어야 하는 시연만 full-width로 푼다. */
  :host {
    --component-content-max-width: calc(var(--size-80) * 6);
  }

  :host([full-width]) {
    --component-content-max-width: none;
  }

  ::slotted(*) {
    max-width: var(--component-content-max-width);
  }

  .component-content-frame {
    ${surfaceBaseStyles};
    --component-content-margin-inline: calc(var(--layout-padding-inline) * -1 + var(--space-4));
    --component-content-padding-block: var(--space-8);
    --component-content-padding-inline: calc(var(--layout-padding-inline) - var(--space-4));
    --component-content-margin: 0 var(--component-content-margin-inline);
    --surface-padding: var(--component-content-padding-block)
      var(--component-content-padding-inline);
    --surface-border-radius: var(--border-radius-large);

    display: block;
    width: auto;
    margin: var(--component-content-margin);
  }

  @media ${MEDIA.default} {
    .component-content-frame {
      --component-content-padding-inline: var(--layout-padding-inline);

      ${surfaceBleedStyles};
      /* 블록 요소라 음수 margin만으로 넓어진다. 너비를 지정하면 margin을 덮어쓴 프레임이 넘친다. */
      width: auto;
    }
  }
`

/** 예시·코드·prop을 한 면에 쌓는 틀. 정렬과 여백은 다른 예시 면과 맞춘다. */
export const exampleBoxStyles = css`
  .box {
    ${surfaceBaseStyles};
    --surface-padding: 0;
    --surface-border-radius: var(--border-radius-large);
    --box-padding-inline: calc(var(--layout-padding-inline) - var(--space-4));

    width: auto;
    margin-inline: calc(var(--layout-padding-inline) * -1 + var(--space-4));
    overflow: hidden;
  }

  .box fff-example-stage {
    width: 100%;
    margin: 0;
    border: 0;
    border-radius: 0;
  }

  .box fff-separator {
    /* 위아래 간격은 맞닿는 영역의 여백이 맡는다. */
    --separator-margin: 0;
  }

  .box-code {
    padding: var(--space-6) var(--box-padding-inline);
  }

  @media ${MEDIA.default} {
    .box {
      ${surfaceBleedStyles};
      --surface-border-radius: var(--border-radius-large);
      --box-padding-inline: var(--layout-padding-inline);
    }
  }
`

export const componentPropsStyles = [
  componentContentFrameStyles,
  css`
    :host {
      display: flex;
      flex-direction: column;
      gap: var(--space-3);
    }
    .component-props {
      --component-content-padding-block: var(--space-6);

      display: flex;
      flex-direction: column;
      gap: var(--space-6);
    }
    .component-props-list {
      display: flex;
      flex-direction: column;
      gap: var(--space-2);
    }
    :host([flush]) .component-props {
      --component-content-margin: 0;
      --surface-border: var(--border-transparent);
      --surface-border-radius: 0;
      width: 100%;
      margin: 0;
    }
  `,
]

export const componentTokensStyles = [
  componentContentFrameStyles,
  css`
    :host {
      --component-content-max-width: none;
      display: block;
      margin-top: var(--space-4);
    }
  `,
]
