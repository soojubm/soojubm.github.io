import { style } from '@vanilla-extract/css'

export const fileUploaderStyles = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--space-2)',
})

export const keywordGroupStyles = style({
  display: 'flex',
  margin: 0,
  padding: 0,
  listStyle: 'none',
  flexWrap: 'wrap',
  gap: 'var(--space-1)',
})

export const attachmentButtonStyles = style({ display: 'block' })

export const attachmentListStyles = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--space-2)',
})

export const attachmentItemsStyles = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: 'var(--space-2)',
})

export const attachmentItemStyles = style({
  display: 'flex',
  flexDirection: 'column',
  width: 'var(--size-80)',
  gap: 'var(--space-1)',
  position: 'relative',
})

export const attachmentPreviewStyles = style({ position: 'relative' })

export const attachmentProgressStyles = style({
  vars: { '--progress-bar-height': 'var(--space-1)' },
  display: 'block',
  width: 'calc(100% - var(--space-2) * 2)',
  height: 'var(--progress-bar-height)',
  border: 0,
  borderRadius: 'var(--border-radius)',
  backgroundColor: 'var(--background-subtle-color)',
  overflow: 'hidden',
  position: 'absolute',
  bottom: 'var(--space-2)',
  left: 'var(--space-2)',
  appearance: 'none',
  selectors: {
    '&::-webkit-progress-bar': { backgroundColor: 'var(--background-subtle-color)' },
    '&::-webkit-progress-value': { backgroundColor: 'var(--primary-color)' },
    '&::-moz-progress-bar': { backgroundColor: 'var(--primary-color)' },
  },
})

export const attachmentStatusStyles = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: 'var(--space-1)',
})

export const attachmentRemoveStyles = style({
  position: 'absolute',
  right: 'var(--space-1-minus)',
  top: 'var(--space-1-minus)',
})

export const dropAreaStyles = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--space-1)',
  textAlign: 'center',
})

export const dropAreaLabelStyles = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 'var(--space-1)',
  padding: 'var(--space-6)',
  border: 'var(--border-width) dashed var(--border-base-color)',
  borderRadius: 'var(--border-radius)',
  backgroundColor: 'var(--background-subtle-color)',
  cursor: 'pointer',
  selectors: {
    '&:has(input:focus-visible)': {
      outline: 'var(--interaction-focus-outline)',
      outlineOffset: 2,
    },
  },
})

export const dropAreaDraggingStyles = style({
  selectors: {
    [`&.${dropAreaLabelStyles}`]: {
      borderColor: 'var(--primary-color)',
      backgroundColor: 'var(--primary-subtle-color)',
    },
  },
})
