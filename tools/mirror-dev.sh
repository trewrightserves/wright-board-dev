#!/usr/bin/env bash
# MotherBoard production-to-development mirror.
# Parts: resolve clones, copy site files, then commit and push the dev clone.
# Run: bash tools/mirror-dev.sh from any directory after creating ../wright-board-dev.
# Invariant: dev must never drift from production except its own CNAME.
# Test: bash -n tools/mirror-dev.sh. Do not run until the dev clone exists.

# Mirror flow: fail before copying if either clone is unavailable, then sync exactly.
# Invariants: preserve both Git histories and the dev CNAME; keep verify leftovers local.
# Tests: syntax only for Pass 26; rsync and push are intentionally not executed.
set -euo pipefail

SOURCE_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)"
DEV_DIR="${SOURCE_DIR}/../wright-board-dev"
SOURCE_HASH="$(git -C "$SOURCE_DIR" rev-parse --short HEAD)"

# Require an existing sibling clone so a misspelled target cannot become a new mirror.
test -d "$DEV_DIR"
test "$(git -C "$DEV_DIR" rev-parse --show-toplevel)" = "$(cd -- "$DEV_DIR" && pwd)"

# Deletion is limited to mirrored site files; excluded metadata and CNAME stay protected.
rsync -av --delete \
  --exclude='.git' \
  --exclude='/CNAME' \
  --exclude='/tools/verify/node_modules/' \
  --exclude='/tools/verify/out*' \
  --exclude='/tools/verify/pass25-nav-shot.mjs' \
  "$SOURCE_DIR/" "$DEV_DIR/"

# Stage the complete mirror; an unchanged mirror needs no duplicate commit or push.
cd -- "$DEV_DIR"
git add -A
if ! git diff --cached --quiet; then
  git commit -m "Mirror mothering.app @ ${SOURCE_HASH}"
  git push
fi
