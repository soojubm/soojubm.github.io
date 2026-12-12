# React 시험 (button, icon-button)

Lit 구현을 React로 다시 쓸 때의 변환 규칙을 `button`과 `icon-button`(icon, tooltip 포함)으로 시험한 폴더다. 스타일은 vanilla-extract를 쓴다.

```bash
npm --prefix react install
npm --prefix react run dev      # http://localhost:9300/button.html, icon-button.html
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
- `Icon`의 `size`: 데모가 쓰지 않아 비교하지 않았다.
- `aria-current`의 현재 위치 점(`fff-current-indicator`).

## 비교 테스트 (`e2e/compare/button.spec.ts`)

- 같은 라벨의 버튼을 역할과 이름으로 찾아 계산된 스타일이 같은지 본다.
- React 버튼을 Lit 버튼과 같은 화면 좌표에 놓고 같은 영역의 픽셀이 같은지 본다.
- hover 테두리, 키보드 포커스 링, 클릭·Enter·Space, disabled를 견준다.
- icon-button은 아이콘을 글자색으로 채운 칸으로 바꿔 픽셀까지 견준다. 말풍선은 문서 위치가 서로 달라 트리거 기준 상대 위치·크기와 스타일을 견주고, `bottom`·`bottom-start` 정렬과 hover·포커스·설명 연결을 본다.
- 글꼴은 앱 초기화(`applyFont`)가 정하는 값이라 Lit 페이지의 `--font-family`를 읽어 React에 맞춘다.
