import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const json = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));

test('plugin.json, marketplace.json and package.json agree', () => {
  const pkg = json('package.json');
  const plugin = json('.claude-plugin/plugin.json');
  const market = json('.claude-plugin/marketplace.json');
  assert.equal(plugin.version, pkg.version);
  assert.equal(plugin.license, pkg.license);
  assert.equal(market.plugins.length, 1);
  assert.equal(market.plugins[0].name, plugin.name);
  assert.equal(market.plugins[0].source, './');
  assert.ok(market.owner && market.owner.name);
});

test('the plugin starts the server that is in the repository', () => {
  const { mcpServers } = json('.claude-plugin/plugin.json');
  const server = mcpServers['webship-js'];
  assert.equal(server.command, 'node');
  const entry = server.args[0].replace('${CLAUDE_PLUGIN_ROOT}', ROOT);
  assert.ok(fs.existsSync(entry), entry);
  assert.equal(json('package.json').bin['webship-js-claude-plugin'], 'src/index.js');
});

test('no runtime dependencies: the plugin runs from a clone without npm install', () => {
  const pkg = json('package.json');
  assert.equal(pkg.dependencies, undefined);
  // webship-js is an optional peer: npx and plugin installs never pull it in.
  assert.equal(pkg.peerDependencies['webship-js'], '^2.0.0');
  assert.equal(pkg.peerDependenciesMeta['webship-js'].optional, true);
  assert.equal(json('.claude-plugin/marketplace.json').plugins[0].version, pkg.version);
  assert.equal(json('mcpb/manifest.json').version, pkg.version);
  assert.equal(pkg.type, 'module');
  assert.match(pkg.engines.node, />=\s*24/);
});

test('CHANGELOG has the current version', () => {
  const { version } = json('package.json');
  assert.match(fs.readFileSync(path.join(ROOT, 'CHANGELOG.md'), 'utf8'), new RegExp(`## \\[?${version.replace(/\./g, '\\.')}`));
});

test('package-lock.json matches package.json (plugin installs check it)', () => {
  const pkg = json('package.json');
  const root = json('package-lock.json').packages[''];
  assert.equal(root.version, pkg.version);
  assert.deepEqual(root.peerDependencies || {}, pkg.peerDependencies || {});
  assert.deepEqual(root.devDependencies || {}, pkg.devDependencies || {});
  assert.deepEqual(root.dependencies || {}, pkg.dependencies || {});
});
