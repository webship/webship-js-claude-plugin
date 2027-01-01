import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { rpc, call } from './helpers.js';

const ENTRY = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'src', 'index.js');
const TOOLS = [
  'webshipjs_setup', 'webshipjs_create_feature', 'webshipjs_create_custom_step', 'webshipjs_run_tests',
  'webshipjs_generate_report', 'webshipjs_list_features', 'webshipjs_list_steps', 'webshipjs_update_config',
];

test('initialize answers with the asked protocol version and the capabilities', async () => {
  const res = await rpc('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 't', version: '1' } });
  assert.equal(res.result.protocolVersion, '2025-06-18');
  assert.ok(res.result.capabilities.tools);
  assert.ok(res.result.capabilities.resources);
  assert.equal(res.result.serverInfo.name, 'webship-js');
});

test('an unknown protocol version gets the newest one', async () => {
  const res = await rpc('initialize', { protocolVersion: '1999-01-01' });
  assert.equal(res.result.protocolVersion, '2025-11-25');
});

test('tools/list has the eight tools of the book, each with an object schema', async () => {
  const res = await rpc('tools/list', {});
  assert.deepEqual(res.result.tools.map((t) => t.name), TOOLS);
  for (const t of res.result.tools) {
    assert.equal(t.inputSchema.type, 'object');
    assert.ok(t.description.length > 20, t.name);
  }
});

test('resources: the step list and the tips', async () => {
  const list = await rpc('resources/list', {});
  assert.deepEqual(list.result.resources.map((r) => r.uri), ['webshipjs://steps/all', 'webshipjs://tips']);
  const tips = await rpc('resources/read', { uri: 'webshipjs://tips' });
  assert.match(tips.result.contents[0].text, /page--test-category\.feature/);
  const missing = await rpc('resources/read', { uri: 'webshipjs://nope' });
  const templates = await rpc('resources/templates/list', {});
  assert.deepEqual(templates.result.resourceTemplates.map((t) => t.uriTemplate), ['webshipjs://books/{book}/{chapter}']);
  assert.equal(missing.error.code, -32002);
});

test('unknown methods and tools are errors; notifications get no answer', async () => {
  assert.equal((await rpc('nope/nope', {})).error.code, -32601);
  assert.equal((await rpc('tools/call', { name: 'nope', arguments: {} })).error.code, -32602);
  const { handle } = (await import('./helpers.js')).server;
  assert.equal(await handle({ jsonrpc: '2.0', method: 'notifications/initialized' }), null);
});

test('arguments are checked against the schema', async () => {
  const r = await call('webshipjs_setup', { project_dir: '.', min_wait_page: 'slow' });
  assert.equal(r.isError, true);
  assert.match(r.text, /"min_wait_page" must be integer/);
  assert.match(r.text, /"launch_url" is required/);
  const u = await call('webshipjs_list_features', { project_dir: '.', colour: 'blue' });
  assert.match(u.text, /unknown argument "colour"/);
});

test('the stdio server answers over stdin/stdout, one JSON message per line', async () => {
  const child = spawn(process.execPath, [ENTRY], { stdio: ['pipe', 'pipe', 'pipe'] });
  const lines = [];
  let buf = '';
  child.stdout.on('data', (d) => {
    buf += d;
    let i;
    while ((i = buf.indexOf('\n')) >= 0) { lines.push(JSON.parse(buf.slice(0, i))); buf = buf.slice(i + 1); }
  });
  const send = (m) => child.stdin.write(`${JSON.stringify(m)}\n`);
  send({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 't', version: '1' } } });
  send({ jsonrpc: '2.0', method: 'notifications/initialized' });
  send({ jsonrpc: '2.0', id: 2, method: 'tools/list' });
  child.stdin.write('not json\n');
  child.stdin.end();
  await new Promise((r) => child.on('close', r));
  assert.equal(lines.length, 3);
  const byId = (i) => lines.find((l) => l.id === i);
  assert.match(byId(1).result.serverInfo.version, /^\d+\.\d+\.\d+/);
  assert.equal(byId(2).result.tools.length, 8);
  assert.equal(byId(null).error.code, -32700);
});
