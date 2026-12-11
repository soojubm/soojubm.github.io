import { css, unsafeCSS } from 'lit'

import type { AvatarShape, AvatarSize, AvatarVariant } from '@/components/common/avatar/avatar'

import { dotSizeTokens } from '@/components/common/dot/dot.styles'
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

/** 상태 점은 아바타가 클수록 커지며, 점이 정한 크기 단계 안에서 고른다. */
const avatarStatusSizeTokens: AttributeTokens<Extract<AvatarSize, '80' | '48'>> = {
  '80': dotSizeTokens['16'],
  '48': dotSizeTokens['12'],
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

  /* 둥근 모서리의 45° 지점에 점의 중심을 얹는다. 모서리에서 반지름의 29.3%가 그 지점이다. */
  fff-status-dot {
    outline: calc(var(--border-width) * 2) solid var(--background-base-color);
    position: absolute;
    inset-inline-end: calc(var(--avatar-border-radius) * 0.293 - var(--dot-width) / 2);
    inset-block-end: calc(var(--avatar-border-radius) * 0.293 - var(--dot-height) / 2);
  }

  /* 원은 반지름이 크기의 절반이라 비율로 잡는다. */
  :host([shape='circle']) fff-status-dot {
    inset-inline-end: calc(14.6% - var(--dot-width) / 2);
    inset-block-end: calc(14.6% - var(--dot-height) / 2);
  }

  ${unsafeCSS(buildAttributeRules('size', avatarStatusSizeTokens, 'fff-status-dot'))}
`
