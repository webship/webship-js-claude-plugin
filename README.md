<p align="center"><img src="assets/logo.png" alt="Webship" width="120"></p>

# Webship-js Claude Plugin

[![CI](https://github.com/webship/webship-js-claude-plugin/actions/workflows/ci.yml/badge.svg)](https://github.com/webship/webship-js-claude-plugin/actions/workflows/ci.yml)

**The expert in automated functional testing with Cucumber.js and Playwright, through [webship-js](https://www.npmjs.com/package/webship-js).**

Install it and Claude knows how to test a website the webship-js way. It writes BDD features with real webship-js phrases, runs the suite, a tag or one feature, and reads the failure pages. It fixes what is wrong in the test, reports what is wrong in the product, and tells you whether a build can ship. It follows the book [Automated Functional Testing Recipes](https://webship.co/docs/books/automated-functional-testing-recipes), and [The Art of Releasing](https://webship.co/docs/books/the-art-of-releasing) for release gates.

## What is inside

| Part | What it gives Claude |
| --- | --- |
| **4 agents** | `webship-js-tester` (writes, runs and fixes features), `webship-js-step-author` (custom steps and step packs, the webship-js way), `webship-js-debugger` (red and flaky runs, triage), `webship-js-release-gate` (go or hold, from the test results and the release gates) |
| **7 task skills** | `webship-js-init` (set up a project), `webship-js-create` (write features), `webship-js-run` (run and report), `webship-js-debug` (a red or flaky run), `webship-js-custom-step` (write a step), `webship-js-audit` (review features and steps), `webship-js-steps` (find a step) |
| **Expert skill** | `automated-functional-testing`: Gherkin and scenario design, step design, waits and flaky tests, selectors and data, CI and reports, accessibility, visual, API and network checks, debugging and triage, Cucumber.js and Playwright for webship-js users, release gates. It cites the recipes by number. |
| **Knowledge skills** | `webship-js-docs` (the Webship JS 2.0.x docs and every built-in step, read from the code), `webship-js-step-packs` (all 150 `@webship-js/*-steps` packs and their steps), `automated-functional-testing-recipes` and `the-art-of-releasing` (the books' indexes, with chapters read on demand) |
| **MCP server** | eight tools that set up a project, write features and steps, run the suite, a tag or a feature, list the failures with their screenshots and failure pages, build the report, and list features and steps; resources for the step list, the tips and every book chapter |

The skills follow the Agent Skills format. Each `SKILL.md` is a short index, and the reference files load only when a task needs them. The same skills work in Claude Code and on claude.ai.

## Compatibility

The plugin follows webship-js's major line. Each plugin branch works with the webship-js line of the same number.

| Plugin | webship-js | Node.js | Branch |
| --- | --- | --- | --- |
| 2.0.x | 2.0.x (`^2.0.0`) | 24 and 26 | `2.0.x` (default) |
| 1.1.x | 2.0.x | 24 and 26 | tags `v1.1.0` to `v1.1.3` |

- `webshipjs_setup` installs `webship-js@^2.0`, and `webshipjs_setup` and `webshipjs_run_tests` warn when a project has another major line.
- package.json declares webship-js `^2.0.0` as an optional peer, so `npx` and plugin installs never pull it in.
- CI tests every change against the latest webship-js 2.0.x in a real browser.
- When webship-js 3.0.x comes, the plugin gets a matching `3.0.x` branch and a 3.0.0 release; the `2.0.x` branch stays for webship-js 2.0.x.

## Requirements

- Node.js 24 or later (for the MCP server; the skills need nothing).
- A webship-js project (`npm install webship-js`), or let the plugin create one.

## Use it in Claude Code (CLI, desktop app and IDEs)

Install the plugin from its marketplace:

```bash
claude plugin marketplace add webship/webship-js-claude-plugin
claude plugin install webship-js@webship
```

Or in a session: `/plugin marketplace add webship/webship-js-claude-plugin`, then `/plugin install webship-js@webship`.

Start a new session (or run `/reload-plugins`). Check what loaded with `/agents`, `/skills` and `/mcp`:

- agents: `webship-js:webship-js-tester` and the other three;
- skills: `/webship-js:webship-js-create` and the others;
- MCP: `plugin:webship-js:webship-js`, with tools named `mcp__plugin_webship-js_webship-js__webshipjs_*`.

For a team, install it at project scope. This records it in the project's `.claude/settings.json`, so every teammate who clones the repository is offered the plugin:

```bash
claude plugin install webship-js@webship --scope project
```

### Only the MCP server

To add just the eight tools to a project, register the server from [npm](https://www.npmjs.com/package/webship-js-claude-plugin). `--scope project` writes it into `.mcp.json`, the same line for every teammate:

```bash
claude mcp add --scope project webship-js -- npx -y webship-js-claude-plugin
```

Pin a version with `webship-js-claude-plugin@2.0.0`, or the line with `webship-js-claude-plugin@2.0`.

Or use a clone: `claude mcp add --scope project webship-js -- node /path/to/webship-js-claude-plugin/src/index.js`.

Claude Code does not read `mcpServers` from `.claude/settings.json`. Project servers go in `.mcp.json`, and each teammate approves a project server once, at the prompt in their first session or in `/mcp`. Installing the plugin needs no such approval.

## Use it in Claude Desktop

Download `webship-js.mcpb` from the [latest release](https://github.com/webship/webship-js-claude-plugin/releases/latest) and open it, or drag it into Settings, then Extensions. Choose your test project folder when it asks. The extension runs the MCP server on your computer, so Node.js 24 or later must be installed. For the expert knowledge in Desktop chats, also add the skills (next section).

## Use it on claude.ai (web, desktop and mobile apps)

Skills are uploaded as zip files, one per skill, each with the skill's folder at its root. Download the zips from the [latest release](https://github.com/webship/webship-js-claude-plugin/releases/latest) (`skill-<name>.zip`), or build them with `npm run build` (they land in `dist/claude-ai-skills/`). Then:

1. On claude.ai, open Settings, then Capabilities, and turn on code execution and file creation (skills need it; Pro, Max, Ultra, Team and Enterprise plans).
2. In the Skills section, choose to upload a skill, and upload each zip. `automated-functional-testing` is the one to start with; add `webship-js-docs` for the step phrases, `webship-js-step-packs` for a platform, and the two book skills.
3. On Team and Enterprise plans, an owner can add the skills for the whole organization.

On claude.ai the skills give the knowledge: writing features, reviewing steps, triage, release gates. Running a suite needs your machine, so use Claude Code or Claude Desktop for that. A remote, read-only "knowledge" MCP connector for claude.ai is planned (see below).

## Use it with the Claude API and the Agent SDK

**Skills API.** Upload a skill zip once, then name it in requests that use the code execution tool:

```bash
curl -X POST https://api.anthropic.com/v1/skills \
  -H "x-api-key: $ANTHROPIC_API_KEY" -H "anthropic-version: 2026-10-21" \
  -F "files[]=@automated-functional-testing.zip;filename=automated-functional-testing.zip"
```

```python
import anthropic

client = anthropic.Anthropic()
skill = client.skills.create(files=[open("automated-functional-testing.zip", "rb")])
reply = client.messages.create(
    model="claude-opus-5-6",
    max_tokens=4096,
    container={"skills": [{"type": "custom", "skill_id": skill.id, "version": "latest"}]},
    tools=[{"type": "code_execution_20250825", "name": "code_execution"}],
    messages=[{"role": "user", "content": "Write a webship-js feature for a login form."}],
)
```

```typescript
import Anthropic, { toFile } from "@anthropic-ai/sdk";
import fs from "node:fs";

const client = new Anthropic();
const skill = await client.skills.create({
  files: [await toFile(fs.createReadStream("automated-functional-testing.zip"), "automated-functional-testing.zip")],
});
const reply = await client.messages.create({
  model: "claude-opus-5-6",
  max_tokens: 4096,
  container: { skills: [{ type: "custom", skill_id: skill.id, version: "latest" }] },
  tools: [{ type: "code_execution_20250825", name: "code_execution" }],
  messages: [{ role: "user", content: "Write a webship-js feature for a login form." }],
});
```

**Agent SDK.** Load the whole plugin (agents, skills and the MCP server) from a clone:

```typescript
import { query } from "@anthropic-ai/claude-agent-sdk";

for await (const message of query({
  prompt: "Run the @smoke tests in ./tests-e2e and explain any failure.",
  options: { plugins: [{ type: "local", path: "./webship-js-claude-plugin" }] },
})) console.log(message);
```

```python
from claude_agent_sdk import query, ClaudeAgentOptions

async for message in query(
    prompt="Run the @smoke tests in ./tests-e2e and explain any failure.",
    options=ClaudeAgentOptions(plugins=[{"type": "local", "path": "./webship-js-claude-plugin"}]),
):
    print(message)
```

**MCP connector (Messages API).** The API's MCP connector reaches remote servers by URL only, so it cannot run the local server. It would connect to the planned remote knowledge server.

### Planned: a remote knowledge server

A remote server cannot run your local project. It can answer questions, though: look up steps and packs, docs, recipes and release gates. The plan is a read-only MCP server over HTTPS, built from the same knowledge files and with no user data. It would need a small Node.js host with TLS (a container or a serverless function) and a public URL. It is not deployed yet.

## The tools

| Tool | What it does | Inputs |
| --- | --- | --- |
| `webshipjs_setup` | Create a test project: `tests/features`, `tests/step-definitions/custom.js`, `tests/reports`, `tests/screenshots`, `cucumber.js`, `playwright.config.ts`. Installs webship-js when it is missing. Keeps an existing `cucumber.js`. | `project_dir`, `launch_url`, `min_wait_page` (3000), `install` (true) |
| `webshipjs_create_feature` | Write a `.feature` file into `tests/features/`. Will not replace a file unless `overwrite` is true. | `project_dir`, `filename`, `content`, `overwrite` |
| `webshipjs_create_custom_step` | Add a step definition to `tests/step-definitions/custom.js`, or change or remove one: `mode` `replace` or `remove` with `match`, a phrase the step handles. Checks the syntax before it writes. | `project_dir`, `step_code`, `mode` (`append`, `replace`, `remove`), `match` |
| `webshipjs_run_tests` | Run the suite with the project's own cucumber-js: everything, a tag expression, one feature (or `file:line`), or a scenario name. Returns passed or failed, the counts, and for each failure the step, the error, the failure screenshot and the failure page, plus the report paths. | `project_dir`, `tags`, `feature`, `name`, `timeout` (s) |
| `webshipjs_generate_report` | Build the HTML (or PDF) report from the last run with webship-js `generate-reports`, and summarise it with the failures and their failure pages. It lists only the failure pages of the run that wrote the report (from the run record, or by file time for a run made elsewhere), and says so. | `project_dir`, `format` (`html`, `pdf`, `all`) |
| `webshipjs_list_features` | List the feature files with their scenario counts, tags and scenarios (name and line). | `project_dir`, `tags` |
| `webshipjs_list_steps` | The step reference, read from the installed webship-js, every `@webship-js/*` step pack and the project's own steps. | `category`, `project_dir`, `search` |
| `webshipjs_update_config` | Change `launchUrl`, `minWaitTime.page` and the step timeout in `cucumber.js`. | `project_dir`, `launch_url`, `min_wait_page`, `timeout` (ms) |

Every tool takes `project_dir`, read against the Claude Code project (default `.`); no tool reaches outside it. Resources: `webshipjs://steps/all` (the steps of the webship-js project at the project root, or of the first one found in a folder below it, such as `e2e/`), `webshipjs://tips`, and `webshipjs://books/{book}/{chapter}` (a book chapter, fetched from its public repository and cached for a day).

### A failed run

```
$ npx cucumber-js --config cucumber.js --tags @cart
Result: FAILED (exit 1) in 14.2 s
Scenarios: 3 (2 passed, 1 failed)

Failures:
1. Cart checkout / An empty checkout shows the warning (tests/features/cart--checkout.feature:9)
   Step (line 11): Then I should see "Your cart is empty"
   The text "Your cart is empty" was not found on the page after 5 seconds.
   Screenshot: tests/screenshots/failed_20270101_120000.cart--checkout.feature_11.png
   Failure page: tests/screenshots/failed_20270101_120000.cart--checkout.feature_11.html

Reports: JSON tests/reports/cucumber_report.json, HTML tests/reports/cucumber_report.html
```

## The knowledge and where it comes from

| Skill | Source | Licence | In the plugin |
| --- | --- | --- | --- |
| `webship-js-docs` | webship-js on npm (its `docs/` and step definitions) | MIT | bundled |
| `webship-js-step-packs` | every `@webship-js/*-steps` package on npm, with links to webship.co/docs | MIT | bundled (steps and links) |
| `automated-functional-testing-recipes` | github.com/webship/automated-functional-testing-recipes | all rights reserved | the index only; chapters read on demand |
| `the-art-of-releasing` | github.com/webship/the-art-of-releasing | all rights reserved | the index only; chapters read on demand |
| Webship Workspace docs | webship.co/docs/webship-workspace | GPL-2.0 | the index only, with links |

`knowledge-sources.json` records the versions and the date. `npm run refresh-knowledge` (`scripts/refresh-knowledge.sh`) rebuilds the knowledge from npm and GitHub. With `WEBSHIP_SITE_SOURCES` it also reads the webship.co generator sources, to link each step to its docs page.

## Expert evals

`npm run evals` runs ten prompts (`evals/cases.json`) through `claude -p` with the plugin loaded, and checks the answers. Every Gherkin line must be a real webship-js phrase, with no fixed waits and no `waitForTimeout`. The answers must also cite a recipe or chapter and hold the expected facts. `evals/last-run.json` keeps the last result.

## Development

```bash
git clone https://github.com/webship/webship-js-claude-plugin.git
cd webship-js-claude-plugin
npm ci                    # the dev dependency: cucumber-js, for the run tests
npm test                  # the tools, the server, every skill and agent, the zips
npm run build             # dist/claude-ai-skills/*.zip and dist/webship-js.mcpb
claude plugin validate .
claude --plugin-dir .     # try it without installing
```

`npm test` also works in a fresh clone with no install: it then skips the tests that run cucumber-js, and says so. CI runs the full tests on Node.js 24 and 26, a fresh-clone run with no install, and the tools against the latest webship-js 2.0.x in a real browser.

## Links

- webship-js: [npm](https://www.npmjs.com/package/webship-js), [GitHub](https://github.com/webship/webship-js), [docs](https://webship.co/docs/webship-js/2.0.x)
- Books: [Automated Functional Testing Recipes](https://webship.co/docs/books/automated-functional-testing-recipes), [The Art of Releasing](https://webship.co/docs/books/the-art-of-releasing)
- Issues: [github.com/webship/webship-js-claude-plugin/issues](https://github.com/webship/webship-js-claude-plugin/issues)

## License

MIT, the same as webship-js. See [LICENSE](LICENSE). The two books are copyright Rajab Natshah, all rights reserved; the plugin holds only their tables of contents.
