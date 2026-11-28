# fff

**Fewer decisions, Faster releases, Faster learning.**

제품을 만들 때 반복되는 결정을 규칙으로 줄이는 디자인 시스템입니다. 컴포넌트가 상호작용 상태와 접근성 의미를 스스로 책임지고, 화면은 토큰과 규칙으로 조립합니다. 화면을 만드는 사람은 같은 결정을 되풀이하지 않고 제품의 문제에 집중할 수 있습니다. 이름 fff는 위 세 문장의 머리글자입니다.

- 사이트: https://soojubm.github.io
- 규칙 문서: [GUIDELINES.md](GUIDELINES.md)

## 구성

| 영역                                                 | 내용                                                           |
| ---------------------------------------------------- | -------------------------------------------------------------- |
| [Foundations](https://soojubm.github.io/layout.html) | Layout, Interaction, Pattern, Content 규칙                     |
| [Tokens](https://soojubm.github.io/tokens.html)      | 색·크기·간격·테두리·글자·재질 토큰과 그 계층                   |
| [Components](https://soojubm.github.io/button.html)  | 컴포넌트마다 예제·코드·props·토큰·가이드를 한 페이지에 둔 문서 |
| [Pages](https://soojubm.github.io/checkout.html)     | Checkout, Chat, Dashboard처럼 컴포넌트를 조립한 화면 예제      |

## 원칙

- **Constraint-driven design**: 디자인의 문제는 선택지가 부족한 것이 아니라 너무 많은 것입니다. 제약은 선택지를 줄여 주는 설계의 출발점입니다.
- **Lean design**: 디자인 시스템의 목적은 체계를 구축하는 것이 아니라 제품 개발을 더 효율적으로 만드는 것입니다. 있음직한 것을 미리 설계하지 않습니다.
- **Rule-based design**: 해결하려는 문제는 인터페이스 자체가 아니라 제품을 만드는 과정에서 반복되는 불필요한 의사결정입니다. 반복되는 문제는 규칙으로 명문화합니다.

패턴에서 출발해 반복되는 구조와 동작을 컴포넌트로 추출하고, 실제 요구가 생길 때 토큰·컴포넌트·레이아웃을 확장합니다.

## 설계 결정

### 상호작용 상태는 컴포넌트가 소유합니다

popover와 sheet는 열기와 닫기, 바깥 클릭·ESC·backdrop 닫기, ARIA 상태 반영을 스스로 처리합니다. 트리거는 `aria-controls`로 대상을 가리키기만 하므로, 사용하는 쪽은 같은 로직을 다시 만들지 않습니다. 컴포넌트가 스스로 상태를 바꾸면 이벤트로 알려 사용하는 쪽이 자기 상태를 맞출 수 있습니다.

```html
<fff-button aria-controls="menu-popover" aria-haspopup="menu">더보기</fff-button>
<fff-popover id="menu-popover" placement="bottom-start">…</fff-popover>
```

### 테마는 Semantic Token만 바꿉니다

Primitive Token은 값을, Semantic Token은 그 값이 화면에서 맡는 역할을, Component Token은 컴포넌트마다 조정할 자리를 맡습니다. Primitive Token은 테마와 무관한 고정값이고 테마는 Semantic Token만 재정의하므로, 테마를 추가해도 컴포넌트 코드는 바뀌지 않습니다. Component Token은 사용하는 쪽이 조정할 시각 규칙이 있을 때만 만들고, 값을 적용하는 CSS 속성으로 이름 짓습니다(`-background-color`, `-border-radius`). 사이트 상단의 테마 버튼으로 같은 화면을 다른 테마로 바꿔 볼 수 있습니다.

### 그림자와 겹침 순서는 역할로 고릅니다

그림자·blur·반투명은 `--material-*` 티어 토큰으로만 씁니다. z-index도 숫자 대신 popover·sheet·chrome·tooltip·toast 같은 역할 그룹 토큰으로 지정하므로, 요소의 역할만 고르면 sheet 안에서 연 popover가 sheet 위에 보입니다.

### 문서가 코드와 어긋나지 않게 도구로 막습니다

- props 표는 컴포넌트의 `@property` 선언을 읽어 만든 manifest에서 가져옵니다.
- 문서가 소개하는 토큰이 실제로 선언되어 있는지 `npm run check:docs`가 확인합니다.
- 문서 페이지 목록은 `src/sitemap.ts`가 정하고, webpack entry·사이드바·검색 인덱스를 모두 여기서 만듭니다.

### 접근성 의미는 표준 attribute로 표현합니다

네이티브·ARIA attribute를 별칭 prop 없이 그대로 공개 API로 씁니다. 접힌 내용에는 `inert`를 적용해 탭 순서에서 빼고, 사이트 내비게이션은 list로, `menu`는 실행하는 명령 목록에만 씁니다.

## 기술 스택

- 컴포넌트: Lit 3, TypeScript
- 빌드: webpack 5 (페이지마다 entry를 둔 MPA)
- 검색: Pagefind
- 코드 강조: Prism
- 검사: ESLint(lit, lit-a11y, wc), Stylelint, Prettier
- 배포: GitHub Actions, GitHub Pages

## 구조

각 페이지는 독립된 HTML입니다. webpack이 `src/sitemap.ts`의 페이지마다 entry와 HTML을 만들고, 페이지 이동은 클라이언트 라우터 없이 일반 링크로 합니다. 각 페이지 스크립트는 공통 레이아웃(`src/components/layouts/base-layouts.ts`) 안에 본문을 렌더합니다.

```text
src/
├── components/
│   ├── common/       기반 컴포넌트
│   ├── overlay/      화면 위로 뜨는 표면
│   ├── indicators/   선택·펼침·목록·단계를 나타내는 표시
│   ├── layouts/      페이지 골격
│   └── domains/      한 도메인에서만 쓰는 컴포넌트
├── controllers/      여러 컴포넌트가 함께 쓰는 동작
├── pages/            페이지 entry
├── stylesheets/      전역 토큰과 테마
└── sitemap.ts        문서 페이지 목록
scripts/              manifest 생성, 검색 인덱스, 문서 검사, 정적 자산 복사
```

## 실행

Node 22 이상에서 동작합니다.

```bash
npm install     # postinstall이 props manifest를 만듭니다
npm start       # http://localhost:9000
npm run build   # build/에 정적 사이트를 만듭니다
```

검사 명령은 `npm run typecheck`, `npm run lint`, `npm run lint:css`, `npm run check:docs`입니다. 의존성 관리 원칙은 [docs/package-management.md](docs/package-management.md)에 있습니다.

## 작업 방식

규칙은 [GUIDELINES.md](GUIDELINES.md)에 문서로 정해 둡니다. 2026년 5월부터는 이 규칙을 따르는 Claude Code와 함께 구현했고, 커밋의 `Co-Authored-By`가 그 기록입니다. `CLAUDE.md`와 `AGENTS.md`는 모두 이 문서를 가리킵니다.
