import { css, unsafeCSS } from 'lit'

import type { AvatarShape, AvatarSize, AvatarVariant } from '@/components/common/avatar/avatar'

import { buildAttributeRules, type AttributeTokens } from '@/utils'

const avatarSizeTokens: AttributeTokens<Exclude<AvatarSize, '40'>> = {
  '80': {
    '--avatar-width': 'var(--size-80)',
    '--avatar-height': 'var(--size-80)',
    '--avatar-font-size': 'var(--font-size-32)',
  },
  '48': {
    '--avatar-width': 'var(--size-48)',
    '--avatar-height': 'var(--size-48)',
    '--avatar-font-size': 'var(--font-size-24)',
  },
  '32': {
    '--avatar-width': 'var(--size-32)',
    '--avatar-height': 'var(--size-32)',
    '--avatar-font-size': 'var(--font-size-12)',
  },
}

const avatarShapeTokens: AttributeTokens<Exclude<AvatarShape, 'square'>> = {
  circle: { '--avatar-border-radius': 'var(--border-radius-full)' },
}

const avatarVariantTokens: AttributeTokens<AvatarVariant> = {
  primary: { border: 'var(--avatar-border)' },
  secondary: {
    '--avatar-background-color': 'var(--background-base-color)',
    '--avatar-border': 'var(--border)',
  },
  tertiary: {
    '--avatar-background-color': 'transparent',
    '--avatar-border': 'none',
    'box-shadow': 'none',
  },
}

export const avatarStyles = css`
  :host {
    --avatar-width: var(--size-40);
    --avatar-height: var(--size-40);
    --avatar-background-color: var(--background-subtle-color);
    --avatar-icon-color: var(--foreground-base-color);
    --avatar-border: var(--border-transparent);
    --avatar-border-radius: var(--border-radius);
    --avatar-font-size: var(--font-size-18);

    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: var(--avatar-width);
    height: var(--avatar-height);
    max-height: var(--avatar-height);
    font-size: var(--avatar-font-size);
    background-repeat: no-repeat;
    background-position: center;
    background-color: var(--avatar-background-color);
    border: var(--avatar-border);
    border-radius: var(--avatar-border-radius);
    box-sizing: border-box;
    position: relative;
    color: var(--avatar-icon-color);
  }

  ${unsafeCSS(buildAttributeRules('shape', avatarShapeTokens))}

  ${unsafeCSS(buildAttributeRules('size', avatarSizeTokens))}

  ${unsafeCSS(buildAttributeRules('variant', avatarVariantTokens))}

  img {
    width: 100%;
    height: 100%;
    border-radius: var(--avatar-border-radius);
    object-fit: cover;
  }
`
