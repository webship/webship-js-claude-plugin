# Changelog

All notable changes to this project are listed here, newest first.

## [Unreleased]

### Fixed

- `package-lock.json` now matches package.json (version and the optional webship-js peer). Claude Code warned about the mismatch when it installed the plugin. The npm package was not affected, because npm does not publish the lock file.

## [2.0.0] - 2027-01-01

The plugin's version now follows webship-js's major line: plugin 2.0.x works with webship-js 2.0.x. There is no breaking change from 1.1.3.

### Added

- The `2.0.x` branch is the default branch, as in webship-js.
- webship-js `^2.0.0` as an optional peer dependency. `npx` and plugin installs do not install it.
- `webshipjs_setup` installs `webship-js@^2.0`. `webshipjs_setup` and `webshipjs_run_tests` warn when a project has another webship-js major line.
- A CI job that runs the MCP tools against the latest webship-js 2.0.x in a real browser (`test/e2e/latest-webship-js.mjs`).
- README: a compatibility table, and the rule for the next line (webship-js 3.0.x gets a plugin `3.0.x` branch).

### Changed

- The README installs the MCP server from npm: `npx -y webship-js-claude-plugin`.

### Fixed

- `webshipjs_run_tests` reported `npx cucumber-js ...` as the command it ran, but it runs node with the project's cucumber-js directly. It now reports the real command (`command`) and, separately, the same run to type by hand (`rerun`). For a single feature it also names the one-run config it used.
- `npm test` failed in a fresh clone until `npm install` was run. It now runs with no install, skipping only the tests that run cucumber-js and saying so. The README says to run `npm ci` for the full tests, and a CI job proves a fresh-clone run.

## [1.1.3] - 2027-01-01

### Fixed

- The `webshipjs://steps/all` resource read only the folder Claude Code runs in, so with the tests in `e2e/` it answered that webship-js was not installed. It now uses the project root when webship-js is there. Otherwise it uses the first webship-js project found in a folder below it (a folder with a cucumber config and webship-js installed, a few levels deep, skipping `node_modules`). It names the project it read and any others it found.

## [1.1.2] - 2027-01-01

### Fixed

- `webshipjs_generate_report` listed failure screenshots left over from earlier runs. It now lists only the failure pages of the run that wrote the report. It knows them from a run record that `webshipjs_run_tests` keeps in the plugin's data folder, or, for a run made elsewhere, from the file times. The result says which run and how many older pages were left out.
- `webshipjs_run_tests` says that its failure pages are only the files this run saved.

## [1.1.1] - 2027-01-01

### Added

- `webshipjs_create_custom_step` can change or remove a custom step: `mode` `replace` or `remove`, with `match` set to a phrase the step handles or text of its pattern. The step's doc comment goes with it. The tool keeps its name from the book.
- The webship-js-docs and webship-js-steps skills, and the `webshipjs_list_steps` description, say which step file holds which steps (clicks and presses are in `action`).
- `mcpName` in package.json, for the official MCP Registry.

## [1.1.0] - 2027-01-01

### Added

- Four agents: `webship-js-tester`, `webship-js-step-author`, `webship-js-debugger`, `webship-js-release-gate`. Each one loads the right skill for its task, and the step author keeps the webship-js steps standard (helpers only, waits from configuration, no literal timeouts, no sleeps).
- The expert skill `automated-functional-testing`, with reference files that cite the recipes by number: Gherkin and scenarios, steps and packs, waits and flaky tests, selectors and data, CI and reports, accessibility, visual, API and network checks, debugging and triage, Cucumber.js and Playwright for webship-js users, and release gates.
- Seven task skills: `webship-js-init`, `webship-js-create`, `webship-js-run`, `webship-js-debug`, `webship-js-custom-step`, `webship-js-audit`, `webship-js-steps`.
- Four knowledge skills:
  - `webship-js-docs`: the Webship JS 2.0.x docs and every built-in step, read from the code.
  - `webship-js-step-packs`: 150 published packs and their steps.
  - `automated-functional-testing-recipes` and `the-art-of-releasing`: the books' indexes, with chapters read on demand.
- The book notes: fixes to Recipes 249 and 251-263 that are not yet in the book.
- MCP resource template `webshipjs://books/{book}/{chapter}`: a chapter read from the book's public repository, cached for a day.
- `scripts/refresh-knowledge.sh`: rebuilds the knowledge from npm, GitHub and the webship.co generator sources. `knowledge-sources.json` records the sources.
- Release assets, built with `npm run build`:
  - a skill zip per skill, for claude.ai and the Skills API;
  - `webship-js.mcpb`, a Claude Desktop extension of the MCP server.
- Tests that every `SKILL.md` and agent follows the Agent Skills and Claude Code rules, that the zips build, and that the plugin stays within the directory limits.
- Ten expert evals (`npm run evals`); the last run with a small model passed 9 of 10 (`evals/last-run.json`).

### Changed

- The plugin, package and marketplace descriptions name it the expert in automated functional testing with Cucumber.js and Playwright, through webship-js.
- README: what is inside, and how to use it in Claude Code, Claude Desktop, claude.ai, the Claude API and the Agent SDK.
- The MCP server's instructions tell Claude which skill to load for each kind of webship-js task.

## [1.0.0] - 2027-01-01

### Added

- The MCP server over stdio, with no runtime dependencies (Node.js 24 or later).
- The eight tools of the book, Recipe 252: `webshipjs_setup`, `webshipjs_create_feature`, `webshipjs_create_custom_step`, `webshipjs_run_tests`, `webshipjs_generate_report`, `webshipjs_list_features`, `webshipjs_list_steps`, `webshipjs_update_config`.
- `webshipjs_run_tests` runs all features, a tag expression, one feature or `file:line`, or a scenario name, and returns structured results: passed or failed, counts, and for each failure the step, the error, the failure screenshot and the failure page, plus the report paths.
- `webshipjs_list_steps` reads the steps of the installed webship-js, every `@webship-js/*` step pack and the project's own steps.
- The two resources of Recipe 254: `webshipjs://steps/all` and `webshipjs://tips`.
- Claude Code plugin manifest and a marketplace entry: `claude plugin marketplace add webship/webship-js-claude-plugin`, then `claude plugin install webship-js@webship`.
- Standalone install with `claude mcp add --scope project`, which writes `.mcp.json`.
- Unit tests for every tool against a tiny fixture project, and CI on Node.js 24 and 26.

[2.0.0]: https://github.com/webship/webship-js-claude-plugin/releases/tag/v2.0.0
[1.1.3]: https://github.com/webship/webship-js-claude-plugin/releases/tag/v1.1.3
[1.1.2]: https://github.com/webship/webship-js-claude-plugin/releases/tag/v1.1.2
[1.1.1]: https://github.com/webship/webship-js-claude-plugin/releases/tag/v1.1.1
[1.1.0]: https://github.com/webship/webship-js-claude-plugin/releases/tag/v1.1.0
[1.0.0]: https://github.com/webship/webship-js-claude-plugin/releases/tag/v1.0.0
