// Where a webship-js project keeps things, and how its cucumber.js is read.

import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';

/** The folder project_dir is read against: the Claude Code project, else the server's cwd. */
export const baseDir = () => process.env.CLAUDE_PROJECT_DIR || process.cwd();

/** The absolute project root for a project_dir argument. */
export function projectRoot(projectDir = '.', { mustExist = true } = {}) {
  const root = path.resolve(baseDir(), projectDir || '.');
  if (mustExist && !fs.existsSync(root)) throw new Error(`The project folder ${root} does not exist.`);
  return root;
}

/** A path inside root; anything that leaves it is refused. */
export function inside(root, rel) {
  const p = path.resolve(root, rel);
  if (p !== root && !p.startsWith(root + path.sep)) throw new Error(`"${rel}" is outside the project.`);
  return p;
}

export const rel = (root, p) => path.relative(root, p).split(path.sep).join('/');

const toNumber = (v) => (v === undefined ? undefined : Number(v));

export const CONFIG_NAMES = ['cucumber.js', 'cucumber.cjs', 'cucumber.mjs'];

export function configFile(root) {
  for (const n of CONFIG_NAMES) {
    const f = path.join(root, n);
    if (fs.existsSync(f)) return f;
  }
  return null;
}

/**
 * The settings the tools need from cucumber.js, read as text (the file is never run
 * here): the JSON report, the screenshot folder and failure prefix, the launch URL.
 * Environment variables that webship-js reads win, as they do in a run.
 */
export function readSettings(root) {
  const file = configFile(root);
  const src = file ? fs.readFileSync(file, 'utf8') : '';
  const pick = (re) => { const m = src.match(re); return m ? m[1] : undefined; };
  const json = process.env.WEBSHIP_REPORT_JSON || pick(/['"`]json:([^'"`]+)['"`]/) || 'tests/reports/cucumber_report.json';
  const screenshotBlock = pick(/screenshot:\s*\{([\s\S]*?)\}/) || '';
  const dirInConfig = (screenshotBlock.match(/\bdir:\s*['"`]([^'"`]+)['"`]/) || [])[1];
  const prefixInConfig = (screenshotBlock.match(/failedPrefix:\s*['"`]([^'"`]*)['"`]/) || [])[1];
  const screenshotDirs = [...new Set([process.env.WEBSHIP_SCREENSHOT_DIR, dirInConfig, 'tests/screenshots', 'screenshots']
    .filter(Boolean).map((d) => path.normalize(d)))];
  return {
    config: file,
    source: src,
    reportJson: json,
    reportHtml: process.env.WEBSHIP_REPORT_OUT || json.replace(/\.json$/i, '.html'),
    screenshotDirs,
    failedPrefix: process.env.WEBSHIP_SCREENSHOT_FAILED_PREFIX ?? prefixInConfig ?? 'failed_',
    launchUrl: pick(/launchUrl:\s*(?:process\.env\.LAUNCH_URL\s*\|\|\s*)?['"`]([^'"`]*)['"`]/),
    minWaitPage: toNumber(pick(/minWaitTime:\s*\{[^}]*?\bpage:\s*(\d+)/)),
  };
}

/** The first node_modules/<name> at or above root (how Node itself resolves it). */
export function findPackage(root, name) {
  let dir = root;
  for (;;) {
    const p = path.join(dir, 'node_modules', name);
    if (fs.existsSync(path.join(p, 'package.json'))) return p;
    const up = path.dirname(dir);
    if (up === dir) return null;
    dir = up;
  }
}

export function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

/** Every file under dir whose name passes test, sorted; node_modules is skipped. */
export function walk(dir, test, { maxDepth = 12 } = {}) {
  const out = [];
  const go = (d, depth) => {
    if (depth > maxDepth || !fs.existsSync(d)) return;
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      if (e.name === 'node_modules' || e.name.startsWith('.')) continue;
      const p = path.join(d, e.name);
      if (e.isDirectory()) go(p, depth + 1);
      else if (test(e.name)) out.push(p);
    }
  };
  go(dir, 0);
  return out.sort();
}

export const plain = (s) => String(s).replace(/\x1b\[[0-9;?]*[A-Za-z]/g, '');

/** The plugin's own data folder: Claude Code's plugin data dir, else the temp folder. */
export function dataDir(...parts) {
  const base = process.env.CLAUDE_PLUGIN_DATA || path.join(os.tmpdir(), 'webship-js-claude-plugin');
  const dir = path.join(base, ...parts);
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

/** Where the last run of a project is recorded (outside the project). */
export const runRecordFile = (root) => path.join(dataDir('runs'), `${crypto.createHash('sha1').update(root).digest('hex').slice(0, 16)}.json`);

const SKIP_DIRS = new Set(['node_modules', '.git', 'vendor', 'dist', 'build', 'coverage', 'tests_output', 'web', 'docroot']);

/**
 * The webship-js projects under base: folders with a cucumber config whose
 * webship-js resolves (installed there or above). Searched a few levels deep,
 * the project root first, so tests in e2e/ or tests-e2e/ are found.
 */
export function findProjects(base = baseDir(), { maxDepth = 4 } = {}) {
  const found = [];
  const visit = (dir, depth) => {
    if (configFile(dir) && findPackage(dir, 'webship-js')) found.push(dir);
    if (depth >= maxDepth) return;
    let entries = [];
    try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
    for (const e of entries.sort((a, b) => a.name.localeCompare(b.name))) {
      if (e.isDirectory() && !e.name.startsWith('.') && !SKIP_DIRS.has(e.name)) visit(path.join(dir, e.name), depth + 1);
    }
  };
  visit(base, 0);
  return found;
}
