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

/** A RegExp for a step pattern as written in code: a regex literal or a Cucumber expression. */
export function stepMatcher(pattern) {
  const rx = pattern.match(/^\/(.+)\/([a-z]*)$/s);
  if (rx) return new RegExp(rx[1], rx[2]);
  const body = pattern.replace(/^['"`]|['"`]$/g, '')
    .replace(/[.*+?^$()|[\]\\]/g, '\\$&')
    .replace(/\{string\}/g, '(?:"[^"]*"|\'[^\']*\')').replace(/\{int\}/g, '-?\\d+').replace(/\{float\}/g, '-?[\\d.]+')
    .replace(/\{word\}/g, '\\S+').replace(/\{\}/g, '.*');
  return new RegExp(`^${body}$`);
}

// Characters after which a "/" starts a regular expression literal, not a division.
const REGEX_BEFORE = /[(,=:[!&|?{};]\s*$|\breturn\s*$/;

/** Where a call that opens at `open` (the index of its "(") closes: the index after ")". */
function closeOf(src, open) {
  let depth = 0;
  for (let i = open; i < src.length; i += 1) {
    const c = src[i];
    const next = src[i + 1];
    if (c === '/' && next === '/') { i = src.indexOf('\n', i); if (i < 0) return -1; continue; }
    if (c === '/' && next === '*') { i = src.indexOf('*/', i + 2) + 1; if (i <= 0) return -1; continue; }
    if (c === '"' || c === "'" || c === '`') {
      for (i += 1; i < src.length && src[i] !== c; i += 1) if (src[i] === '\\') i += 1;
      continue;
    }
    if (c === '/' && REGEX_BEFORE.test(src.slice(Math.max(0, i - 12), i))) {
      let inClass = false;
      for (i += 1; i < src.length; i += 1) {
        if (src[i] === '\\') { i += 1; continue; }
        if (src[i] === '[') inClass = true; else if (src[i] === ']') inClass = false;
        else if (src[i] === '/' && !inClass) break;
        else if (src[i] === '\n') break;
      }
      continue;
    }
    if (c === '(') depth += 1;
    else if (c === ')') { depth -= 1; if (depth === 0) return i + 1; }
  }
  return -1;
}

/**
 * The step definitions of a file with their extent: from the doc comment above (when
 * there is one) to the end of the call and its semicolon. For editing custom.js.
 */
export function stepBlocks(src) {
  const blocks = [];
  for (const m of src.matchAll(DEFINITION)) {
    const callStart = m.index + m[0].indexOf(m[1]);
    const open = src.indexOf('(', callStart);
    const close = closeOf(src, open);
    if (close < 0) continue;
    let end = close;
    if (src[end] === ';') end += 1;
    if (src[end] === '\n') end += 1;
    let start = src.lastIndexOf('\n', callStart - 1) + 1;
    const before = src.slice(0, start);
    const docEnd = before.lastIndexOf('*/');
    if (docEnd >= 0 && !before.slice(docEnd + 2).trim()) {
      const docStart = before.lastIndexOf('/**', docEnd);
      if (docStart >= 0) start = src.lastIndexOf('\n', docStart - 1) + 1;
    }
    blocks.push({ start, end, keyword: m[1], pattern: m[2], line: src.slice(0, callStart).split('\n').length });
  }
  return blocks;
}
