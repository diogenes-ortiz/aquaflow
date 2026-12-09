#!/usr/bin/env bash
# Build y publicación en la rama gh-pages (GitHub Pages).
set -e
cd "$(dirname "$0")"
npm run build
touch dist/.nojekyll
cd dist
rm -rf .git
git init -q -b gh-pages
git add -A
git commit -qm "deploy $(date +%F_%H%M)"
git push -f "$(cd .. && git remote get-url origin)" gh-pages
rm -rf .git
echo "Publicado: https://diogenes-ortiz.github.io/aquaflow/"
