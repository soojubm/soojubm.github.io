import type { CSSProperties, ReactNode } from 'react'

import { IconButton } from '../icon-button'
import { Avatar } from '../avatar'
import { Text } from '../text'
import {
  attachmentItemStyles,
  attachmentItemsStyles,
  attachmentListStyles,
  attachmentPreviewStyles,
  attachmentProgressStyles,
  attachmentRemoveStyles,
  attachmentStatusStyles,
} from './file-uploader.css'

export interface AttachmentItemListProps {
  heading?: string
  children?: ReactNode
}

export function AttachmentItemList({ heading, children }: AttachmentItemListProps) {
  return (
    <div role="list" aria-label={heading || undefined} className={attachmentListStyles}>
      {heading && (
        <div aria-hidden="true">
          <Text as="p" size="14" color="light">
            {heading}
          </Text>
        </div>
      )}
      <div className={attachmentItemsStyles}>{children}</div>
    </div>
  )
}

export interface AttachmentItemProps {
  fileName: string
  fileSize: string
  previewUrl?: string
  type?: string
  /** 0–100 업로드 진행률. 값이 있는 동안 업로드 중으로 표시한다. */
  progress?: number
  /** 업로드 실패 사유. 값이 있으면 진행률보다 우선해 실패로 표시하고 재업로드 버튼을 연다. */
  error?: string
  onRemove?: () => void
  onRetry?: () => void
}

export function AttachmentItem({
  fileName,
  fileSize,
  previewUrl,
  type = '',
  progress,
  error,
  onRemove,
  onRetry,
}: AttachmentItemProps) {
  const isUploading = progress !== undefined && !error
  const fallbackIcon = type.startsWith('video/') ? 'television-play' : 'file'

  return (
    <div role="listitem" className={attachmentItemStyles}>
      <div className={attachmentPreviewStyles}>
        <Avatar shape="square" size="80" src={previewUrl} icon={fallbackIcon} />
        {isUploading && (
          <progress
            className={attachmentProgressStyles}
            value={progress ?? 0}
            max={100}
            aria-label={`${fileName} 업로드 진행률`}
          />
        )}
      </div>
      <Caption>{fileName}</Caption>
      {renderStatus()}
      <IconButton
        className={attachmentRemoveStyles}
        style={{ '--icon-button-border-radius': 'var(--border-radius-full)' } as CSSProperties}
        icon="times"
        size="small"
        tooltipPlacement="bottom-end"
        aria-label={isUploading ? '업로드 취소' : '삭제'}
        onClick={() => onRemove?.()}
      />
    </div>
  )

  function renderStatus() {
    if (error) {
      return (
        <div className={attachmentStatusStyles}>
          <Text as="span" size="12" weight="medium" color="danger">
            <span role="alert">{error}</span>
          </Text>
          <IconButton
            size="small"
            icon="arrows-spin"
            aria-label={`${fileName} 다시 업로드`}
            onClick={() => onRetry?.()}
          />
        </div>
      )
    }
    if (isUploading) return <Caption>업로드 중 {progress}%</Caption>
    return <Caption>{fileSize}</Caption>
  }
}

export function Caption({ children }: { children?: ReactNode }) {
  return (
    <Text as="span" size="12" weight="medium" color="light">
      {children}
    </Text>
  )
}
