#!/usr/bin/env bash
# Called by changesets/action as its publish command.
# Publishes packages/inkwire with npm (trusted publishing over GitHub OIDC)
# instead of `changeset publish`, then tags the release the way changesets does.
set -euo pipefail
VERSION=$(node -p "require('./packages/inkwire/package.json').version")
if npm view "inkwire@$VERSION" version >/dev/null 2>&1; then
  echo "inkwire@$VERSION is already on npm, nothing to publish"
  exit 0
fi
(cd packages/inkwire && npm publish --provenance --access public)
git tag "inkwire@$VERSION"
# changesets/action reads this line to push the tag and create the GitHub release.
echo "New tag: inkwire@$VERSION"
