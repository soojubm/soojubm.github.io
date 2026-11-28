# 패키지 관리

- `package.json`은 허용 범위를 적고 `package-lock.json`은 실제 설치본을 적는다. 직접 의존성보다 전이 의존성이 훨씬 많고, 그 버전이 기록되는 곳은 lock 파일뿐이다.
- lock 파일은 최초 설치 시점의 해석 결과이며 이후 추가한 패키지만 덧붙는다. 범위 안에 새 버전이 나와도 스스로 갱신되지 않고 낡은 쪽으로 굳으므로, `npm audit fix`나 `npm update`로 범위를 다시 해석한다.
- lock 파일은 커밋하고 손으로 편집하지 않는다. CI는 `npm install` 대신 `npm ci`를 써서 lock과 `package.json`이 어긋나면 실패하게 한다.
- 버전에서 `^`를 빼지 않는다. 고정해도 직접 의존성만 묶이고 전이 의존성은 lock이 이미 책임지는 반면, 중복 설치가 생기고 범위 안에서 해결되는 보안 패치를 손으로 옮겨야 한다.
- lock 파일이 커밋돼 있으면 `^`가 있어도 `npm install`은 버전을 올리지 않는다. 버전은 `npm update`나 `npm install <pkg>@latest`로만 움직인다.
- 특정 전이 의존성의 버전을 강제해야 하면 `overrides`를 쓴다.
- 타입 패키지(`@types/*`)는 컴파일 타임에만 쓰이므로 `devDependencies`에 둔다.
