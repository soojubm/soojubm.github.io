import { useState, type DragEvent } from 'react'

import { cx } from '../../styles/cx'
import { visuallyHiddenStyles } from '../../styles/visually-hidden.css'
import { Icon } from '../icon'
import { Text } from '../text'
import { Caption } from './attachment'
import { dropAreaDraggingStyles, dropAreaLabelStyles, dropAreaStyles } from './file-uploader.css'

export interface DropAreaProps {
  label?: string
  description?: string
  accept?: string
  multiple?: boolean
  onChange?: (detail: { files: File[] }) => void
}

export function DropArea({
  label = '파일을 끌어다 놓거나 눌러서 선택하세요',
  description,
  accept = '',
  multiple = false,
  onChange,
}: DropAreaProps) {
  const [dragging, setDragging] = useState(false)
  const [error, setError] = useState('')

  const isAccepted = (file: File) => {
    const rules = accept
      .split(',')
      .map(rule => rule.trim().toLowerCase())
      .filter(Boolean)
    if (!rules.length) return true

    return rules.some(rule => {
      if (rule.startsWith('.')) return file.name.toLowerCase().endsWith(rule)
      if (rule.endsWith('/*')) return file.type.startsWith(rule.slice(0, -1))
      return file.type === rule
    })
  }

  // 끌어다 놓은 파일은 input의 accept를 거치지 않으므로 여기서 거른다.
  const receiveFiles = (files: File[]) => {
    const accepted = files.filter(isAccepted)
    const rejected = files.filter(file => !isAccepted(file))
    const rejectedNames = rejected.map(file => file.name).join(', ')
    setError(rejected.length ? `올릴 수 없는 형식입니다: ${rejectedNames}` : '')
    if (!accepted.length) return

    onChange?.({ files: multiple ? accepted : accepted.slice(0, 1) })
  }

  const handleDragOver = (event: DragEvent) => {
    if (!event.dataTransfer.types.includes('Files')) return

    // 기본 동작을 막아야 drop이 발생하고, 브라우저가 파일을 열지 않는다.
    event.preventDefault()
    setDragging(true)
  }
  const handleDragLeave = (event: DragEvent) => {
    // 영역 안의 자식 사이를 옮길 때도 dragleave가 난다.
    if (event.currentTarget.contains(event.relatedTarget as Node | null)) return

    setDragging(false)
  }
  const handleDrop = (event: DragEvent) => {
    setDragging(false)
    const files = Array.from(event.dataTransfer.files)
    if (!files.length) return

    event.preventDefault()
    receiveFiles(files)
  }

  return (
    <div
      className={dropAreaStyles}
      onDragEnter={handleDragOver}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <label className={cx(dropAreaLabelStyles, dragging && dropAreaDraggingStyles)}>
        <Icon name="plus-circle-filled" />
        <Text as="span" size="14" weight="medium">
          {label}
        </Text>
        {description && <Caption>{description}</Caption>}
        <input
          type="file"
          className={visuallyHiddenStyles}
          accept={accept || undefined}
          multiple={multiple}
          onChange={event => {
            receiveFiles(Array.from(event.target.files ?? []))
            // 비워야 같은 파일을 다시 골라도 change가 난다.
            event.target.value = ''
          }}
        />
      </label>
      {error && (
        <Text as="span" size="12" weight="medium" color="danger">
          <span role="alert">{error}</span>
        </Text>
      )}
    </div>
  )
}
