#!/usr/bin/env bash
# Build rồi đẩy bản build lên nhánh gh-pages. Token đọc từ .env (GH_TOKEN), không ghi vào git.
set -euo pipefail
cd "$(dirname "$0")/.."
set -a; . ./.env; set +a
npm test
npm run build
out=$(mktemp -d)
trap 'rm -rf "$out"' EXIT
cp -r dist/. "$out"
touch "$out/.nojekyll"
name=$(git config user.name) email=$(git config user.email) url=$(git remote get-url origin)
cd "$out"
git init -q -b gh-pages
git add -A
git -c user.name="$name" -c user.email="$email" commit -q -m "Bản build $(date +%F)"
git -c credential.helper= -c credential.helper='!gh auth git-credential' push -q --force "$url" gh-pages
