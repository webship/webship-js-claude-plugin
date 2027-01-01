# Notes on the book (known fixes)

Fixes found while building the webship-js Claude plugin, for *Automated Functional Testing Recipes* 1.1.x. They are not yet in the book; follow these notes where they differ.

- **Recipe 251:** Claude Code does not read `mcpServers` from `.claude/settings.json` (the book's Option 1). Project MCP servers go in `.mcp.json`, and each teammate approves a project server once. Option 2 needs `--scope project` and `--` before the command: `claude mcp add --scope project webship-js -- node <path>/src/index.js`. The plugin has no dependencies, so the `npm install` step is not needed. The plugin way: `claude plugin marketplace add webship/webship-js-claude-plugin`, then `claude plugin install webship-js@webship`.
- **Recipes 252 and 254:** `webshipjs_setup` also takes an `install` option. In plugin mode the tools are named `mcp__plugin_webship-js_webship-js__<tool>`. Tip 1 ("always add wait for AJAX after press Submit") does not hold for webship-js 2.x: actions settle the page and assertions wait on their own.
- **Recipe 255:** the real server has no MCP SDK dependency (it speaks JSON-RPC over stdio itself) and started at version 1.0.0; the book shows the SDK and 2.0.0.
- **Recipe 249:** the line `the "info@example.com" link should contain "mailto:" by "href" attr` can never pass on a correct mailto link; assert the link's `href` attribute with the attribute steps instead.
- **Recipes 256-263:** the plugin now ships the agents and skills the book describes, under the plugin's own names: agents `webship-js-tester`, `webship-js-step-author`, `webship-js-debugger`, `webship-js-release-gate`; skills `webship-js-init`, `webship-js-create`, `webship-js-run`, `webship-js-audit`, `webship-js-steps`, plus the knowledge skills.
