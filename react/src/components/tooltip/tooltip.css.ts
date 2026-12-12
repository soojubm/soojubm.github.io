import { style, styleVariants } from '@vanilla-extract/css'

const tokens = {
  maxWidth: '--tooltip-bubble-max-width',
  padding: '--tooltip-bubble-padding',
  borderRadius: '--tooltip-bubble-border-radius',
  backgroundColor: '--tooltip-bubble-background-color',
  textColor: '--tooltip-bubble-text-color',
  shadow: '--tooltip-bubble-shadow',
} as const

// 트리거 좌표. 말풍선이 열릴 때 재서 인라인 custom property로 싣는다.
export const anchorVariables = {
  left: '--tooltip-bubble-anchor-left',
  right: '--tooltip-bubble-anchor-right',
  bottom: '--tooltip-bubble-anchor-bottom',
} as const

export const tooltipTriggerStyles = style({
  display: 'inline-flex',
  alignItems: 'center',
})

export const tooltipBubbleStyles = style({
  vars: {
    [tokens.maxWidth]: '280px',
    [tokens.padding]: 'var(--space-2) var(--space-3)',
    [tokens.borderRadius]: 'var(--border-radius)',
    [tokens.backgroundColor]: 'var(--background-strong-color)',
    [tokens.textColor]: 'var(--foreground-on-strong-color)',
    [tokens.shadow]: 'var(--material-base-shadow)',
  },
  display: 'block',
  width: 'max-content',
  maxWidth: `var(${tokens.maxWidth})`,
  padding: `var(${tokens.padding})`,
  borderRadius: `var(${tokens.borderRadius})`,
  background: `var(${tokens.backgroundColor})`,
  boxShadow: `var(${tokens.shadow})`,
  color: `var(${tokens.textColor})`,
  boxSizing: 'border-box',
  fontFamily: 'var(--font-family)',
  fontSize: 'var(--font-size-12)',
  lineHeight: 'var(--font-line-height-16)',

  position: 'fixed',
  top: `calc(var(${anchorVariables.bottom}) + var(--space-1))`,
  left: `var(${anchorVariables.left})`,
  zIndex: 'var(--material-zindex-tooltip)',
  pointerEvents: 'none',

  // 컴포넌트가 표면 자체라 여기서 뜨고 진다. 닫힐 때만 visibility를 지연시켜 fade-out을 남긴다.
  opacity: 0,
  visibility: 'hidden',
  transition:
    'opacity var(--transition-duration-close) var(--transition-easing), visibility 0s linear var(--transition-duration-close)',
  selectors: {
    '&[data-open="true"]': {
      opacity: 1,
      visibility: 'visible',
      transition:
        'opacity var(--transition-duration-open) var(--transition-easing-open), visibility 0s',
    },
  },
})

export const tooltipPlacementStyles = styleVariants({
  'bottom-start': {},
  bottom: {
    left: `calc((var(${anchorVariables.left}) + var(${anchorVariables.right})) / 2)`,
    transform: 'translateX(-50%)',
  },
  'bottom-end': {
    left: `var(${anchorVariables.right})`,
    transform: 'translateX(-100%)',
  },
})
