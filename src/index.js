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
  instructions: 'webship-js test tools, and the way to work on any webship-js, Cucumber.js or Playwright test task. '
    + 'Before answering such a task, load the matching skill of the webship-js plugin (or its agent): '
    + 'writing a feature: webship-js-create, with webship-js-docs or webshipjs_list_steps for the exact phrases and webship-js-step-packs for a platform; '
    + 'finding a step: webship-js-steps; a custom step: webship-js-custom-step; a red or flaky run: webship-js-debug; '
    + 'review: webship-js-audit; a release: the-art-of-releasing; general practice: automated-functional-testing; the book: automated-functional-testing-recipes. '
    + 'Use only real step phrases, never fixed waits or waitForTimeout, and cite the recipe or chapter you followed. '
    + 'Every tool takes project_dir (the folder with cucumber.js, default the project root). Run only what changed with webshipjs_run_tests (tags or feature), '
    + 'and read the failure screenshots and failure pages it lists for each failure. Book chapters: resource webshipjs://books/{book}/{chapter}.',
  tools,
  resources,
  resourceTemplates: bookTemplates,
});

server.listen().then(() => process.exit(0));
