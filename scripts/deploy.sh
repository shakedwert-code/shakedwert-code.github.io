#!/bin/sh
# Builds the site and publishes it to the gh-pages branch, which GitHub Pages serves.
#
# Only files that changed are uploaded: a small local copy of gh-pages (its file list, not
# the files themselves) is kept between runs, and each publish is added on top of it. If
# that copy can't be updated, the whole site is uploaded, as before.
set -e
cd "$(dirname "$0")/.."
npm run build
touch dist/.nojekyll   # without it GitHub skips the _astro folder

root=$(pwd)
url=$(git remote get-url origin)
name=$(git config user.name)
email=$(git config user.email)
cache="$root/node_modules/.cache/gh-pages.git"

if [ ! -d "$cache" ]; then
	git init -q --bare "$cache"
	git --git-dir="$cache" config core.repositoryformatversion 1
	git --git-dir="$cache" config extensions.partialClone origin
	git --git-dir="$cache" remote add origin "$url"
	git --git-dir="$cache" config remote.origin.promisor true
	git --git-dir="$cache" config remote.origin.partialclonefilter blob:none
fi
git --git-dir="$cache" remote set-url origin "$url"

export GIT_DIR="$cache" GIT_WORK_TREE="$root/dist"
parent=
if git fetch -q --depth=1 --filter=blob:none origin +gh-pages:refs/remotes/origin/gh-pages; then
	parent=$(git rev-parse refs/remotes/origin/gh-pages)
fi

rm -f "$cache/index"
git add -A
tree=$(git write-tree)
commit=$(git -c user.name="$name" -c user.email="$email" commit-tree "$tree" ${parent:+-p "$parent"} -m "Publish site")
git push -f -q origin "$commit:refs/heads/gh-pages"
echo "Published."
