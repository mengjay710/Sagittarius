#!/usr/bin/env bash
# Build static site for domestic hosting (EdgeOne Pages, OSS, etc.)
# Gitee Pages has been discontinued — use this script instead.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUTPUT="${ROOT}/sagittarius-dist.zip"

cd "$ROOT"

echo "→ Building static site (BASE_PATH=/ for root hosting)..."
BASE_PATH=/ npm run build

echo "→ Packaging dist/ → sagittarius-dist.zip ..."
rm -f "$OUTPUT"
(cd dist && zip -r "$OUTPUT" .)

echo ""
echo "Done. Upload sagittarius-dist.zip to one of:"
echo "  • EdgeOne Pages Drop: https://pages.edgeone.ai/zh/use-cases/free-static-hosting"
echo "  • Tencent EdgeOne:    https://edgeone.cloud.tencent.com/pages"
echo "  • Aliyun OSS (HK):    static website hosting, no ICP required for HK region"
