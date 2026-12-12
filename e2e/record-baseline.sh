#!/usr/bin/env bash
# 커밋된 HEAD를 임시 폴더에 풀어 그 소스로 기준선을 만들고, 결과만 e2e/__snapshots__로 가져온다.
# 작업 트리에 고치던 변경이 섞이지 않게 하려는 것이므로, 변경을 비교할 기준을 새로 잡을 때 쓴다.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

git -C "$ROOT" archive HEAD | tar -x -C "$WORK"
ln -s "$ROOT/node_modules" "$WORK/node_modules"
cp -R "$ROOT/e2e" "$WORK/e2e"
rm -rf "$WORK/e2e/__snapshots__"
cp "$ROOT/playwright.config.ts" "$WORK/"
(cd "$WORK" && node scripts/build-component-manifest.mjs)

# 작업 트리 서버(9200)와 겹치지 않게 다른 포트를 쓴다.
(cd "$WORK" && E2E_PORT=9201 npx playwright test e2e/aria.spec.ts e2e/visual.spec.ts --update-snapshots=all --reporter=line) || true

rm -rf "$ROOT/e2e/__snapshots__"
cp -R "$WORK/e2e/__snapshots__" "$ROOT/e2e/__snapshots__"
echo "기준선을 $(git -C "$ROOT" log -1 --format='%h %s')에서 만들었습니다."
