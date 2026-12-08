import { css } from 'lit'

import { buttonInteractiveStyles } from '@/components/common/button/button.styles'
import { MEDIA } from '@/constants'
import { backgroundLayerStyles, layerContainerStyles } from '@/stylesheets/shared.styles'

export const sidebarStyles = css`
  :host {
    display: block;
  }

  /* nav의 박스는 레일만 차지한다. 패널은 레일 옆에 떠서, 닫혀 있을 때 그 자리의 본문을 가로채지 않는다 */
  nav {
    display: flex;
    transition: transform var(--transition-duration-close) var(--transition-easing);
    transform: translateX(-120%);
    position: fixed;
    top: var(--navbar-height);
    bottom: 0;
    left: 0;
    z-index: var(--material-zindex-chrome);
  }

  /* 전체 목록(tree)에는 레일이 없어, 닫히면 사이드바 전체가 화면 밖으로 나간다 */
  :host([open]) nav,
  :host([rail]:not([layout='tree'])) nav {
    transform: none;
  }

  :host([open]) nav {
    transition-duration: var(--transition-duration-open);
    transition-timing-function: var(--transition-easing-open);
  }

  /* 아이콘이 navbar의 햄버거 버튼과 같은 세로줄에 오도록 왼쪽 여백을 navbar와 맞춘다.
     margin-top으로 하면 brutal theme border가 연결되지 않음 */
  .rail {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    width: var(--layout-sidebar-rail-width);
    padding: var(--layout-sidebar-space-top) var(--space-1)
      calc(var(--space-4) + env(safe-area-inset-bottom))
      calc(var(--layout-padding-inline) + var(--layout-chrome-inset));
    box-sizing: border-box;
    border-right: var(--border-transparent);
    ${layerContainerStyles};
  }

  .panel {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
    width: var(--layout-sidebar-width);
    padding: var(--layout-sidebar-space-top) var(--space-3)
      calc(var(--space-4) + env(safe-area-inset-bottom));
    border-right: var(--border-transparent);
    ${layerContainerStyles};
    position: absolute;
    top: 0;
    bottom: 0;
    left: 100%;
    visibility: hidden;
    opacity: 0;
    transform: translateX(calc(var(--space-2) * -1));
    transition: opacity var(--transition-duration-close) var(--transition-easing),
      transform var(--transition-duration-close) var(--transition-easing),
      visibility var(--transition-duration-close);
  }

  /* 전체 목록은 레일 자리 없이 화면 가장자리에서 시작하고, 항목은 햄버거 버튼과 같은 세로줄에 맞춘다 */
  :host([layout='tree']) .panel {
    padding-left: calc(var(--layout-padding-inline) + var(--layout-chrome-inset));
    position: static;
  }

  /* 열 때는 visibility를 곧바로 바꿔, 연 직후 패널 안으로 포커스를 옮길 수 있게 한다 */
  :host([open]) .panel {
    visibility: visible;
    opacity: 1;
    transform: none;
    transition-property: opacity, transform;
    transition-duration: var(--transition-duration-open);
    transition-timing-function: var(--transition-easing-open);
  }

  /* 재질은 ::before 레이어가 소유한다. 표면에 backdrop-filter를 두면 사용자 메뉴 popover의 blur가 죽는다 */
  .rail::before,
  .panel::before {
    border-radius: var(--material-chrome-border-radius);
    box-shadow: var(--material-chrome-shadow);
    background: var(--material-chrome-background-color);
    backdrop-filter: var(--material-chrome-backdrop-filter);
    -webkit-backdrop-filter: var(--material-chrome-backdrop-filter);
    ${backgroundLayerStyles};
  }

  /* 두 표면 사이는 화면 가장자리와 같은 간격만큼 띄운다 */
  .rail::before {
    inset: 0 0 var(--layout-chrome-inset) var(--layout-chrome-inset);
  }

  .panel::before {
    inset: 0 var(--layout-chrome-inset) var(--layout-chrome-inset);
  }

  .rail fff-icon-button {
    --icon-button-background-color: transparent;
  }

  .rail fff-icon-button[aria-expanded='true'] {
    --icon-button-background-color: var(--interaction-selected-background-color);
  }

  /* 섹션 버튼(tertiary icon-button)과 같은 크기·모양으로 맞춘다 */
  .home-link {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: var(--size-32);
    height: var(--size-32);
    box-sizing: border-box;
    border: var(--border-transparent);
    border-radius: var(--border-radius);
    color: var(--foreground-base-color);
    ${buttonInteractiveStyles};
  }

  .home-link[aria-current='page'] {
    color: var(--interaction-selected-foreground-color);
  }

  .panel > fff-icon-button {
    align-self: flex-start;
  }

  /* 페이지 목록은 가운데 영역에서 스크롤하고, 사용자 영역은 바닥에 고정된다 */
  fff-scroll {
    flex: 1;
    min-height: 0;
    /* 메뉴 hover 면이 스크롤바에 붙지 않게 띄운다 */
    padding-inline-end: var(--space-2);
  }

  :host([open]) fff-scroll {
    overscroll-behavior: contain;
  }

  .section {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
  }

  .section[hidden] {
    display: none;
  }

  .group {
    display: flex;
    flex-direction: column;
    gap: var(--space-1);
  }

  /* 좁은 화면에서는 레일도 서랍에 들어가, 닫히면 패널과 함께 화면 밖으로 나간다 */
  @media ${MEDIA.narrow} {
    :host([rail]:not([open])) nav {
      transform: translateX(-120%);
    }
  }
`
