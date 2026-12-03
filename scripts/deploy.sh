#!/bin/sh
# Builds the site and publishes it to the gh-pages branch, which GitHub Pages serves.
set -e
cd "$(dirname "$0")/.."
npm run build
touch dist/.nojekyll   # without it GitHub skips the _astro folder
cd dist
rm -rf .git
git init -q -b gh-pages
git add -A
git -c user.name="$(git -C .. config user.name)" -c user.email="$(git -C .. config user.email)" commit -q -m "Publish site"
git push -f -q "$(git -C .. remote get-url origin)" gh-pages
rm -rf .git
echo "Published."
