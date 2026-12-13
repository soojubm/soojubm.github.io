import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { ICON_NAMES } from '../../../src/components/common/icon/icon-names'
import {
  MenuItemAction,
  MenuItemCheckboxGroup,
  MenuItemGroup,
  MenuItemLink,
  MenuItemRadioGroup,
  MenuItemSwitch,
  type MenuOption,
} from '../components/menu-item'

// Lit 문서 페이지(menu-item.html)의 예제와 같은 라벨·구성으로 맞춘다. 비교 e2e가 이름으로 짝을 짓는다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

// 비교 e2e가 이벤트를 Lit과 같은 방식으로 읽도록 창에 건다.
const probe = window as unknown as { events: unknown[] }
probe.events = []
const record = (type: string) => (detail: object) => probe.events.push({ type, ...detail })

const avatarSrc = new URL('../../../src/images/soojubm.png', import.meta.url).href

const notificationOptions: MenuOption[] = [
  { value: 'push', label: '푸시 알림', icon: ICON_NAMES.NOTIFICATION },
  { value: 'email', label: '이메일 알림', icon: ICON_NAMES.MAIL },
  { value: 'sms', label: '문자 알림', icon: ICON_NAMES.COMMENT },
]

const themeOptions: MenuOption[] = [
  { value: 'light', label: '라이트 모드', icon: ICON_NAMES.LIGHT_MODE },
  { value: 'dark', label: '다크 모드', icon: ICON_NAMES.DARK_MODE },
  { value: 'system', label: '시스템 설정 동기화', icon: ICON_NAMES.SETTINGS },
]

const accessOptions: MenuOption[] = [
  { value: 'public', label: '전체공개', description: '모든 사용자', icon: ICON_NAMES.GROUP },
  { value: 'friends', label: '친구만', description: '회원님의 친구', icon: ICON_NAMES.GROUP },
  {
    value: 'private',
    label: '나만 보기',
    description: '부끄러우니까 보지마요',
    icon: ICON_NAMES.LOCK,
  },
]

function Demo() {
  return (
    <main style={{ display: 'flex', flexDirection: 'column', gap: 32, padding: 32, width: 360 }}>
      <MenuItemGroup aria-label="크기 메뉴" size="large">
        <MenuItemAction icon={ICON_NAMES.USER} label="Small" />
        <MenuItemAction
          size="medium"
          icon={ICON_NAMES.GROUP}
          label="Frontend Group"
          description="프론트엔드 개발자 모임"
        />
      </MenuItemGroup>
      <MenuItemGroup aria-label="리딩 메뉴">
        <MenuItemAction icon={ICON_NAMES.USER} label="아이콘" />
        <MenuItemAction emoji="🦔" label="이모지" />
        <MenuItemAction label="리딩 없음" />
        <MenuItemAction avatar={{ src: avatarSrc, shape: 'circle' }} label="아바타" />
      </MenuItemGroup>
      <MenuItemAction icon={ICON_NAMES.DELETE} label="삭제" destructive />
      <MenuItemGroup aria-label="비활성 메뉴">
        <MenuItemAction icon={ICON_NAMES.USER} label="프로필" />
        <MenuItemAction icon={ICON_NAMES.LOG_OUT} label="로그아웃" disabled />
      </MenuItemGroup>
      <MenuItemGroup heading="공유">
        <MenuItemAction icon={ICON_NAMES.EXTERNAL_LINK} label="링크 복사" />
        <MenuItemAction icon={ICON_NAMES.SHARE} label="다른 앱으로 공유" />
      </MenuItemGroup>
      <MenuItemGroup aria-label="더보기 메뉴">
        <MenuItemAction icon={ICON_NAMES.EXTERNAL_LINK} label="링크 복사" />
        <MenuItemAction icon={ICON_NAMES.SHARE} label="공유" />
        <MenuItemAction icon={ICON_NAMES.SHOW_MORE} label="더보기" />
      </MenuItemGroup>
      <MenuItemCheckboxGroup
        aria-label="알림 설정"
        options={notificationOptions}
        defaultValues={['push', 'email']}
        onChange={record('checkbox-group')}
      />
      <div>
        <MenuItemRadioGroup
          name="theme"
          defaultValue="dark"
          aria-label="테마 선택"
          options={themeOptions}
          onChange={record('radio-group')}
        />
        <hr />
        <MenuItemRadioGroup
          name="access"
          defaultValue="public"
          size="large"
          aria-label="공개 범위"
          options={accessOptions}
        />
      </div>
      <MenuItemSwitch
        icon={ICON_NAMES.WIFI}
        label="Wi-Fi"
        value="wifi"
        onChange={record('switch')}
      />
      <MenuItemGroup size="large">
        <MenuItemLink
          size="medium"
          icon={ICON_NAMES.BOOK}
          label="MDN Web Docs"
          href="https://developer.mozilla.org"
          description="외부 링크"
        />
        <MenuItemLink
          size="medium"
          icon={ICON_NAMES.GITHUB}
          label="GitHub"
          href="https://github.com"
          description="외부 링크"
        />
      </MenuItemGroup>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
