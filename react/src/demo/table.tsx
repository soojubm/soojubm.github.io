import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { Avatar } from '../components/avatar'
import { Button } from '../components/button'
import { Checkbox } from '../components/checkbox'
import { Link } from '../components/link'
import { Table, tableCellAlignRightStyles, type TableColumn } from '../components/table'
import { Tag } from '../components/tag'
import { Text } from '../components/text'

// Lit 문서 페이지(table.html)의 열 정의를 그대로 쓰고, 행은 React로 옮긴 컴포넌트만으로 채운다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

const columns: TableColumn[] = [
  { label: '', width: 'var(--table-checkbox-column-width)' },
  { label: 'Name', width: '80px', sortable: true },
  { label: 'Title', width: '280px' },
  { label: 'Link', width: '130px' },
  { label: 'Status', width: '80px' },
  { label: 'Progress', width: '100px' },
  { label: 'Age', width: '80px', textAlign: 'right' },
  { label: '', width: '140px', textAlign: 'right' },
]

const flex = (gap: number, justify?: string) =>
  ({ display: 'flex', alignItems: 'center', gap, justifyContent: justify } as const)

function Row({ name, age }: { name: string; age: string }) {
  return (
    <tr>
      <td>
        <Checkbox />
      </td>
      <th scope="row">
        <div style={flex(8)}>
          <Avatar variant="secondary" size="32" />
          {name}
        </div>
      </th>
      <td>
        <div style={flex(8)}>
          <Tag>Male</Tag>
          <Text>타이틀</Text>
        </div>
      </td>
      <td>
        <Link external href="#">
          External link
        </Link>
      </td>
      <td>
        <Tag tone="blue">상품</Tag>
      </td>
      <td>진행 중</td>
      <td className={tableCellAlignRightStyles}>{age}</td>
      <td>
        <div style={flex(8, 'flex-end')}>
          <Button>액션</Button>
        </div>
      </td>
    </tr>
  )
}

function Demo() {
  return (
    <main style={{ padding: 32, width: 960 }}>
      <Table caption="히라가나 오십음도" height="320px" columns={columns}>
        <Row name="Gabriel" age="13" />
        <Row name="Noah" age="27" />
      </Table>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
