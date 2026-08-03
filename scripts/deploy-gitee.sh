#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
GITEE_REPO="${GITEE_REPO:-https://gitee.com/xi_wei/sagittarius1.git}"
PAGES_BRANCH="${PAGES_BRANCH:-gh-pages}"

cd "$ROOT"

echo "→ Building for Gitee Pages (BASE_PATH=/sagittarius1/)..."
BASE_PATH=/sagittarius1/ npm run build

WORK_DIR="$(mktemp -d)"
trap 'rm -rf "$WORK_DIR"' EXIT

cp -R dist/. "$WORK_DIR/"
cd "$WORK_DIR"

git init -b "$PAGES_BRANCH"
git add -A
git commit -m "Deploy to Gitee Pages"

echo "→ Pushing to $GITEE_REPO ($PAGES_BRANCH)..."
git push -f "$GITEE_REPO" "$PAGES_BRANCH"

echo ""
echo "Done. Enable Gitee Pages: 仓库 → 服务 → Gitee Pages → 分支 $PAGES_BRANCH → 目录 /"
echo "Site URL: https://xi_wei.gitee.io/sagittarius1/"
