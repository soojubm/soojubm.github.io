import { globalStyle, style } from '@vanilla-extract/css'

import { scrollbarSelectors } from '../../styles/scroll.css'

// 컴포넌트 토큰은 Lit과 같은 이름(--table-*)을 그대로 쓴다.
export const tableStyles = style([
  {
    vars: {
      '--table-width': '100%',
      '--table-row-border': 'var(--border)',
      '--table-cell-padding': 'var(--space-2) 0',
      '--table-cell-padding-inline': 'var(--space-2)',
      '--table-cell-background-color': 'var(--background-base-color)',
      '--table-checkbox-column-width': 'var(--size-32)',
    },
    display: 'block',
    width: 'var(--table-width)',
    height: 'var(--table-height)',
    backgroundColor: 'var(--background-subtle-color)',
    overflowX: 'auto',
    selectors: scrollbarSelectors,
  },
])

export const tableElementStyles = style({
  borderCollapse: 'collapse',
  borderSpacing: 0,
  borderLeftStyle: 'hidden',
  borderRightStyle: 'hidden',
  fontSize: 'inherit',
  width: 'max-content',
  minWidth: '100%',
  tableLayout: 'fixed',
  background: 'var(--table-cell-background-color)',
})

export const tableHeaderLabelStyles = style({
  display: 'flex',
  alignItems: 'center',
  gap: 'var(--space-1)',
})

// 행 안쪽은 행을 만드는 쪽이 마크업으로 채우므로 표 아래 셀 선택자로 모양을 입힌다.
globalStyle(`${tableElementStyles} caption`, {
  padding: 'var(--space-2) 0',
  fontSize: 'var(--font-size-12)',
  textAlign: 'left',
})
globalStyle(`${tableElementStyles} thead tr th`, {
  padding: 'var(--space-1) 0',
  paddingInline: 'var(--table-cell-padding-inline)',
  fontSize: 'var(--font-size-12)',
  color: 'var(--foreground-subtle-color)',
  textAlign: 'left',
})
globalStyle(`${tableElementStyles} tbody tr`, {
  borderBottom: 'var(--table-row-border)',
  background: 'var(--table-cell-background-color)',
  position: 'relative',
})
globalStyle(`${tableElementStyles} tbody tr:hover`, {
  vars: { '--table-cell-background-color': 'var(--interaction-hover-background-color)' },
})
globalStyle(`${tableElementStyles} tbody tr th`, {
  paddingInline: 'var(--table-cell-padding-inline)',
  textAlign: 'left',
})
globalStyle(`${tableElementStyles} tbody tr td`, {
  padding: 'var(--table-cell-padding)',
  paddingInline: 'var(--table-cell-padding-inline)',
})

export const tableCellEllipsisStyles = style({
  flex: 1,
  width: 0,
  minWidth: 0,
  maxWidth: 240,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
})

export const tableCellAlignRightStyles = style({ textAlign: 'right' })

export const tableHeaderAlignCenterStyles = style({})
export const tableHeaderAlignRightStyles = style({})
globalStyle(`${tableElementStyles} thead tr th${`.${tableHeaderAlignCenterStyles}`}`, {
  textAlign: 'center',
})
globalStyle(`${tableElementStyles} thead tr th${`.${tableHeaderAlignRightStyles}`}`, {
  textAlign: 'right',
})
