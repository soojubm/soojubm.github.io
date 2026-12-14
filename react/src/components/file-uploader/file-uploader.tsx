import { useEffect, useRef, useState } from 'react'

import { visuallyHiddenStyles } from '../../styles/visually-hidden.css'
import { MenuItemAction } from '../menu-item'
import { Tag } from '../tag'
import { AttachmentItem, AttachmentItemList } from './attachment'
import { attachmentButtonStyles, fileUploaderStyles, keywordGroupStyles } from './file-uploader.css'

export interface FileUploaderProps {
  label?: string
  maxSize?: string
  accept?: string
  multiple?: boolean
  capture?: boolean
  onChange?: (detail: { files: File[] }) => void
}

export function FileUploader({
  label = '파일 업로드',
  maxSize = '',
  accept = '',
  multiple = false,
  capture = false,
  onChange,
}: FileUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [files, setFiles] = useState<File[]>([])
  const previewUrls = useRef(new Map<File, string>())

  // 언마운트 때 만들어 둔 미리보기 주소를 모두 푼다.
  useEffect(() => {
    const urls = previewUrls.current
    return () => {
      for (const url of urls.values()) URL.revokeObjectURL(url)
      urls.clear()
    }
  }, [])

  const commitFiles = (nextFiles: File[]) => {
    const nextSet = new Set(nextFiles)
    for (const [file, url] of previewUrls.current) {
      if (nextSet.has(file)) continue
      URL.revokeObjectURL(url)
      previewUrls.current.delete(file)
    }
    for (const file of nextFiles) {
      if (!file.type.startsWith('image/') || previewUrls.current.has(file)) continue
      previewUrls.current.set(file, URL.createObjectURL(file))
    }
    setFiles(nextFiles)
    onChange?.({ files: nextFiles })
  }

  const extensions = accept
    .split(',')
    .map(extension => extension.trim())
    .filter(Boolean)
  const keywords = [
    extensions.length ? `${extensions.join(', ')} 파일만 올릴 수 있습니다.` : '',
    maxSize ? `파일 최대 용량은 ${maxSize}입니다.` : '',
    files.length ? `${files.length}개 파일을 선택했습니다.` : '선택된 파일이 없습니다.',
  ].filter(Boolean)

  return (
    <div className={fileUploaderStyles}>
      <div className={attachmentButtonStyles}>
        <MenuItemAction
          icon="plus-circle-filled"
          label={label}
          onClick={() => inputRef.current?.click()}
        />
        <input
          ref={inputRef}
          type="file"
          className={visuallyHiddenStyles}
          accept={accept || undefined}
          multiple={multiple}
          capture={capture ? 'environment' : undefined}
          onChange={event => commitFiles(Array.from(event.target.files ?? []))}
        />
      </div>
      <ul className={keywordGroupStyles}>
        {keywords.map(keyword => (
          <li key={keyword}>
            <Tag>{keyword}</Tag>
          </li>
        ))}
      </ul>
      {files.length > 0 && (
        <AttachmentItemList heading="첨부한 파일">
          {files.map((file, index) => (
            <AttachmentItem
              key={`${file.name}-${file.size}-${file.lastModified}-${index}`}
              fileName={file.name}
              fileSize={formatFileSize(file.size)}
              previewUrl={previewUrls.current.get(file)}
              type={file.type}
              onRemove={() => commitFiles(files.filter((_, fileIndex) => fileIndex !== index))}
            />
          ))}
        </AttachmentItemList>
      )}
    </div>
  )
}

function formatFileSize(size: number) {
  if (size < 1024) return `${size} bytes`
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`
  return `${(size / 1024 / 1024).toFixed(1)} MB`
}
