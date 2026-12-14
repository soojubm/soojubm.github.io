import { css } from 'lit'

export const userSnippetStyles = css`
  :host {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
    position: relative;
  }

  .detail {
    display: flex;
    flex-direction: column;
  }

  /* 이름과 설명의 line-height가 만드는 빈 줄 간격을 좁힌다. */
  fff-paragraph {
    margin-top: var(--space-1-minus);
  }

  fff-accent-tag {
    position: absolute;
    left: var(--space-1-minus);
    top: var(--space-1-minus);
  }
`
