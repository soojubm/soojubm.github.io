import { ICON_NAMES } from '../../../../src/components/common/icon/icon-names'
import { Button } from '../button'
import { showMoreStyles } from './media-list.css'

export interface ShowMoreButtonProps {
  onClick?: () => void
}

export function ShowMoreButton({ onClick }: ShowMoreButtonProps) {
  return (
    <div className={showMoreStyles}>
      <Button
        variant="secondary"
        icon={ICON_NAMES.EXPAND}
        iconPosition="trailing"
        onClick={onClick}
      >
        더 불러오기
      </Button>
    </div>
  )
}
