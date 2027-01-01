import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from '../src/server.js';
import { resources, tools } from '../src/tools.js';
import { bookTemplates } from '../src/books.js';

const here = path.dirname(fileURLToPath(import.meta.url));
export const FIXTURE = path.join(here, 'fixtures', 'tiny-project');
// Inside the repository, so the fixture finds the repository's @cucumber/cucumber.
export const TMP = path.join(here, '.tmp');
// The plugin's data folder (run records, book cache) stays inside the test folder.
process.env.CLAUDE_PLUGIN_DATA = path.join(TMP, 'plugin-data');

let n = 0;
/** A fresh copy of the tiny fixture project. */
export function makeProject(name = 'project', { withPackages = true } = {}) {
  const dir = path.join(TMP, `${name}-${process.pid}-${(n += 1)}`);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.cpSync(FIXTURE, dir, { recursive: true, filter: (src) => withPackages || !src.includes(`${path.sep}node_modules`) });
  return dir;
}

export function cleanTmp() {
  fs.rmSync(TMP, { recursive: true, force: true });
}

export const server = createServer({ name: 'webship-js', version: 'test', tools, resources, resourceTemplates: bookTemplates });

let id = 0;
export async function rpc(method, params) {
  return server.handle({ jsonrpc: '2.0', id: (id += 1), method, params });
}

/** Call a tool; returns { text, data, isError }. */
export async function call(name, args) {
  const res = await rpc('tools/call', { name, arguments: args });
  if (res.error) throw new Error(res.error.message);
  const { content, structuredContent, isError } = res.result;
  return { text: content[0].text, data: structuredContent, isError };
}
