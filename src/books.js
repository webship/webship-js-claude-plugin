// The two books, read on demand from their public repositories (they are not bundled:
// both are copyright Rajab Natshah, all rights reserved). A chapter is fetched once and
// kept in the plugin's data folder (or the temp folder) for a day.

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

export const BOOKS = {
  'automated-functional-testing-recipes': { title: 'Automated Functional Testing Recipes', branch: '1.1.x' },
  'the-art-of-releasing': { title: 'The Art of Releasing', branch: '1.0.x' },
};

const URI = /^webshipjs:\/\/books\/([a-z0-9-]+)\/([a-z0-9][a-z0-9-]*)$/;
const DAY = 24 * 60 * 60 * 1000;

export const rawUrl = (book, chapter) => `https://raw.githubusercontent.com/webship/${book}/${BOOKS[book].branch}/chapters/${chapter}.md`;

function cacheDir() {
  const base = process.env.CLAUDE_PLUGIN_DATA || path.join(os.tmpdir(), 'webship-js-claude-plugin');
  const dir = path.join(base, 'books');
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

export function parseBookUri(uri) {
  const m = String(uri || '').match(URI);
  if (!m || !BOOKS[m[1]]) return null;
  return { book: m[1], chapter: m[2] };
}

export async function readChapter(uri, { fetchImpl = globalThis.fetch } = {}) {
  const p = parseBookUri(uri);
  if (!p) throw new Error(`Not a book chapter: ${uri}`);
  const file = path.join(cacheDir(), `${p.book}--${p.chapter}.md`);
  if (fs.existsSync(file) && Date.now() - fs.statSync(file).mtimeMs < DAY) return fs.readFileSync(file, 'utf8');
  const res = await fetchImpl(rawUrl(p.book, p.chapter));
  if (!res.ok) throw new Error(`${rawUrl(p.book, p.chapter)} answered ${res.status}`);
  const text = await res.text();
  fs.writeFileSync(file, text);
  return text;
}

export const bookTemplates = [{
  uriTemplate: 'webshipjs://books/{book}/{chapter}',
  name: 'book-chapter',
  title: 'A chapter of a Webship book',
  description: 'One chapter of Automated Functional Testing Recipes (book automated-functional-testing-recipes, branch 1.1.x) or The Art of Releasing (book the-art-of-releasing, branch 1.0.x), read from its public repository. chapter is the file name without .md, such as ch07-waiting-dynamic-content. The book skills list the chapters.',
  mimeType: 'text/markdown',
  match: (uri) => Boolean(parseBookUri(uri)),
  read: (uri) => readChapter(uri),
}];
