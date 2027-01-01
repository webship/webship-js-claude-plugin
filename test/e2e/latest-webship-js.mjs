#!/usr/bin/env node
// End-to-end check against the latest published webship-js 2.0.x, in a real browser.
//
//   node test/e2e/latest-webship-js.mjs <project dir> <site URL>
//
// The project dir holds webship-js (npm install webship-js@^2.0) with its scaffold and
// Chromium; the site serves "/" with "Welcome to Tiny Shop". The MCP server is driven
// over stdio, as Claude Code drives it.

import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const [projectDir, site] = process.argv.slice(2);
const entry = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'src', 'index.js');
const child = spawn(process.execPath, [entry], { cwd: projectDir, stdio: ['pipe', 'pipe', 'inherit'], env: { ...process.env, CLAUDE_PROJECT_DIR: projectDir } });
let buf = '';
const waiting = new Map();
child.stdout.on('data', (d) => {
  buf += d;
  let i;
  while ((i = buf.indexOf('\n')) >= 0) { const m = JSON.parse(buf.slice(0, i)); buf = buf.slice(i + 1); waiting.get(m.id)?.(m); }
});
let id = 0;
const req = (method, params) => new Promise((r) => { id += 1; waiting.set(id, r); child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', id, method, params })}\n`); });
const call = async (name, args) => {
  const res = await req('tools/call', { name, arguments: { project_dir: '.', ...args } });
  console.log(`${name}: ${res.result.content[0].text.split('\n').slice(0, 3).join(' | ')}`);
  return res.result;
};

await req('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'ci', version: '1' } });

const setup = await call('webshipjs_setup', { launch_url: site, min_wait_page: 0, install: false });
assert.equal(setup.isError, false);
assert.match(setup.structuredContent.webshipJs, /^2\./, 'the latest webship-js is a 2.x');
assert.equal(setup.structuredContent.warning, null);
// The scaffold wrote cucumber.js first, so setup kept it: point it at the site.
const cfg = await call('webshipjs_update_config', { launch_url: site, min_wait_page: 0 });
assert.deepEqual(cfg.structuredContent.changed, ['launch_url', 'min_wait_page']);

const steps = await call('webshipjs_list_steps', { category: 'categories' });
assert.ok(steps.structuredContent.total > 300, `${steps.structuredContent.total} steps`);
const click = await call('webshipjs_list_steps', { category: 'action', search: 'press' });
assert.ok(click.structuredContent.total > 0);

await call('webshipjs_create_feature', {
  filename: 'home--smoke.feature',
  overwrite: true,
  content: '@smoke\nFeature: Home\n\n  Scenario: The home page greets\n    Given I am on homepage\n    Then I should see "Welcome to Tiny Shop"\n\n  @wip\n  Scenario: A text that is not there\n    Given I am on homepage\n    Then I should see "Not on this page"\n',
});

const pass = await call('webshipjs_run_tests', { tags: '@smoke and not @wip' });
assert.equal(pass.structuredContent.passed, true, JSON.stringify(pass.structuredContent.output));

const fail = await call('webshipjs_run_tests', { tags: '@wip' });
assert.equal(fail.structuredContent.passed, false);
const [f] = fail.structuredContent.failures;
assert.match(f.step, /Not on this page/);
assert.equal(f.screenshots.length, 1, 'a failure screenshot');
assert.equal(f.pages.length, 1, 'a failure page');

const report = await call('webshipjs_generate_report', {});
assert.equal(report.structuredContent.run.source, 'run record');
assert.deepEqual(report.structuredContent.failurePages.sort(), [...f.screenshots, ...f.pages].sort());

const res = await req('resources/read', { uri: 'webshipjs://steps/all' });
assert.match(res.result.contents[0].text, /I should see/);

child.stdin.end();
console.log('latest webship-js 2.0.x: all checks passed');
