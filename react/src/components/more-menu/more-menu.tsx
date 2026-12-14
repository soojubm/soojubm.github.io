import { useRef, useState } from 'react'

import { IconButton } from '../icon-button'
import { MenuItemAction, MenuItemGroup } from '../menu-item'
import { Popover, type PopoverPlacement } from '../popover/popover'

export interface MoreMenuAction {
  value: string
  label: string
  icon?: string
  disabled?: boolean
  destructive?: boolean
  /** 항목마다 할 일이 정해진 경우에 쓴다. `onAction`은 이와 상관없이 늘 알린다. */
  onClick?: () => void
}

export interface MoreMenuProps {
  actions: MoreMenuAction[]
  placement?: PopoverPlacement
  'aria-label'?: string
  onAction?: (detail: { value: string }) => void
}

// 좁은 화면의 bottom sheet는 옮기지 않아 넓은 화면의 popover만 있다.
export function MoreMenu({
  actions,
  placement = 'bottom-end',
  'aria-label': ariaLabel = '더보기',
  onAction,
}: MoreMenuProps) {
  const triggerRef = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)

  // 명령을 누르면 목록을 닫고 항목의 onClick을 실행한 뒤 어떤 명령인지 알린다.
  const handleActionClick = (action: MoreMenuAction) => {
    if (action.disabled) return

    setOpen(false)
    action.onClick?.()
    onAction?.({ value: action.value })
  }

  return (
    <span style={{ display: 'inline-flex' }}>
      <IconButton
        ref={triggerRef}
        variant="elevated"
        icon="dots-y"
        aria-label={ariaLabel}
        aria-haspopup="menu"
        aria-expanded={open}
        tooltipPlacement="bottom-end"
        onClick={() => setOpen(current => !current)}
      />
      <Popover
        open={open}
        onClose={() => setOpen(false)}
        anchor={triggerRef.current}
        placement={placement}
      >
        <MenuItemGroup aria-label={ariaLabel}>
          {actions.map(action => (
            <MenuItemAction
              key={action.value}
              label={action.label}
              icon={action.icon}
              destructive={action.destructive}
              disabled={action.disabled}
              onClick={() => handleActionClick(action)}
            />
          ))}
        </MenuItemGroup>
      </Popover>
    </span>
  )
}
