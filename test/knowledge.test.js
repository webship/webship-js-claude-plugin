import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { checkAgent, checkSkill, frontmatter, uploadSkillMd } from '../scripts/skills-lib.mjs';
import { listZip, zip } from '../scripts/zip.mjs';
import { parseBookUri, readChapter } from '../src/books.js';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const skills = fs.readdirSync(path.join(ROOT, 'skills')).sort();
const agents = fs.readdirSync(path.join(ROOT, 'agents')).filter((f) => f.endsWith('.md')).sort();

test('every skill follows the Agent Skills rules', () => {
  assert.ok(skills.length >= 10);
  for (const s of skills) assert.deepEqual(checkSkill(path.join(ROOT, 'skills', s)), [], s);
});

test('every agent has the frontmatter plugin agents read', () => {
  assert.deepEqual(agents, ['webship-js-debugger.md', 'webship-js-release-gate.md', 'webship-js-step-author.md', 'webship-js-tester.md']);
  for (const a of agents) assert.deepEqual(checkAgent(path.join(ROOT, 'agents', a)), [], a);
});

test('the agents route to the knowledge skills and keep the hard rules', () => {
  const read = (a) => fs.readFileSync(path.join(ROOT, 'agents', a), 'utf8');
  for (const a of agents) assert.match(read(a), /\*\*automated-functional-testing/, a);
  assert.match(read('webship-js-tester.md'), /webship-js-docs/);
  assert.match(read('webship-js-release-gate.md'), /the-art-of-releasing/);
  assert.match(read('webship-js-step-author.md'), /waitForTimeout/);
  assert.match(read('webship-js-step-author.md'), /smartSettle/);
});

test('the checker catches broken skills', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'skill-'));
  const bad = path.join(dir, 'Bad_Name');
  fs.mkdirSync(bad);
  fs.writeFileSync(path.join(bad, 'SKILL.md'), '---\nname: Bad_Name\ndescription: <b>x</b>\n---\nSee [x](references/missing.md).\n');
  const problems = checkSkill(bad).join('\n');
  assert.match(problems, /lowercase/);
  assert.match(problems, /XML/);
  assert.match(problems, /missing references\/missing.md/);
  fs.rmSync(dir, { recursive: true, force: true });
});

test('the upload copy of SKILL.md keeps only name and description', () => {
  const src = fs.readFileSync(path.join(ROOT, 'skills', 'webship-js-run', 'SKILL.md'), 'utf8');
  const out = frontmatter(uploadSkillMd(src));
  assert.deepEqual(Object.keys(out.data), ['name', 'description']);
  assert.equal(out.data.name, 'webship-js-run');
});

test('the zip writer makes archives unzip reads', () => {
  const buf = zip([{ name: 'a/SKILL.md', data: Buffer.from('hello '.repeat(100)) }, { name: 'a/b.txt', data: Buffer.from('x') }]);
  assert.deepEqual(listZip(buf), ['a/SKILL.md', 'a/b.txt']);
});

test('npm run build makes one zip per skill with the folder at the root, and the .mcpb', () => {
  execFileSync(process.execPath, [path.join(ROOT, 'scripts', 'build.mjs')], { cwd: ROOT, stdio: 'pipe' });
  for (const s of skills) {
    const names = listZip(fs.readFileSync(path.join(ROOT, 'dist', 'claude-ai-skills', `${s}.zip`)));
    assert.ok(names.includes(`${s}/SKILL.md`), s);
    assert.ok(names.every((n) => n.startsWith(`${s}/`)), s);
  }
  const mcpb = listZip(fs.readFileSync(path.join(ROOT, 'dist', 'webship-js.mcpb')));
  assert.ok(mcpb.includes('manifest.json') && mcpb.includes('src/index.js'));
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'mcpb', 'manifest.json'), 'utf8'));
  assert.equal(manifest.tools.length, 8);
});

test('book chapters are read on demand and cached', async () => {
  assert.deepEqual(parseBookUri('webshipjs://books/the-art-of-releasing/ch07-pre-release-gates'), { book: 'the-art-of-releasing', chapter: 'ch07-pre-release-gates' });
  assert.equal(parseBookUri('webshipjs://books/other/ch01'), null);
  assert.equal(parseBookUri('webshipjs://books/the-art-of-releasing/../x'), null);
  const before = process.env.CLAUDE_PLUGIN_DATA;
  process.env.CLAUDE_PLUGIN_DATA = fs.mkdtempSync(path.join(os.tmpdir(), 'books-'));
  try {
    let calls = 0;
    const fetchImpl = async (url) => { calls += 1; return { ok: true, text: async () => `# from ${url}` }; };
    const uri = 'webshipjs://books/automated-functional-testing-recipes/ch07-waiting-dynamic-content';
    assert.match(await readChapter(uri, { fetchImpl }), /raw\.githubusercontent\.com\/webship\/automated-functional-testing-recipes\/1\.1\.x\/chapters\/ch07/);
    await readChapter(uri, { fetchImpl });
    assert.equal(calls, 1);
    await assert.rejects(readChapter('webshipjs://books/the-art-of-releasing/ch99-x', { fetchImpl: async () => ({ ok: false, status: 404 }) }), /404/);
  } finally {
    fs.rmSync(process.env.CLAUDE_PLUGIN_DATA, { recursive: true, force: true });
    if (before === undefined) delete process.env.CLAUDE_PLUGIN_DATA; else process.env.CLAUDE_PLUGIN_DATA = before;
  }
});

test('the knowledge sources are recorded', () => {
  const k = JSON.parse(fs.readFileSync(path.join(ROOT, 'knowledge-sources.json'), 'utf8'));
  assert.match(k.webshipJs, /^\d+\.\d+\.\d+/);
  assert.ok(k.packs.length > 50);
});

test('the plugin stays inside the directory limits: files under 256 KiB, at most 512 files', () => {
  const files = execFileSync('git', ['ls-files'], { cwd: ROOT, encoding: 'utf8' }).trim().split('\n').filter(Boolean);
  if (!files.length) return;
  assert.ok(files.length <= 512, `${files.length} files`);
  for (const f of files) if (fs.existsSync(path.join(ROOT, f))) assert.ok(fs.statSync(path.join(ROOT, f)).size < 256 * 1024, f);
});
