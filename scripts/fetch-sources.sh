#!/usr/bin/env bash
# Fetch the public sources of the knowledge skills into a work folder:
# webship-js and every @webship-js/*-steps pack from npm, the two books from GitHub.
#   scripts/fetch-sources.sh <work dir>
set -euo pipefail
WORK="${1:?usage: fetch-sources.sh <work dir>}"
mkdir -p "$WORK/npm" "$WORK/packs"
cd "$WORK"

unpack() { # <npm spec> <target dir>
  local spec="$1" target="$2" tgz
  tgz="$(cd npm && npm pack "$spec" --silent 2>/dev/null | tail -1)"
  rm -rf "$target" && mkdir -p "$target"
  tar -xzf "npm/$tgz" -C "$target" --strip-components=1
}

unpack webship-js "$WORK/webship-js"

npm search --json --searchlimit 500 "@webship-js" \
  | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{for(const p of JSON.parse(s))if(/^@webship-js\/[a-z0-9-]+-steps$/.test(p.name))console.log(p.name)})' \
  | sort -u > packs.txt
while read -r name; do
  unpack "$name" "$WORK/packs/${name#@webship-js/}" || echo "skip $name" >&2
done < packs.txt

for repo in automated-functional-testing-recipes the-art-of-releasing; do
  rm -rf "$WORK/$repo"
  git clone -q --depth 1 "https://github.com/webship/$repo.git" "$WORK/$repo"
done
echo "Sources in $WORK: webship-js $(node -p "require('$WORK/webship-js/package.json').version"), $(wc -l < packs.txt) packs, 2 books."
