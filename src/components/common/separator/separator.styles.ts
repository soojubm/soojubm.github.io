import { css, unsafeCSS } from 'lit'

import type { SeparatorLevel } from '@/components/common/separator/separator'

import { buildAttributeRules, type AttributeTokens } from '@/utils'

const separatorLevelTokens: AttributeTokens<Exclude<SeparatorLevel, 'element'>> = {
  section: { '--separator-margin': 'var(--space-8)' },
}

export const separatorStyles = css`
  :host {
    --separator-margin: var(--space-3);
    --separator-border: var(--border);
    --separator-foreground-background-color: var(--background-base-color);

    display: block;
    position: relative;
  }

  /* 물결의 색은 상위 요소의 color를 따른다. */
  :host([variant='wave']) {
    color: var(--border-strong-color);
  }

  ${unsafeCSS(buildAttributeRules('level', separatorLevelTokens))}

  :host([variant='wave'][level='section']) {
    --separator-margin: var(--space-16);
  }

  hr {
    width: 100%;
    margin: var(--separator-margin) 0;
    border-top: var(--separator-border);
    position: relative;
    z-index: var(--material-zindex-base);
  }

  :host([variant='wave']) hr {
    height: var(--size-8);
    border-top: 0;
    color: inherit;
    background-color: currentColor;
    mask-image: url("data:image/svg+xml,%3Csvg width='16' height='8' viewBox='0 0 16 8' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0,4 Q4,0 8,4 T16,4' fill='none' stroke='black' stroke-width='1'/%3E%3C/svg%3E");
    mask-size: var(--size-16) var(--size-8);
    mask-repeat: repeat-x;
  }

  /* 가운데 레이블 박스: 텍스트가 없으면 ::after가 선을 가리고, 있으면 slot 요소가 표시 */
  fff-caption {
    display: block;
    padding: 0 var(--separator-margin);
    background: var(--separator-foreground-background-color);
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    z-index: var(--material-zindex-elevated);
  }
`
