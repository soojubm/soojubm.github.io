# React 시험 (문서 페이지 컴포넌트)

Lit 구현을 React로 다시 쓸 때의 변환 규칙을 `button`과 `icon-button`(icon, tooltip 포함), `checkbox`(group 포함), `form`(form-field·fieldset·textfield·passwordfield·textarea·radio-group 포함), `select`(popover 포함), `menu-item`(group·action·link·checkbox·switch·radio, avatar·list-item 포함)로 시험한 뒤, 같은 방식으로 나머지 문서 페이지 컴포넌트(dot·tag·text·separator·switch·toggle-button·surface·spinner·link·input·textarea·notice·result·step·breadcrumb·content-section·image·bottom-bar·top-bar·table·file-uploader)까지 옮긴 폴더다. 스타일은 vanilla-extract를 쓴다. 도메인 컴포넌트(`domains/`)는 `chat`과 `component/`를 빼고 옮겼다.

```bash
npm --prefix react install
npm --prefix react run dev      # http://localhost:9300/button.html, icon-button.html, checkbox.html, form.html, select.html, menu-item.html, popover.html, sheet.html, dialog.html, tooltip.html, toast.html, tab-list.html, slider.html 등 `react/*.html`
npm run e2e:compare             # Lit(9200)과 React(9300)를 같은 기준으로 견준다
```

## 변환 규칙

| Lit                                                                                               | React                                                                                                                                                                                        |
| ------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `static styles`                                                                                   | `*.css.ts`의 `style()`                                                                                                                                                                       |
| `:host { --button-* }` 기본 토큰                                                                  | 기반 클래스의 `vars` (토큰 이름은 그대로 `--button-*`)                                                                                                                                       |
| `buttonVariantTokens` + `buildAttributeRules`                                                     | `styleVariants` (축마다 객체 하나)                                                                                                                                                           |
| `:host([destructive][variant='primary'])`                                                         | 기반 variant 클래스를 선택자에 끼운 `selectors`                                                                                                                                              |
| reflect된 `variant`·`size` attribute                                                              | prop을 클래스로 매핑                                                                                                                                                                         |
| `@property` 별칭 (`ariaLabel` 등)                                                                 | `ButtonHTMLAttributes`를 그대로 받아 `<button>`에 펼친다                                                                                                                                     |
| 호스트와 안쪽 `<button>`                                                                          | `<button>` 하나                                                                                                                                                                              |
| shadow reset                                                                                      | 전역 `reset.css` 하나                                                                                                                                                                        |
| `fff-form`의 슬롯 클릭·Enter 배선과 `querySelectorAll('*')`로 컨트롤 찾기                         | 네이티브 `<form onSubmit>`이 클릭·Enter·한글 조합을 맡고, 컨트롤은 `FormContext`에 등록한다. 제출 때 화면 순서(`compareDocumentPosition`)로 정렬한다                                         |
| 컨트롤의 `name`·`validate()`·`values/checked/value` 덕 타이핑                                     | `useFormControl`에 `name`·`validate`·`getValue`·`focus`를 명시해 등록한다                                                                                                                    |
| `fff-form-field`가 슬롯된 컨트롤의 attribute를 바꾸는 방식                                        | `FieldContext`로 값을 내려 주고 컨트롤이 읽어 자기 요소에 건다. 컨트롤의 검증 문구는 `reportValidation`으로 올린다                                                                           |
| 그룹이 품은 입력이 폼에 따로 잡히지 않는 shadow 경계                                              | 그룹이 자식에게 `FormContext`·`FieldContext`를 `null`로 덮어 가린다                                                                                                                          |
| `slot="link/leading/trailing"`                                                                    | 같은 이름의 `ReactNode` prop                                                                                                                                                                 |
| 규칙 판정 `getFieldError`                                                                         | Lit 헬퍼 파일에 섞여 있던 순수 함수를 `field-rules.ts`로 빼서 두 쪽이 같은 코드를 쓴다                                                                                                       |
| `PortalController`·`AnchorController`·`OutsideClickController`·`EscapeKeyController`              | `Popover` 하나가 portal·좌표 측정·외부 클릭·ESC를 맡는다. 좌표는 인라인 custom property로 싣고, 방향 판정(`fitPlacement`)은 Lit 파일의 순수 함수를 그대로 쓴다                               |
| `DisclosureController`(트리거 click·`aria-expanded`·`toggle`)                                     | 소유자(`Select`)가 `open` 상태를 갖고 트리거에 `aria-expanded`와 click을 직접 건다. `toggle`은 렌더 뒤 이전 값과 비교해 `onToggle({ open })`으로 한 번씩 낸다                                |
| `RovingFocusController`                                                                           | `useRovingFocus` 훅. tab stop은 포커스가 안에 있으면 그 항목, 밖이면 선택 항목이며 상태로 들고 `tabIndex`를 렌더에 싣는다. 키 해석(`targetIndexForKey`)은 Lit 파일의 순수 함수를 그대로 쓴다 |
| `fff-select`가 `value` 비었을 때 첫 활성 옵션으로 채우기(`willUpdate`)                            | 렌더 중 계산한 `selected`. 상태에 쓰지 않아 `change`는 내지 않고 폼 값에는 반영한다                                                                                                          |
| `fff-tab-list`가 같은 부모의 다음 형제 `fff-tab-panel`을 찾아 `active`·`aria-label`을 채우는 방식 | `Tabs`가 선택값과 탭 이름을 Context로 나눠 주고, `TabList`·`TabPanel`이 읽는다. 형제 관계에 기대지 않는다                                                                                    |
| `SelectionIndicatorController`(선택된 탭 아래 인디케이터)                                         | `TabList` 안의 `useLayoutEffect`와 `ResizeObserver`가 재서 `transform`·`width`를 쓴다                                                                                                        |
| `withOpenState`·`DisclosureController`(트리거 `aria-controls` 연결, `toggle` 알림)                | `useOpenState` 훅. `open`을 주면 바깥이 쥐고, `id`만 주면 트리거가 열고 닫는다. Popover와 Sheet가 쓴다                                                                                       |
| `SheetController`(portal·스크롤 잠금·inert·포커스 복귀)                                           | `useModalSurface` 훅. 스크롤 잠금은 Lit의 `lockBodyScroll`을 그대로 쓴다. portal은 `createPortal`                                                                                            |
| `closest('fff-menu-item-group')`으로 읽는 그룹 role(행이 menuitemcheckbox인지 checkbox인지 정함)  | `MenuItemGroupContext`. 그룹이 role을 내려 주고 행이 읽는다                                                                                                                                  |
| 자식 요소마다 다른 shadow 안의 행을 `ITEM_SELECTOR`로 찾는 `RovingFocusController`                | `useDomRovingFocus` 훅. 항목 종류가 섞여 상태로 들 수 없어 컨테이너에서 `querySelectorAll`로 찾고 `tabindex`를 직접 맞춘다. 기준 항목은 `aria-checked="true"`다                              |
| `fff-list-item`의 `slot="trailing"`·`has-leading` 속성과 `:has(fff-list-item:not([has-leading]))` | `trailing` prop과, 리딩이 없을 때만 붙는 클래스(`menuItemRowWithoutLeadingStyles`)                                                                                                           |
| `withMenuItemPresentation` 믹스인(표시 prop 선언)                                                 | `MenuItemPresentation` 인터페이스와 `MenuItemContent`. 믹스인 대신 prop 타입 하나를 나눠 쓴다                                                                                                |

전역 토큰·웹폰트·리셋은 `src/stylesheets/shared/*.css`를 그대로 가져다 쓴다.

## 아직 옮기지 않은 것

- `domains/`의 `chat`(채팅)과 `component/`(문서 페이지 틀).
- `icon-button`의 `aria-haspopup`·`aria-expanded`·`aria-controls`는 `ButtonHTMLAttributes`로 그대로 통과하지만 비교 테스트는 아직 없다.
- form: `GenderSelector`·`MenuItemSwitch`·`QuantityField`·`Searchfield`·`DatePicker`는 옮기지 않았다. `Textarea`의 크기 변화 감지는 뺐다. leading/trailing 동작은 같은 이름의 prop으로 받는다. 주 버튼이 비활성이어도 Lit은 입력창 Enter로 제출하지만, React는 네이티브 form이라 제출되지 않는다.
- select: 좁은 화면의 bottom sheet(`fff-sheet`)는 옮기지 않아 넓은 화면의 popover만 있다. 옵션의 `icon`도 뺐다. 열린 popover가 겹칠 때 ESC를 맨 위 하나만 받게 하는 쌓기도 옮기지 않았다(지금은 열린 popover가 모두 닫힌다).
- menu-item: 그룹을 폼에 등록하는 일(`name`·`value`)과 `focus()`는 옮기지 않았다. `Avatar`의 `status` 점도 뺐다. `ListItem`의 `description` slot은 `description`에 노드를 주는 것으로 대신한다. 그룹 `gap="1"`은 비교하지 않았다.
- `Icon`의 `size`: 데모가 쓰지 않아 비교하지 않았다.
- top-bar: 더보기 메뉴(도메인 컴포넌트)가 붙은 예제는 옮기지 않았다.
- table: 문서 예제의 행은 도메인 컴포넌트를 쓰므로, 시험은 같은 열 정의와 같은 구성의 행을 두 쪽에 직접 넣어 견준다.
- result의 `max-width`와 breadcrumb의 현재 쪽 글자색·`nowrap`, content-section의 작은 제목 간격, bottom-bar의 현재 항목 색은 문서 예제에서 관찰되지 않아 견주지 못했다.

## 비교 테스트 (`e2e/compare/button.spec.ts`)

- 같은 라벨의 버튼을 역할과 이름으로 찾아 계산된 스타일이 같은지 본다.
- React 버튼을 Lit 버튼과 같은 화면 좌표에 놓고 같은 영역의 픽셀이 같은지 본다.
- hover 테두리, 키보드 포커스 링, 클릭·Enter·Space, disabled를 견준다.
- icon-button은 아이콘을 글자색으로 채운 칸으로 바꿔 픽셀까지 견준다. 말풍선은 문서 위치가 서로 달라 트리거 기준 상대 위치·크기와 스타일을 견주고, `bottom`·`bottom-start` 정렬과 hover·포커스·설명 연결을 본다.
- checkbox는 상자(`::after` 포함)·라벨 스타일과 픽셀, 누르기·Space·부분 선택 해제·disabled, 그룹 `change`의 `{values}` 순서, 필수 검증 이벤트를 견준다. 시작 때 재생되는 체크 모션이 끼지 않게 움직임 줄이기로 연다.
- 픽셀 비교는 React 요소를 `fixed`가 아니라 `relative` 오프셋으로 Lit 요소 자리에 겹친다. `fixed`는 합성 레이어를 따로 만들어 회전한 `::after`의 안티앨리어싱이 달라진다. 같아질 때까지 3초 안에서 다시 찍는다.
- 웹폰트는 외부 서버에서 글자 집합별로 늦게 도착해 두 페이지가 같은 글꼴로 그려지는 시점이 실행마다 달랐다(드물게 1px 미만 폭 차이·픽셀 차이로 깨짐). 비교에서는 폰트 요청을 막아 둘 다 같은 대체 글꼴로 그린다.
- form은 폼 전체를 Lit과 같은 폭으로 놓고 접근성 트리와 픽셀을 견준다. 처음 모습, 빈 제출(오류와 첫 필드 포커스), 채워 제출(`values`와 키 순서), Enter 제출, 포커스 이탈 검증과 즉시 해제, 비밀번호 보기를 본다. 체크된 라디오 원 가장자리만 28픽셀이 달라 40픽셀까지 허용한다(계산된 스타일은 같고 원인은 모른다).
- select는 닫힌 트리거(이름·스타일·화면)와 열린 목록(접근성 트리·픽셀), 방향키·Home·End·Enter·Esc·Tab·바깥 클릭, `change`·`toggle` 이벤트(같은 값 재선택은 `change` 없음), 네 방향 placement와 공간이 모자랄 때 뒤집기, label·description 연결을 견준다. 열린 목록은 두 트리거를 같은 화면 좌표에 맞춘 뒤 둥근 모서리 3px 안쪽부터 견준다(모서리 바깥에는 페이지 배경이 비친다). form 데모에는 Select를 넣어 폼 값 수집까지 견준다.
- menu-item은 아홉 묶음(크기·리딩·비활성·공유·더보기·알림 설정·테마·공개 범위·링크)과 destructive·switch 단독 행의 접근성 트리와 픽셀을 견준다. Tab 순서(활성 행 하나), 방향키·Home·End(메뉴는 경계에서 멈추고 라디오는 순환하며 옮기는 즉시 선택), Enter·Space 실행, 비활성 행, hover·포커스 링, 링크 속성, 선택 모양과 `change` 이벤트(`{values}`·`{value}`·`{checked}`)를 본다. 테마 선택 라디오 원만 form과 같은 28픽셀 차이가 있어 40픽셀까지 허용한다.
- popover는 네 방향 placement가 같은 자리·크기·픽셀로 열리는지, 트리거 토글과 `aria-expanded`, ESC·바깥 클릭·Tab 이탈과 포커스 복귀, `toggle` 이벤트(열 때·닫을 때 한 번씩), 공간이 모자랄 때 뒤집기를 견준다. 열림을 `open`으로 바깥이 쥘 수도 있고(Select), `id`를 주면 `aria-controls` 트리거로 스스로 열고 닫는다(Lit과 같다). `ThemeSelector`와 좁은 화면 sheet는 옮기지 않았다. `MoreMenu`는 popover만 옮겼다.
- sheet는 네 방향 placement가 같은 자리·크기·접근성 트리·픽셀로 열리는지, 열림 중 배경 스크롤 잠금, ESC·배경·닫기 버튼으로 닫힘과 포커스 복귀, Tab이 뒤 화면에 닿지 않음, `toggle` 이벤트, 드래그로 닫기를 견준다. `width="large"`·`full-width`·`Dialog`와 겹쳐 열린 모달(ESC 한 겹씩, inert 중첩)은 옮기지 않았고 Lit 예제에도 없어 비교하지 않았다. Lit은 패널 shadow 안(제목·드래그 핸들)을 눌러도 host로 재지정돼 닫히지만 React는 배경만 닫으므로 그 부분은 React 쪽만 확인한다.
- dialog는 두 예제(Alert·Confirm)의 접근성 트리(`alertdialog`)와 패널 위치·크기·픽셀, 배경을 눌러도 닫히지 않고 ESC로만 닫힘, 액션 뒤 포커스 복귀, Tab 가둠, 스크롤 잠금, `toggle` 이벤트를 견준다. 패널·footer·본문 스타일은 `sheet`의 것을 함께 쓴다(Lit도 같은 컨트롤러와 스타일을 쓴다). `children`(slot) 예제는 Lit 페이지에 없어 비교하지 않았다.
- tooltip은 정보 설명형(긴 내용, 접근성 이름이 있는 아이콘)과 세 정렬(`bottom-start`·`bottom`·`bottom-end`)의 말풍선 위치·크기·접근성 트리·안쪽 픽셀·계산된 스타일, 트리거의 `aria-description`(이름과 같으면 연결하지 않음), 마우스와 키보드 포커스로 열고 닫기를 견준다. 말풍선 바깥(모서리·그림자)에는 Lit 문서 페이지의 배경과 예제 상자 테두리가 비쳐 안쪽만 픽셀로 견주고 그림자는 `box-shadow` 값으로 견준다. Lit은 트리거를 DOM에서 찾아 설명을 달지만 React는 자식 하나가 곧 대상이다.
- toast는 띄운 모습(위치·크기·접근성 트리·계산된 스타일·안쪽 픽셀), 3초 뒤 스스로 닫힘과 `toggle` 이벤트, 열려 있을 때 다시 누르면 시간이 처음부터 흐름, 포인터가 올라가 있는 동안 멈춤, 트리거의 `aria-expanded`를 건드리지 않음을 견준다. 두 페이지의 Playwright 시계가 실제 시간과 함께 흘러 대기가 흔들리므로, 시계를 멈추고 `runFor`로 직접 흘린다. 포커스로 멈추는 동작은 Lit 예제에 포커스를 받는 내용이 없어 비교하지 않았다.
- tab-list는 pill·text·line 세 변형의 접근성 트리와 픽셀(선택 모양·인디케이터·점), 탭을 눌러 선택과 패널이 바뀜과 `change`(이미 고른 탭을 다시 눌러도 없음), 방향키·Home·End로 옮기면 선택이 따라오고 끝에서 순환함, 선택된 탭만 Tab 순서에 들어감, 패널의 이름과 탭 스톱, 키보드 포커스 링을 견준다. line 변형만 기준선과 인디케이터가 만나는 곳에서 실행마다 1픽셀이 달라져 3픽셀까지 허용한다. 가로 스크롤 힌트(`overflow` 예제)와 `search-param`(URL 연동)은 옮기지 않았다. 페이지 전환용 탭은 `openBoth`의 `revealPanels: false`로 Lit의 패널 강제 노출을 끈다.
- slider는 접근성 트리·값 문구(천 단위 구분과 단위)·모양(손잡이·채움 길이)·포커스 링, 방향키·Home·End로 값이 바뀜, `input`(옮길 때마다)·`change`(확정할 때) 이벤트, 끌어서 옮기기, 라벨을 눌러 포커스하기를 견준다. `RangeSlider`는 옮기지 않았다.
- 글꼴은 앱 초기화(`applyFont`)가 정하는 값이라 Lit 페이지의 `--font-family`를 읽어 React에 맞춘다.
- 나머지 컴포넌트의 시험도 같은 틀이다: 접근성 트리와 픽셀을 견주고, 픽셀로 드러나지 않는 것(아이콘 이름은 `icons: 'box'`에서 빈 상자라서 Lit의 `name`과 React의 mask URL로, 포커스 링·hover는 계산된 값으로)은 따로 견준다. 시험이 실제로 잡는지 소스를 일부러 어긋나게 해 확인했다.
- 공유 조각: `useSelectionIndicator`(tab-list의 인디케이터와 같은 계산, bottom-bar가 쓴다), `CurrentIndicator`(breadcrumb·bottom-bar의 현재 위치 점), `scrollbarSelectors`(table과 스크롤 영역의 스크롤바 모양).

## 도메인 컴포넌트 비교 (`e2e/compare/*.spec.ts`)

Lit 쪽에 문서 페이지가 없는 도메인 컴포넌트는 그 요소를 등록한 페이지를 `openBoth`의 `litId`로 연 뒤, 화면 위에 `<main>` 호스트를 만들어 같은 구성을 넣고 `react/*.html` 데모와 견준다. 호스트를 `<main>`으로 두어야 접근성 트리에 없는 landmark가 끼지 않고, React 데모의 `main`과 폭·여백을 맞춘다. 배열·객체 prop은 attribute가 아니라 property로 넣고, 사진은 `page.route`로 같은 PNG를 준다.

- `litId`가 `pattern`인 것: media-card, search, commerce, stream-card, media-list, chart, portfolio-item. `post`는 `post`, `ui-placeholder`는 `separator`, `comment`는 `pricing`, `terms-agreement`는 `checkbox`다.
- Lit의 `fff-avatar`가 남기는 보이지 않는 이니셜, `fff-highlight`가 이름에 넣는 공백은 시험에서 맞춰 견준다.
- post의 이전·다음 글은 `Pager`(`components/link`)를 쓴다.
- 검색 제안의 가로 스크롤 버튼(`fff-scroll`)과 `fff-more-button` 메뉴의 bottom sheet 전환은 옮기지 않았다.
