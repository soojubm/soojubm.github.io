import { css, unsafeCSS } from 'lit'

import type { IconButtonSize, IconButtonVariant } from '@/components/common/icon-button/icon-button'

import { buttonInteractiveStyles } from '@/components/common/button/button.styles'
import { buildAttributeRules, buildDeclarations, type AttributeTokens } from '@/utils'

const iconButtonSizeTokens: AttributeTokens<Exclude<IconButtonSize, 'medium'>> = {
  small: { '--icon-button-width': 'var(--size-24)', '--icon-button-height': 'var(--size-24)' },
}

/** 자체 button을 렌더하는 시맨틱 컴포넌트가 크기 단계 하나를 골라 얹는 선언. 얹을 선택자 안에 펼쳐 쓴다. */
export const iconButtonSizeSkin = (size: keyof typeof iconButtonSizeTokens) =>
  unsafeCSS(buildDeclarations(iconButtonSizeTokens[size]))

const iconButtonVariantTokens: AttributeTokens<Exclude<IconButtonVariant, 'secondary'>> = {
  primary: {
    '--icon-button-background-color': 'var(--primary-color)',
    '--icon-button-text-color': 'var(--foreground-on-primary-color)',
  },
  tertiary: {
    '--icon-button-background-color': 'transparent',
  },
  elevated: {
    '--icon-button-border-radius': 'var(--border-radius-full)',
    '--icon-button-border': 'var(--border)',
    '--icon-button-background-color': 'var(--background-base-color)',
    '--icon-button-shadow': 'var(--material-elevated-shadow)',
  },
}

/** 자체 button을 렌더하는 시맨틱 컴포넌트가 variant 하나를 골라 얹는 선언. 얹을 선택자 안에 펼쳐 쓴다. */
export const iconButtonVariantSkin = (variant: keyof typeof iconButtonVariantTokens) =>
  unsafeCSS(buildDeclarations(iconButtonVariantTokens[variant]))

/* elevated는 테두리가 이미 hover 테두리 색이라 테두리로는 hover가 보이지 않는다. 면 색을 바꿔 알린다. */
const iconButtonElevatedHoverStyles = css`
  &:hover:not(:disabled, [aria-pressed='true']) {
    --icon-button-background-color: var(--interaction-hover-background-color);
  }
`

/**
 * close/more/next/prev/to-top-button처럼 elevated 스킨을 그대로 쓰는 계열이 공유하는 스킨.
 * iconButtonStyles의 기본(secondary)값 위에 얹어 쓴다.
 */
export const iconButtonElevatedSkinStyles = css`
  :host {
    ${iconButtonVariantSkin('elevated')};
  }

  button {
    ${iconButtonElevatedHoverStyles};
  }
`

/**
 * 누름 상태는 표준 aria-pressed로 표현하므로, 스킨도 해당 attribute selector를 단일 기준으로 둔다.
 * 아이콘 버튼은 아이콘 자체가 채워져 선택을 알리므로 색만 바꾼다.
 */
export const iconButtonSelectedStyles = css`
  /* variant 규칙(:host([variant]) button)과 우선순위를 맞춰, primary도 눌리면 선택 색으로 바뀐다. */
  :host button[aria-pressed='true'] {
    --icon-button-text-color: var(--interaction-selected-foreground-color);
  }
`

/** icon-button 계열의 기반 스타일. 자체 button을 렌더하는 파생 컴포넌트가 hover·포커스·비활성을 빠뜨리지 않도록 buttonInteractiveStyles를 함께 입힌다. */
export const iconButtonStyles = css`
  :host {
    display: inline-flex;
    --icon-button-width: var(--size-32);
    --icon-button-height: var(--size-32);
    --icon-button-background-color: var(--background-subtle-color);
    --icon-button-border-radius: var(--border-radius);
    --icon-button-border: var(--border-transparent);
    --icon-button-text-color: var(--foreground-base-color);
    --icon-button-shadow: none;
  }

  button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: var(--icon-button-width);
    height: var(--icon-button-height);
    border: var(--icon-button-border);
    border-radius: var(--icon-button-border-radius);

    background: var(--icon-button-background-color);
    box-shadow: var(--icon-button-shadow);
    color: var(--icon-button-text-color);
    font-family: var(--font-family);

    ${buttonInteractiveStyles};
  }

  ${unsafeCSS(buildAttributeRules('variant', iconButtonVariantTokens, 'button'))}
  ${unsafeCSS(buildAttributeRules('size', iconButtonSizeTokens))}

  :host([variant='elevated']) button {
    ${iconButtonElevatedHoverStyles};
  }

  :host([destructive][variant='primary']) button {
    --icon-button-background-color: var(--background-danger-color);
    --icon-button-text-color: var(--foreground-on-danger-color);
  }

  :host([destructive][variant='secondary']) button,
  :host([destructive][variant='tertiary']) button,
  :host([destructive][variant='elevated']) button {
    --icon-button-text-color: var(--foreground-danger-color);
  }
`
