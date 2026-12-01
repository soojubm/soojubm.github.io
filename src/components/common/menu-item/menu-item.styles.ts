import { css } from 'lit'

import { listItemInteractiveStyles } from '@/components/common/list-item/list-item.styles'

/** menu-item 계열 host가 공개하는 토큰의 기본값. 선언만 담으므로 사용하는 컴포넌트가 :host 안에 펼친다. */
export const menuItemHostStyles = css`
  display: block;

  --menu-item-padding-inline: var(--space-2);
`

/** 눌리는 명령 행의 스킨. 선언만 담으므로 사용하는 컴포넌트가 자기 행 선택자 안에 펼친다. */
export const menuItemStyles = css`
  ${listItemInteractiveStyles}

  /* leading이 없으면 텍스트가 hover 배경 가장자리에 붙으므로 가로 여백을 준다. */
  &:has(fff-list-item:not([has-leading])) {
    padding-inline: var(--menu-item-padding-inline);
  }

  /* destructive: color를 행에 지정하면 list-item 내부 텍스트·아이콘이 상속받는다 */
  :host([destructive]) & {
    color: var(--foreground-danger-color);
  }
`
