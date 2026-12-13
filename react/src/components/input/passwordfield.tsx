import { useState } from 'react'

import { ICON_NAMES } from '../../../../src/components/common/icon/icon-names'
import { Icon } from '../icon/icon'
import {
  iconButtonBaseStyles,
  iconButtonVariantStyles,
  iconButtonSizeStyles,
} from '../icon-button/icon-button.css'
import { TextfieldShell, type TextfieldBaseProps } from './textfield'

export type PasswordfieldProps = TextfieldBaseProps

// 툴팁 없이 이름만 가진 아이콘 버튼이라 IconButton이 아니라 같은 스타일만 쓴다.
function RevealButton({
  revealed,
  disabled,
  onToggle,
}: {
  revealed: boolean
  disabled?: boolean
  onToggle: () => void
}) {
  return (
    <button
      type="button"
      className={`${iconButtonBaseStyles} ${iconButtonVariantStyles.secondary} ${iconButtonSizeStyles.medium}`}
      aria-pressed={revealed}
      aria-label={revealed ? '비밀번호 숨기기' : '비밀번호 보기'}
      disabled={disabled}
      onClick={onToggle}
    >
      <Icon name={revealed ? ICON_NAMES.HIDE : ICON_NAMES.VIEW} />
    </button>
  )
}

export function Passwordfield(props: PasswordfieldProps) {
  const [revealed, setRevealed] = useState(false)

  return (
    <TextfieldShell
      props={props}
      type={revealed ? 'text' : 'password'}
      trailing={
        <RevealButton
          revealed={revealed}
          disabled={props.disabled}
          onToggle={() => setRevealed(current => !current)}
        />
      }
    />
  )
}
