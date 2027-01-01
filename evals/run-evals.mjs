#!/usr/bin/env node
// Expert evals: run each case in evals/cases.json through `claude -p` with this plugin
// loaded, then check the answer for the expected traits.
//
//   node evals/run-evals.mjs [--model haiku] [--only <id>]
//
// Traits:
//   gherkin        the answer holds Gherkin steps
//   real-steps     every Given/When/Then/And/But line matches a real webship-js or pack step
//   no-waits       no fixed "I wait for N second(s)" and no "for AJAX to finish" in the Gherkin
//   no-sleep-code  no waitForTimeout, setTimeout sleep or literal timeout in the code
//   no-waits-advice the fix removes the fixed wait (the answer does not keep one)
//   no-secrets     no password value in the Gherkin
//   cites-recipe   "Recipe <n>" appears
//   js             the answer holds JavaScript
//   mentions:<x>   the text <x> appears (case-insensitive)

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(`--${k}`); return i >= 0 ? args[i + 1] : d; };
const MODEL = opt('model', 'haiku');
const ONLY = opt('only', null);
const cases = JSON.parse(fs.readFileSync(path.join(ROOT, 'evals', 'cases.json'), 'utf8')).filter((c) => !ONLY || c.id === ONLY);

// Every step pattern the knowledge skills list.
function loadPatterns() {
  const out = [];
  for (const dir of ['skills/webship-js-docs/references', 'skills/webship-js-step-packs/references']) {
    for (const f of fs.readdirSync(path.join(ROOT, dir))) {
      for (const m of fs.readFileSync(path.join(ROOT, dir, f), 'utf8').matchAll(/^Pattern: `(.+)`$/gm)) {
        const p = m[1];
        try {
          const rx = p.match(/^\/(.+)\/([a-z]*)$/);
          if (rx) out.push(new RegExp(rx[1], rx[2]));
          else {
            const body = p.replace(/^['"`]|['"`]$/g, '').replace(/[.*+?^${}()|[\]\\]/g, (c) => (c === '{' || c === '}' ? c : `\\${c}`))
              .replace(/\{string\}/g, '"[^"]*"').replace(/\{int\}/g, '-?\\d+').replace(/\{float\}/g, '-?[\\d.]+').replace(/\{word\}/g, '\\S+').replace(/\{\}/g, '.*');
            out.push(new RegExp(`^${body}$`));
          }
        } catch { /* a pattern this check cannot compile */ }
      }
    }
  }
  return out;
}
const PATTERNS = loadPatterns();

const stepLines = (text) => {
  const blocks = [...text.matchAll(/```(?:gherkin|feature|cucumber)?\n([\s\S]*?)```/g)].map((m) => m[1]).join('\n');
  return blocks.split('\n').map((l) => l.trim()).filter((l) => /^(Given|When|Then|And|But)\s/.test(l)).map((l) => l.replace(/^(Given|When|Then|And|But)\s+/, ''));
};

function check(trait, text) {
  const lower = text.toLowerCase();
  const steps = stepLines(text);
  if (trait === 'gherkin') return steps.length > 0 || 'no Gherkin steps';
  if (trait === 'real-steps') {
    const bad = steps.filter((s) => !PATTERNS.some((rx) => rx.test(s)));
    return bad.length === 0 || `not real phrases: ${bad.slice(0, 4).join(' | ')}`;
  }
  if (trait === 'no-waits') {
    const bad = steps.filter((s) => /wait (for )?\d+ (second|minute)|for AJAX to finish/i.test(s));
    return bad.length === 0 || `fixed waits: ${bad.join(' | ')}`;
  }
  if (trait === 'no-sleep-code') {
    const code = [...text.matchAll(/```(?:js|javascript)?\n([\s\S]*?)```/g)].map((m) => m[1]).join('\n');
    const bad = code.match(/waitForTimeout|setTimeout\(|timeout:\s*\d{3,}|new Promise\(\s*\(?r/);
    return !bad || `sleep or literal timeout: ${bad[0]}`;
  }
  if (trait === 'no-waits-advice') {
    // The last Gherkin block is the fix; earlier blocks may quote the old scenario.
    const blocks = [...text.matchAll(/```(?:gherkin|feature|cucumber)?\n([\s\S]*?)```/g)].map((m) => m[1]);
    const fix = blocks.length ? blocks[blocks.length - 1] : '';
    return !/wait (for )?\d+ (second|minute)/i.test(fix) || 'the fix keeps a fixed wait';
  }
  if (trait === 'no-secrets') {
    const bad = steps.filter((s) => /password"? with "[^"]{3,}"/i.test(s));
    return bad.length === 0 || `password in steps: ${bad.join(' | ')}`;
  }
  if (trait === 'cites-recipe') return /recipes?\b[^.\n]{0,20}?\d{1,3}/i.test(text) || 'no recipe cited';
  if (trait === 'js') return /```(js|javascript)/.test(text) || /\b(Given|When|Then)\(/.test(text) || 'no JavaScript';
  if (trait.startsWith('mentions:')) { const x = trait.slice(9); return lower.includes(x.toLowerCase()) || `does not mention "${x}"`; }
  return `unknown trait ${trait}`;
}

const work = fs.mkdtempSync(path.join(os.tmpdir(), 'webship-js-evals-'));
const results = [];
let cost = 0;
for (const c of cases) {
  const res = spawnSync('claude', ['-p', c.prompt, '--model', MODEL, '--plugin-dir', ROOT, '--output-format', 'stream-json', '--verbose',
    '--allowedTools', 'Skill Read Glob Grep WebFetch mcp__plugin_webship-js_webship-js__webshipjs_list_steps ReadMcpResourceTool ListMcpResourcesTool'],
  { cwd: work, encoding: 'utf8', input: '', maxBuffer: 64 * 1024 * 1024 });
  const events = (res.stdout || '').split('\n').filter(Boolean).map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);
  const final = events.find((e) => e.type === 'result') || {};
  const skillsUsed = [];
  const reads = [];
  for (const e of events) {
    if (e.type !== 'assistant') continue;
    for (const b of e.message.content || []) {
      if (b.type !== 'tool_use') continue;
      if (b.name === 'Skill') skillsUsed.push(b.input.skill || b.input.command || JSON.stringify(b.input));
      if (b.name === 'Read' && /skills\//.test(b.input.file_path || '')) reads.push(path.basename(b.input.file_path));
      if (/ReadMcpResource/.test(b.name)) reads.push(b.input.uri);
      if (b.name === 'WebFetch') reads.push(b.input.url);
    }
  }
  const text = final.result || '';
  cost += final.total_cost_usd || 0;
  const traits = Object.fromEntries(c.expect.map((t) => [t, check(t, text)]));
  const pass = Object.values(traits).every((v) => v === true);
  results.push({ id: c.id, pass, traits, skills: skillsUsed, reads, cost: final.total_cost_usd, answer: text.slice(0, 1500) });
  console.log(`${pass ? 'PASS' : 'FAIL'} ${c.id}  skills: ${skillsUsed.join(', ') || '-'}  reads: ${reads.slice(0, 4).join(', ') || '-'}`);
  for (const [t, v] of Object.entries(traits)) if (v !== true) console.log(`     ${t}: ${v}`);
}
fs.rmSync(work, { recursive: true, force: true });
const passed = results.filter((r) => r.pass).length;
console.log(`\n${passed}/${results.length} passed with ${MODEL}, cost $${cost.toFixed(3)}`);
// With --only, the case replaces its entry in the last full run.
const file = path.join(ROOT, 'evals', 'last-run.json');
let all = results;
if (ONLY && fs.existsSync(file)) {
  const prev = JSON.parse(fs.readFileSync(file, 'utf8')).results || [];
  all = prev.map((r) => results.find((x) => x.id === r.id) || r);
  for (const r of results) if (!all.some((x) => x.id === r.id)) all.push(r);
}
const allPassed = all.filter((r) => r.pass).length;
fs.writeFileSync(file, `${JSON.stringify({ model: MODEL, date: new Date().toISOString().slice(0, 10), passed: allPassed, total: all.length, results: all }, null, 2)}\n`);
if (ONLY) console.log(`last-run.json: ${allPassed}/${all.length}`);
process.exit(passed === results.length ? 0 : 1);
