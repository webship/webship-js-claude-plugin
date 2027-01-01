// The step reference, read from the step definition files a project really has:
// webship-js itself, any @webship-js/* step pack, and the project's own steps.

import fs from 'node:fs';
import path from 'node:path';
import { findPackage, readJson, rel, walk } from './project.js';

// Given(/^...$/, ...), When('...', ...), Then("...", ...), defineStep(`...`, ...)
const DEFINITION = /^[ \t]*(Given|When|Then|defineStep)\(\s*(\/(?:\\.|\[(?:\\.|[^\]\\])*\]|[^/\\\n[])+\/[a-z]*|'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`)/gm;

/** The step definitions in one file, each with the doc comment right above it. */
export function parseStepFile(src) {
  const steps = [];
  for (const m of src.matchAll(DEFINITION)) {
    const before = src.slice(0, m.index);
    const end = before.lastIndexOf('*/');
    const start = end >= 0 && !before.slice(end + 2).trim() ? before.lastIndexOf('/**', end) : -1;
    const text = start >= 0 ? before.slice(start + 3, end).split('\n').map((l) => l.replace(/^\s*\*\s?/, '')).join('\n') : '';
    const examples = [...text.matchAll(/^Example(?: #\d+)?:\s*(.+)$/gm)].map((e) => e[1].trim());
    const description = text.split(/\n\s*\n|^Example/m)[0].replace(/\s+/g, ' ').trim();
    steps.push({
      keyword: m[1] === 'defineStep' ? 'Step' : m[1],
      pattern: m[2],
      description,
      examples,
      line: before.split('\n').length,
    });
  }
  return steps;
}

const isStepFile = (name) => /\.(c|m)?[jt]s$/.test(name) && !/\.d\.ts$/.test(name) && !/\.test\./.test(name);
const categoryOf = (file) => path.basename(file).replace(/\.(steps?\.)?(c|m)?[jt]s$/, '').replace(/\.steps?$/, '');

/** Where the step definitions of the project come from. */
export function stepSources(root) {
  const sources = [];
  const core = findPackage(root, 'webship-js');
  if (core) {
    const dir = path.join(core, 'tests', 'step-definitions');
    let version;
    try { version = readJson(path.join(core, 'package.json')).version; } catch { /* no version */ }
    sources.push({ source: `webship-js${version ? `@${version}` : ''}`, files: walk(dir, isStepFile, { maxDepth: 0 }) });
  }
  const scope = core ? path.join(path.dirname(core), '@webship-js') : findPackage(root, '@webship-js');
  const scopeDir = scope && fs.existsSync(scope) ? scope : null;
  if (scopeDir) {
    for (const pack of fs.readdirSync(scopeDir).sort()) {
      const dir = path.join(scopeDir, pack);
      if (!fs.existsSync(path.join(dir, 'package.json'))) continue;
      const files = walk(dir, (n) => /\.steps?\.(c|m)?[jt]s$/.test(n), { maxDepth: 3 });
      if (files.length) sources.push({ source: `@webship-js/${pack}`, files });
    }
  }
  const own = path.join(root, 'tests', 'step-definitions');
  sources.push({ source: 'project', files: walk(own, isStepFile) });
  return sources;
}

/** Every step, with the category (file name), the source and the file. */
export function allSteps(root) {
  const out = [];
  for (const { source, files } of stepSources(root)) {
    for (const f of files) {
      const category = categoryOf(f);
      for (const s of parseStepFile(fs.readFileSync(f, 'utf8'))) {
        out.push({ ...s, category, source, file: source === 'project' ? rel(root, f) : `${source}/${path.basename(f)}` });
      }
    }
  }
  return out;
}

/** One readable line for a step: its first example, else its pattern. */
export const phrase = (s) => s.examples[0] || `${s.keyword} ${s.pattern}`;
