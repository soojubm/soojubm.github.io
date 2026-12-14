import { useRef, type FormEvent, type KeyboardEvent } from 'react'

import { Button } from '../button'
import { Textarea } from '../input'
import { commentInputStyles } from './comment.css'

export interface CommentInputProps {
  name?: string
  placeholder?: string
  submitLabel?: string
  onSubmit?: (detail: { value: string }) => void
}

export function CommentInput({
  name = 'comment',
  placeholder = '',
  submitLabel = '댓글 게시',
  onSubmit,
}: CommentInputProps) {
  const value = useRef('')

  const submit = () => onSubmit?.({ value: value.current })

  const handleFormSubmit = (event: FormEvent) => {
    event.preventDefault()
    submit()
  }

  const handleTextareaKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.nativeEvent.isComposing) return
    if (event.key !== 'Enter' || event.shiftKey) return

    event.preventDefault()
    submit()
  }

  return (
    <div className={commentInputStyles}>
      <form onSubmit={handleFormSubmit}>
        <Textarea
          name={name}
          placeholder={placeholder}
          onInput={detail => (value.current = detail.value)}
          onKeyDown={handleTextareaKeyDown}
          trailing={
            <Button variant="primary" type="submit">
              {submitLabel}
            </Button>
          }
        />
      </form>
    </div>
  )
}
