<p align="center"><img src="assets/logo.png" alt="Webship" width="120"></p>

# Webship-js Claude Plugin

[![CI](https://github.com/webship/webship-js-claude-plugin/actions/workflows/ci.yml/badge.svg)](https://github.com/webship/webship-js-claude-plugin/actions/workflows/ci.yml)

The [webship-js](https://www.npmjs.com/package/webship-js) test tools for Claude Code. Once installed, Claude has eight tools next to Bash and Read: it sets up a webship-js project, writes features and custom steps, runs the suite, a tag or a feature, and reads the results. When a scenario fails, the result names the step, the error, and the failure screenshot and failure page that webship-js saved, with the report paths.

It is a Model Context Protocol (MCP) server over stdio, packaged as a Claude Code plugin. It has no runtime dependencies: Node.js 24 or later is all it needs.

The plugin is described in the book [Automated Functional Testing Recipes](https://github.com/webship/automated-functional-testing-recipes), chapter 31, Recipes 251 to 255.

## Requirements

- Node.js 24 or later.
- Claude Code.
- A webship-js project (`npm install webship-js`), or let `webshipjs_setup` create one.

## Install

Pick one of the two ways. Both give the same eight tools.

### 1. As a Claude Code plugin

In your terminal:

```bash
claude plugin marketplace add webship/webship-js-claude-plugin
claude plugin install webship-js@webship
```

Or in a Claude Code session:

```
/plugin marketplace add webship/webship-js-claude-plugin
/plugin install webship-js@webship
```

Start a new session (or run `/reload-plugins`). The tools show up as `mcp__plugin_webship-js_webship-js__webshipjs_*`.

For a team, install it at project scope, so it is recorded in the project's `.claude/settings.json` and every teammate who clones the repository is offered the same plugin:

```bash
claude plugin install webship-js@webship --scope project
```

### 2. As a standalone MCP server

Clone the plugin once, then register it in your project with `claude mcp add`. `--scope project` writes the server into `.mcp.json` at the project root, the file you commit for the team:

```bash
git clone https://github.com/webship/webship-js-claude-plugin.git ~/webship-js-claude-plugin
cd /path/to/your-project
claude mcp add --scope project webship-js -- node ~/webship-js-claude-plugin/src/index.js
```

That `.mcp.json` holds a path on your machine. For a `.mcp.json` that works on every teammate's machine without a clone, let npx fetch the tagged release from GitHub:

```bash
claude mcp add --scope project webship-js -- npx -y github:webship/webship-js-claude-plugin#v1.0.0
```

Either way, `.mcp.json` looks like this:

```json
{
  "mcpServers": {
    "webship-js": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "github:webship/webship-js-claude-plugin#v1.0.0"],
      "env": {}
    }
  }
}
```

Leave out `--scope project` to register it for yourself only (local scope), or use `--scope user` for all your projects.

Claude Code does not read `mcpServers` from `.claude/settings.json`: project servers go in `.mcp.json`, and `claude mcp add` writes them for you.

### Approve the project server once

Claude Code does not start a server from a project's `.mcp.json` until you approve it. Each teammate approves the `webship-js` server once, at the prompt in their first session in the project, or in `/mcp`. Check it with:

```bash
claude mcp list
```

The plugin way (1) needs no such approval: installing the plugin is the approval.

## The tools

| Tool | What it does | Inputs |
| --- | --- | --- |
| `webshipjs_setup` | Create a test project: `tests/features`, `tests/step-definitions/custom.js`, `tests/reports`, `tests/screenshots`, `cucumber.js`, `playwright.config.ts`. Installs webship-js when it is missing. Keeps an existing `cucumber.js`. | `project_dir`, `launch_url`, `min_wait_page` (3000), `install` (true) |
| `webshipjs_create_feature` | Write a `.feature` file into `tests/features/`. Will not replace a file unless `overwrite` is true. | `project_dir`, `filename`, `content`, `overwrite` |
| `webshipjs_create_custom_step` | Append a step definition to `tests/step-definitions/custom.js`, after a syntax check. | `project_dir`, `step_code` |
| `webshipjs_run_tests` | Run the suite with the project's own cucumber-js: everything, a tag expression, one feature (or `file:line`), or a scenario name. Returns passed or failed, the counts, and for each failure the step, the error, the failure screenshot and the failure page, plus the report paths. | `project_dir`, `tags`, `feature`, `name`, `timeout` (s) |
| `webshipjs_generate_report` | Build the HTML (or PDF) report from the last run with webship-js `generate-reports`, and summarise it with the failures and their failure pages. | `project_dir`, `format` (`html`, `pdf`, `all`) |
| `webshipjs_list_features` | List the feature files with their scenario counts, tags and scenarios (name and line). | `project_dir`, `tags` |
| `webshipjs_list_steps` | The step reference, read from the installed webship-js, every `@webship-js/*` step pack and the project's own steps. | `category` (`categories`, `all`, `navigation`, `form`, `project`, a pack name, ...), `project_dir`, `search` |
| `webshipjs_update_config` | Change `launchUrl`, `minWaitTime.page` and the step timeout in `cucumber.js`. | `project_dir`, `launch_url`, `min_wait_page`, `timeout` (ms) |

Every tool takes `project_dir`, the folder that holds `cucumber.js`, read against the Claude Code project (default `.`). No tool reaches outside it, and everything the tools write is an ordinary file that shows up in `git diff`.

It also serves two resources: `webshipjs://steps/all`, every step the project can use, one line each, and `webshipjs://tips`, the house rules for writing features.

### A failed run

```
$ npx cucumber-js --config cucumber.js --tags @cart
Result: FAILED (exit 1) in 14.2 s
Scenarios: 3 (2 passed, 1 failed)

Failures:
1. Cart checkout / An empty checkout shows the warning (tests/features/cart--checkout.feature:9)
   Step (line 11): Then I should see "Your cart is empty"
   The text "Your cart is empty" was not found on the page.
   Screenshot: tests/screenshots/failed_20270101_120000.cart--checkout.feature_11.png
   Failure page: tests/screenshots/failed_20270101_120000.cart--checkout.feature_11.html

Reports: JSON tests/reports/cucumber_report.json, HTML tests/reports/cucumber_report.html
```

The same result comes back as structured content (`passed`, `counts`, `failures[]` with `screenshots` and `pages`, `failurePages`, `reports`), so Claude can open the failure page and the screenshot next.

## In a conversation

```
You: Set up a test project for https://mystore.ddev.site in tests-e2e
You: Which steps can fill in a form?
You: Write a login test and run it
You: Rerun only @checkout
You: Why did it fail? Show me the failure page
```

## Settings

| Environment variable | Default | What it is |
| --- | --- | --- |
| `WEBSHIP_MCP_RUN_TIMEOUT` | `900` | Seconds before `webshipjs_run_tests` stops a run when no `timeout` is given. |
| `WEBSHIP_MCP_INSTALL_TIMEOUT` | `900` | Seconds for `npm install webship-js` in `webshipjs_setup`. |

The webship-js variables (`LAUNCH_URL`, `WEBSHIP_SCREENSHOT_DIR`, `WEBSHIP_REPORT_JSON`, `WEBSHIP_REPORT_OUT`, ...) are read the way webship-js reads them. Pass them with `claude mcp add -e NAME=value`.

## Development

```bash
git clone https://github.com/webship/webship-js-claude-plugin.git
cd webship-js-claude-plugin
npm install
npm test
claude plugin validate .
```

The tests run every tool against a tiny fixture project in `test/fixtures/tiny-project`, with a real cucumber-js run and no browser. CI runs them on Node.js 24 and 26.

Try the plugin from the clone without installing it:

```bash
claude --plugin-dir .
```

## Links

- webship-js: [npm](https://www.npmjs.com/package/webship-js), [GitHub](https://github.com/webship/webship-js), [docs](https://webship.co/docs/webship-js/2.0.x)
- The book: [Automated Functional Testing Recipes](https://github.com/webship/automated-functional-testing-recipes)
- Issues: [github.com/webship/webship-js-claude-plugin/issues](https://github.com/webship/webship-js-claude-plugin/issues)

## License

MIT, the same as webship-js. See [LICENSE](LICENSE).
