import { Button } from '../button'
import { sheetFooterButtonStyles, sheetFooterStyles } from './sheet.css'

export interface SheetAction {
  label: string
  disabled?: boolean
  onClick?: () => void
}

interface SheetFooterProps {
  primaryAction?: SheetAction
  secondaryAction?: SheetAction
}

// sheet·dialog가 함께 쓰는 액션 줄. 둘 다 없으면 그리지 않는다.
export function SheetFooter({ primaryAction, secondaryAction }: SheetFooterProps) {
  if (!primaryAction && !secondaryAction) return null

  return (
    <div className={sheetFooterStyles}>
      {renderAction(secondaryAction, 'secondary')}
      {renderAction(primaryAction, 'primary')}
    </div>
  )
}

function renderAction(action: SheetAction | undefined, variant: 'primary' | 'secondary') {
  if (!action) return null

  return (
    <Button
      className={sheetFooterButtonStyles}
      variant={variant}
      size="large"
      fullWidth
      disabled={action.disabled}
      onClick={() => action.onClick?.()}
    >
      {action.label}
    </Button>
  )
}
