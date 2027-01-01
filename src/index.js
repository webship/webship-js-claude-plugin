#!/usr/bin/env node
// webship-js-claude-plugin: the webship-js test tools for Claude Code, as an MCP server
// over stdio. Claude Code starts it (node src/index.js) and talks MCP over stdin/stdout;
// nothing but MCP messages may go to stdout.

import fs from 'node:fs';
import { createServer } from './server.js';
import { resources, tools } from './tools.js';
import { bookTemplates } from './books.js';

const { version } = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8'));

const [major] = process.versions.node.split('.').map(Number);
if (major < 24) {
  process.stderr.write(`webship-js-claude-plugin needs Node.js 24 or later (this is ${process.version}).\n`);
  process.exit(1);
}

export const server = createServer({
  name: 'webship-js',
  version,
  instructions: 'webship-js test tools. Every tool takes project_dir (the folder with cucumber.js, default the project root). '
    + 'Use webshipjs_list_steps before writing a feature, write features with webshipjs_create_feature, run them with webshipjs_run_tests '
    + '(tags or feature to narrow the run), and read the failure screenshots and failure pages it lists for each failure. '
    + 'Book chapters: resource webshipjs://books/{book}/{chapter}.',
  tools,
  resources,
  resourceTemplates: bookTemplates,
});

server.listen().then(() => process.exit(0));
