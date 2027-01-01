#!/usr/bin/env bash
# Rebuild the knowledge skills from their sources, so they stay current.
#
#   scripts/refresh-knowledge.sh [work dir]
#
# Sources: webship-js and every @webship-js/*-steps pack from npm, the two books from
# github.com/webship. WEBSHIP_SITE_SOURCES may point at the webship.co generator sources
# (the *-steps-docs.json, book-docs-*.json and workspace-docs.json files) to add the
# links of each docs page and the Workspace index; without it those links stay generic.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
WORK="${1:-$(mktemp -d)}"
"$HERE/fetch-sources.sh" "$WORK"
node "$HERE/build-knowledge.mjs" --work "$WORK" ${WEBSHIP_SITE_SOURCES:+--site "$WEBSHIP_SITE_SOURCES"}
echo "Knowledge rebuilt. Review with: git diff --stat skills/ knowledge-sources.json"
