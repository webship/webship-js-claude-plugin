#!/usr/bin/env node
// Build the knowledge skills from their sources (see scripts/refresh-knowledge.sh).
//
//   node scripts/build-knowledge.mjs --work <dir from fetch-sources.sh> [--site <webship.co private/ dir>]
//
// Writes, under skills/:
//   webship-js-docs/        the Webship JS 2.0.x docs (webship-js docs/, MIT) and one steps page per step file
//   webship-js-step-packs/  one page per @webship-js/*-steps pack, its steps read from the published package (MIT)
//   automated-functional-testing-recipes/references/  the book's chapter and recipe index (titles and links only)
//   the-art-of-releasing/references/                  the book's chapter index (titles and links only)
// The books are "all rights reserved": only their table of contents is written here; the
// chapters are read on demand from the public repositories (see each book skill).

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { parseStepFile } from '../src/steps.js';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = Object.fromEntries(process.argv.slice(2).reduce((a, v, i, all) => (v.startsWith('--') ? [...a, [v.slice(2), all[i + 1]]] : a), []));
const WORK = args.work && path.resolve(args.work);
if (!WORK || !fs.existsSync(WORK)) { console.error('usage: build-knowledge.mjs --work <dir> [--site <dir>]'); process.exit(1); }
const SITE = args.site && fs.existsSync(args.site) ? path.resolve(args.site) : null;
const TODAY = new Date().toISOString().slice(0, 10);
const SITE_URL = 'https://webship.co';
const SKILLS = path.join(ROOT, 'skills');

const read = (f) => fs.readFileSync(f, 'utf8');
const json = (f) => JSON.parse(read(f));
const write = (f, s) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s.replace(/\n{3,}/g, '\n\n').replace(/\s*$/, '\n')); };
const clean = (dir) => { fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true }); };
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const firstSentence = (s) => { const m = String(s || '').replace(/\s+/g, ' ').match(/^(.{20,260}?[.!?])(\s|$)/); return m ? m[1] : String(s || '').replace(/\s+/g, ' ').slice(0, 200); };
// A pack's purpose in a few words: what it covers, without the shared boilerplate.
const short = (d) => {
  const t = String(d || '').replace(/\s+/g, ' ').replace(/\|/g, '/').replace(/,? ?(a pack|a plugin for|for) webship-js.*$/i, '').replace(/, a pack$/i, '').replace(/^(Cucumber )?step definitions (for|of) /i, '');
  return t.length > 70 ? `${t.slice(0, 67).replace(/\s+\S*$/, '')}...` : t;
};
const header = (title, source) => `# ${title}\n\n> Source: ${source}. Generated ${TODAY} by scripts/refresh-knowledge.sh.\n`;

/** A table of contents for a long reference file (Agent Skills: files over 100 lines get one). */
function withContents(md) {
  const lines = md.split('\n');
  if (lines.length <= 100) return md;
  const heads = { 2: [], 3: [] };
  let fence = false;
  for (const l of lines) {
    if (/^```/.test(l)) fence = !fence;
    const m = !fence && l.match(/^(##|###) (.+)$/);
    if (m && m[2] !== 'Contents') heads[m[1].length].push(m[2]);
  }
  const list = heads[2].length >= 2 ? heads[2] : heads[3];
  if (!list.length) return md;
  // Right after the title and the source line, so a partial read sees it.
  const src = lines.findIndex((l) => l.startsWith('> Source:'));
  const at = src >= 0 ? src + 1 : 1;
  return [...lines.slice(0, at), '', '## Contents', '', ...list.map((h) => `- ${h}`), '', ...lines.slice(at)].join('\n');
}

const stepLine = (s) => s.examples[0] || `${s.keyword} ${s.pattern}`;
function stepsMarkdown(steps, linkFor = () => null) {
  return steps.map((s) => {
    const link = linkFor(s);
    const out = [`### ${stepLine(s)}`, ''];
    if (s.description) out.push(s.description, '');
    out.push('```gherkin', ...s.examples.slice(0, 6), '```', '', `Pattern: \`${s.pattern}\``);
    if (link) out.push('', `Docs: ${link}`);
    return out.join('\n');
  }).join('\n\n');
}

// ---------------------------------------------------------------- webship-js docs
function buildDocs() {
  const pkgDir = path.join(WORK, 'webship-js');
  const pkg = json(path.join(pkgDir, 'package.json'));
  const src = `webship-js ${pkg.version} (npm, MIT), github.com/webship/webship-js branch 2.0.x`;
  const out = path.join(SKILLS, 'webship-js-docs', 'references');
  clean(out);
  const docs = [];
  const docsDir = path.join(pkgDir, 'docs');
  const addDoc = (file, name) => {
    let md = read(file).replace(/\r/g, '');
    const title = (md.match(/^#\s+(.+)$/m) || [null, name])[1].trim();
    md = md.replace(/^#\s+.+\n/, '');
    write(path.join(out, `${name}.md`), withContents(`${header(title, `${src}, docs/${path.relative(docsDir, file)}`)}\n${md}`));
    docs.push({ name, title });
  };
  for (const e of fs.readdirSync(docsDir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    if (e.isFile() && e.name.endsWith('.md') && e.name !== 'README.md') addDoc(path.join(docsDir, e.name), `docs-${e.name.replace(/\.md$/, '')}`);
    if (e.isDirectory() && e.name !== 'step-definitions') {
      for (const f of fs.readdirSync(path.join(docsDir, e.name)).filter((n) => n.endsWith('.md')).sort()) {
        addDoc(path.join(docsDir, e.name, f), `docs-${e.name}--${f.replace(/\.md$/, '')}`);
      }
    }
  }
  // One steps page per step file: the real phrases, read from the code.
  const stepDir = path.join(pkgDir, 'tests', 'step-definitions');
  const cats = [];
  for (const f of fs.readdirSync(stepDir).filter((n) => /\.steps\.js$/.test(n)).sort()) {
    const steps = parseStepFile(read(path.join(stepDir, f)));
    if (!steps.length) continue;
    const cat = f.replace(/\.steps\.js$/, '');
    const title = `Steps: ${cat}`;
    write(path.join(out, `steps-${cat}.md`), withContents(`${header(title, `${src}, tests/step-definitions/${f}`)}\n${steps.length} steps. Docs: ${SITE_URL}/docs/webship-js/2.0.x/step-definitions\n\n## Steps\n\n${stepsMarkdown(steps)}`));
    cats.push({ cat, n: steps.length, first: stepLine(steps[0]) });
  }
  return { version: pkg.version, docs, cats };
}

// ---------------------------------------------------------------- workspace and books pages of webship.co
function sitePages() {
  if (!SITE) return null;
  const out = path.join(SKILLS, 'webship-js-docs', 'references');
  const lines = [header('Webship Workspace docs (index)', `${SITE_URL}/docs/webship-workspace/1.0.x (from the site's generator source; the Workspace is GPL-2.0, so only titles and links are kept here)`)];
  const ws = json(path.join(SITE, 'workspace-docs.json'));
  const walk = (n, depth) => {
    lines.push(`${'  '.repeat(depth)}- [${n.title}](${SITE_URL}${n.alias})`);
    for (const c of n.children || []) walk(c, depth + 1);
  };
  lines.push('\nRead a page with a web fetch of its link.\n\n## Pages\n');
  walk(ws.root, 0);
  lines.push('\n## Plugins\n');
  for (const p of ws.platforms || []) lines.push(`- [${p.label}](${SITE_URL}${p.alias}) (\`${p.package}\`): ${firstSentence(p.lead)}`);
  write(path.join(out, 'workspace-docs-index.md'), withContents(lines.join('\n')));

  const books = [header('Books on webship.co (/docs/books)', `${SITE_URL}/docs/books`), '\nBoth books are by Rajab Natshah, all rights reserved. Read them online or through the two book skills.\n'];
  for (const slugName of ['automated-functional-testing-recipes', 'the-art-of-releasing']) {
    const f = path.join(SITE, `book-docs-${slugName}.json`);
    if (!fs.existsSync(f)) continue;
    const b = json(f);
    books.push(`## ${b.title}\n`, `- Read online: ${SITE_URL}/docs/books/${slugName}`, `- Release ${b.release}: ${b.release_url}`, `- PDF: ${b.pdf}`, `- EPUB: ${b.epub}`, '');
  }
  write(path.join(out, 'books-pages.md'), books.join('\n'));
  return { workspacePages: lines.length, books: true };
}

/** Site aliases of the book chapters, by chapter number or title, when the site source is there. */
function bookAliases(slugName) {
  const map = new Map();
  if (!SITE) return map;
  const f = path.join(SITE, `book-docs-${slugName}.json`);
  if (!fs.existsSync(f)) return map;
  const walk = (n) => { map.set(n.title.replace(/\s+/g, ' ').trim(), n.alias); for (const c of n.children || []) walk(c); };
  walk(json(f).book);
  return map;
}

// ---------------------------------------------------------------- books: tables of contents only
function buildBook({ repo, skill, branch, recipes }) {
  const dir = path.join(WORK, repo, 'chapters');
  let commit = '';
  try { commit = execFileSync('git', ['-C', path.join(WORK, repo), 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim(); } catch { /* not a clone */ }
  const aliases = bookAliases(repo);
  const out = path.join(SKILLS, skill, 'references');
  fs.mkdirSync(out, { recursive: true });
  for (const f of ['chapters.md', 'recipes.md']) fs.rmSync(path.join(out, f), { force: true }); // hand-written notes stay
  const chapters = [];
  const recipeList = [];
  for (const f of fs.readdirSync(dir).filter((n) => n.endsWith('.md')).sort()) {
    const md = read(path.join(dir, f));
    const title = (md.match(/^#\s+(.+)$/m) || [null, f])[1].trim();
    const alias = aliases.get(title) || '';
    const sections = [...md.matchAll(/^##\s+(.+)$/gm)].map((m) => m[1].trim());
    const rec = [...md.matchAll(/^#{2,3}\s+Recipe\s+(\d+):\s*(.+)$/gm)].map((m) => ({ n: Number(m[1]), title: m[2].trim() }));
    const stem = f.replace(/\.md$/, '');
    chapters.push({ file: f, stem, title, alias, sections, recipes: rec });
    for (const r of rec) recipeList.push({ ...r, stem, chapter: title });
  }
  const raw = (stem) => `https://raw.githubusercontent.com/webship/${repo}/${branch}/chapters/${stem}.md`;
  const online = (c) => (c.alias ? `${SITE_URL}${c.alias}` : `${SITE_URL}/docs/books/${repo}`);
  const src = `github.com/webship/${repo} branch ${branch}${commit ? ` (${commit.slice(0, 12)})` : ''}, all rights reserved: titles and links only`;
  const lines = [header('Chapters', src), '\nEach chapter: its sections, where to read it, and the MCP resource.\n'];
  for (const c of chapters) {
    lines.push(`## ${c.title}`, '', `- File: \`chapters/${c.file}\``, `- Online: ${online(c)}`, `- Raw: ${raw(c.stem)}`, `- MCP resource: \`webshipjs://books/${repo}/${c.stem}\``);
    if (c.recipes.length) lines.push(`- Recipes ${c.recipes[0].n} to ${c.recipes[c.recipes.length - 1].n}`);
    if (c.sections.length) lines.push(`- Sections: ${c.sections.join('; ')}`);
    lines.push('');
  }
  write(path.join(out, 'chapters.md'), withContents(lines.join('\n')));
  if (recipes) {
    const rl = [header('Recipes', src), '\nEvery recipe by number, with its chapter file. Read the chapter to get the recipe.\n'];
    let current = '';
    for (const r of recipeList.sort((a, b) => a.n - b.n)) {
      if (r.chapter !== current) { current = r.chapter; rl.push('', `## ${r.chapter}`, '', `File: \`${r.stem}\``, ''); }
      rl.push(`- Recipe ${r.n}: ${r.title}`);
    }
    write(path.join(out, 'recipes.md'), withContents(rl.join('\n')));
  }
  return { chapters, recipes: recipeList.length, commit };
}

// ---------------------------------------------------------------- step packs
function packPages() {
  const map = new Map();
  if (!SITE) return map;
  for (const f of fs.readdirSync(SITE).filter((n) => n.endsWith('-steps-docs.json'))) {
    const d = json(path.join(SITE, f));
    const steps = new Map((d.pages || []).map((p) => [p.title.replace(/\s+/g, ' ').trim(), p.alias]));
    map.set(f.replace(/-docs\.json$/, ''), { overview: d.overview && d.overview.alias, steps });
  }
  return map;
}

function buildPacks() {
  const dir = path.join(WORK, 'packs');
  const out = path.join(SKILLS, 'webship-js-step-packs', 'references');
  clean(out);
  const pages = packPages();
  const packs = [];
  for (const short of fs.readdirSync(dir).sort()) {
    const pdir = path.join(dir, short);
    if (!fs.existsSync(path.join(pdir, 'package.json'))) continue;
    const pkg = json(path.join(pdir, 'package.json'));
    if (!/MIT/i.test(String(pkg.license || ''))) { console.warn(`skip ${pkg.name}: licence ${pkg.license}`); continue; }
    const files = [];
    const walk = (d, depth) => {
      if (depth > 3) return;
      for (const e of fs.readdirSync(d, { withFileTypes: true })) {
        if (e.name === 'node_modules' || e.name.startsWith('.') || ['examples', 'features', 'must-fail', 'fixtures', 'reports', 'screenshots'].includes(e.name)) continue;
        const p = path.join(d, e.name);
        if (e.isDirectory()) walk(p, depth + 1);
        else if (/\.steps?\.(c|m)?js$/.test(e.name)) files.push(p);
      }
    };
    walk(pdir, 0);
    const steps = files.flatMap((f) => parseStepFile(read(f)));
    if (!steps.length) continue;
    const site = pages.get(short);
    const docsUrl = site && site.overview ? `${SITE_URL}${site.overview}` : null;
    const linkFor = (s) => (site && site.steps.get(stepLine(s).replace(/\s+/g, ' ').trim()) ? `${SITE_URL}${site.steps.get(stepLine(s).replace(/\s+/g, ' ').trim())}` : null);
    const repo = typeof pkg.repository === 'string' ? pkg.repository : pkg.repository && pkg.repository.url;
    const repoUrl = repo ? repo.replace(/^git\+/, '').replace(/\.git$/, '') : '';
    const body = [
      header(pkg.name, `${pkg.name} ${pkg.version} (npm, ${pkg.license})${repoUrl ? `, ${repoUrl}` : ''}`),
      '', pkg.description || '', '',
      `- Install: \`npm install --save-dev ${pkg.name}\``,
      `- npm: https://www.npmjs.com/package/${pkg.name}`,
      repoUrl ? `- Source: ${repoUrl}` : '',
      docsUrl ? `- Docs: ${docsUrl}` : `- Docs: ${SITE_URL}/docs/webship-js/2.0.x`,
      `- Load it: add ${[...new Set(files.map((f) => path.relative(pdir, path.dirname(f)).split(path.sep).join('/')))].map((d) => `\`'node_modules/${pkg.name}/${d ? `${d}/` : ''}*.steps.js'\``).join(' and ')} to \`require\` in cucumber.js, after the webship-js steps (the pack's README has the details).`,
      '', `## Steps (${steps.length})`, '', stepsMarkdown(steps, linkFor),
    ].join('\n');
    write(path.join(out, `${short}.md`), withContents(body));
    packs.push({ short, name: pkg.name, version: pkg.version, description: pkg.description || '', n: steps.length, docsUrl });
  }
  return packs;
}

// ---------------------------------------------------------------- run
const docs = buildDocs();
const site = sitePages();
const afr = buildBook({ repo: 'automated-functional-testing-recipes', skill: 'automated-functional-testing-recipes', branch: '1.1.x', recipes: true });
const aor = buildBook({ repo: 'the-art-of-releasing', skill: 'the-art-of-releasing', branch: '1.0.x', recipes: false });
const packs = buildPacks();

// The generated indexes the hand-written SKILL.md files include (between the GENERATED markers).
const indexes = {
  'webship-js-docs': [
    `Built from webship-js ${docs.version} on ${TODAY}.`, '',
    '### Docs pages (references/)', '',
    ...docs.docs.map((d) => `- [${d.title}](references/${d.name}.md)`), '',
    '### Steps by file (references/steps-*.md)', '',
    '| File | Steps | First phrase |', '| --- | --- | --- |',
    ...docs.cats.map((c) => `| [${c.cat}](references/steps-${c.cat}.md) | ${c.n} | \`${c.first.replace(/\|/g, '\\|')}\` |`),
    '', site ? '### Workspace and books\n\n- [Webship Workspace docs index](references/workspace-docs-index.md)\n- [Books on webship.co](references/books-pages.md)' : '',
  ].join('\n'),
  'webship-js-step-packs': [
    `Built from npm on ${TODAY}: ${packs.length} packs, ${packs.reduce((n, p) => n + p.n, 0)} steps.`, '',
    'Each pack is `@webship-js/<name>-steps` on npm.', '', '| Pack | Steps | Covers |', '| --- | --- | --- |',
    ...packs.map((p) => `| [${p.short.replace(/-steps$/, '')}](references/${p.short}.md) | ${p.n} | ${short(p.description)} |`),
  ].join('\n'),
  'automated-functional-testing-recipes': [
    `Book branch 1.1.x, ${afr.chapters.length} files, ${afr.recipes} recipes, indexed ${TODAY}.`, '',
    '| Chapter | Recipes | File |', '| --- | --- | --- |',
    ...afr.chapters.map((c) => `| ${c.title} | ${c.recipes.length ? `${c.recipes[0].n}-${c.recipes[c.recipes.length - 1].n}` : '-'} | \`${c.stem}\` |`),
  ].join('\n'),
  'the-art-of-releasing': [
    `Book branch 1.0.x, ${aor.chapters.length} files, indexed ${TODAY}.`, '',
    '| Chapter | File |', '| --- | --- |',
    ...aor.chapters.map((c) => `| ${c.title} | \`${c.stem}\` |`),
  ].join('\n'),
};
for (const [skill, text] of Object.entries(indexes)) {
  const f = path.join(SKILLS, skill, 'SKILL.md');
  if (!fs.existsSync(f)) { console.warn(`no ${f}: index not written`); continue; }
  const src = read(f);
  const next = src.replace(/(<!-- GENERATED:START -->)[\s\S]*?(<!-- GENERATED:END -->)/, (_, a, b) => `${a}\n${text}\n${b}`);
  if (next === src && !src.includes('<!-- GENERATED:START -->')) console.warn(`${f} has no GENERATED markers`);
  fs.writeFileSync(f, next);
}
write(path.join(ROOT, 'knowledge-sources.json'), JSON.stringify({
  generated: TODAY,
  webshipJs: docs.version,
  books: { 'automated-functional-testing-recipes': afr.commit.slice(0, 12), 'the-art-of-releasing': aor.commit.slice(0, 12) },
  site: SITE ? 'webship.co generator sources' : null,
  packs: packs.map((p) => `${p.name}@${p.version}`),
}, null, 2));
console.log(`docs: ${docs.docs.length} pages, ${docs.cats.length} step files; packs: ${packs.length}; recipes: ${afr.recipes}; releasing chapters: ${aor.chapters.length}`);
