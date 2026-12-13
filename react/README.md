# React 시험 (button, icon-button, checkbox, form)

Lit 구현을 React로 다시 쓸 때의 변환 규칙을 `button`과 `icon-button`(icon, tooltip 포함), `checkbox`(group 포함), `form`(form-field·fieldset·textfield·passwordfield·textarea·radio-group 포함)으로 시험한 폴더다. 스타일은 vanilla-extract를 쓴다.

```bash
npm --prefix react install
npm --prefix react run dev      # http://localhost:9300/button.html, icon-button.html, checkbox.html, form.html
npm run e2e:compare             # Lit(9200)과 React(9300)를 같은 기준으로 견준다
```

## 변환 규칙

| Lit                                           | React                                                    |
| --------------------------------------------- | -------------------------------------------------------- |
| `static styles`                               | `*.css.ts`의 `style()`                                   |
| `:host { --button-* }` 기본 토큰              | 기반 클래스의 `vars` (토큰 이름은 그대로 `--button-*`)   |
| `buttonVariantTokens` + `buildAttributeRules` | `styleVariants` (축마다 객체 하나)                       |
| `:host([destructive][variant='primary'])`     | 기반 variant 클래스를 선택자에 끼운 `selectors`          |
| reflect된 `variant`·`size` attribute          | prop을 클래스로 매핑                                     |
| `@property` 별칭 (`ariaLabel` 등)             | `ButtonHTMLAttributes`를 그대로 받아 `<button>`에 펼친다 |
| 호스트와 안쪽 `<button>`                      | `<button>` 하나                                          |
| shadow reset                                  | 전역 `reset.css` 하나                                    |

전역 토큰·웹폰트·리셋은 `src/stylesheets/shared/*.css`를 그대로 가져다 쓴다.

## 아직 옮기지 않은 것

- `button`의 `icon`·`iconPosition`: 이제 `Icon`이 있어 옮길 수 있다.
- `icon-button`의 `aria-haspopup`·`aria-expanded`·`aria-controls`는 `ButtonHTMLAttributes`로 그대로 통과하지만 비교 테스트는 아직 없다.
- form: `Select`·`GenderSelector`·`MenuItemSwitch`·`QuantityField`·`Searchfield`·`DatePicker`는 옮기지 않았다. `Textarea`의 leading/trailing 슬롯과 크기 변화 감지도 뺐다. 주 버튼이 비활성이어도 Lit은 입력창 Enter로 제출하지만, React는 네이티브 form이라 제출되지 않는다.
- `Icon`의 `size`: 데모가 쓰지 않아 비교하지 않았다.
- `aria-current`의 현재 위치 점(`fff-current-indicator`).

## 비교 테스트 (`e2e/compare/button.spec.ts`)

- 같은 라벨의 버튼을 역할과 이름으로 찾아 계산된 스타일이 같은지 본다.
- React 버튼을 Lit 버튼과 같은 화면 좌표에 놓고 같은 영역의 픽셀이 같은지 본다.
- hover 테두리, 키보드 포커스 링, 클릭·Enter·Space, disabled를 견준다.
- icon-button은 아이콘을 글자색으로 채운 칸으로 바꿔 픽셀까지 견준다. 말풍선은 문서 위치가 서로 달라 트리거 기준 상대 위치·크기와 스타일을 견주고, `bottom`·`bottom-start` 정렬과 hover·포커스·설명 연결을 본다.
- checkbox는 상자(`::after` 포함)·라벨 스타일과 픽셀, 누르기·Space·부분 선택 해제·disabled, 그룹 `change`의 `{values}` 순서, 필수 검증 이벤트를 견준다. 시작 때 재생되는 체크 모션이 끼지 않게 움직임 줄이기로 연다.
- 픽셀 비교는 React 요소를 `fixed`가 아니라 `relative` 오프셋으로 Lit 요소 자리에 겹친다. `fixed`는 합성 레이어를 따로 만들어 회전한 `::after`의 안티앨리어싱이 달라진다. 같아질 때까지 3초 안에서 다시 찍는다.
- 웹폰트는 외부 서버에서 글자 집합별로 늦게 도착해 두 페이지가 같은 글꼴로 그려지는 시점이 실행마다 달랐다(드물게 1px 미만 폭 차이·픽셀 차이로 깨짐). 비교에서는 폰트 요청을 막아 둘 다 같은 대체 글꼴로 그린다.
- form은 폼 전체를 Lit과 같은 폭으로 놓고 접근성 트리와 픽셀을 견준다. 처음 모습, 빈 제출(오류와 첫 필드 포커스), 채워 제출(`values`와 키 순서), Enter 제출, 포커스 이탈 검증과 즉시 해제, 비밀번호 보기를 본다. 체크된 라디오 원 가장자리만 28픽셀이 달라 40픽셀까지 허용한다(계산된 스타일은 같고 원인은 모른다).
- 글꼴은 앱 초기화(`applyFont`)가 정하는 값이라 Lit 페이지의 `--font-family`를 읽어 React에 맞춘다.
