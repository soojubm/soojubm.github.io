import type { CSSProperties, ReactNode } from 'react'

import { cx } from '../../styles/cx'
import { Icon } from '../icon'
import {
  tableElementStyles,
  tableHeaderAlignCenterStyles,
  tableHeaderAlignRightStyles,
  tableHeaderLabelStyles,
  tableStyles,
} from './table.css'

export interface TableColumn {
  label: string
  width?: string
  sortable?: boolean
  textAlign?: 'left' | 'center' | 'right'
}

export interface TableProps {
  caption?: string
  columns: TableColumn[]
  height?: string
  /** 행(`tr`)들. 첫 칸이 행 제목이면 `th scope="row"`로 쓴다. */
  children?: ReactNode
}

export function Table({ caption = '', columns, height, children }: TableProps) {
  const hostStyle = height ? ({ '--table-height': height } as CSSProperties) : undefined

  return (
    <div className={tableStyles} style={hostStyle}>
      <table className={tableElementStyles} style={getTableStyle(columns)}>
        <caption hidden>{caption}</caption>
        <colgroup>
          {columns.map((column, index) => (
            <col key={index} style={column.width ? { width: column.width } : undefined} />
          ))}
        </colgroup>
        <thead>
          <tr>
            {columns.map((column, index) => (
              <th
                key={index}
                scope="col"
                aria-sort={column.sortable ? 'none' : undefined}
                className={cx(
                  column.textAlign === 'center' && tableHeaderAlignCenterStyles,
                  column.textAlign === 'right' && tableHeaderAlignRightStyles,
                )}
              >
                {renderHeaderContent(column)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  )
}

// 너비를 준 열은 그만큼만 차지하고, 너비 없는 마지막 열이 남는 폭을 채운다.
// 마지막 열이 0으로 무너지지 않도록 고정 열 폭의 합에 최소 폭을 더해 그 아래에서는 가로 스크롤로 넘긴다.
function getTableStyle(columns: TableColumn[]): CSSProperties | undefined {
  const fixedWidths = columns.map(column => column.width).filter(Boolean)
  const lastColumn = columns[columns.length - 1]
  if (!lastColumn || lastColumn.width || fixedWidths.length === 0) return undefined

  return {
    width: '100%',
    minWidth: `calc(${fixedWidths.join(' + ')} + var(--size-80) * 2)`,
  }
}

function renderHeaderContent(column: TableColumn) {
  if (!column.sortable) return column.label

  return (
    <span className={tableHeaderLabelStyles} style={{ justifyContent: getHeaderJustify(column) }}>
      {column.label}
      <Icon name="down-up" size="small" />
    </span>
  )
}

function getHeaderJustify(column: TableColumn) {
  if (column.textAlign === 'center') return 'center'
  if (column.textAlign === 'right') return 'flex-end'
  return 'flex-start'
}
