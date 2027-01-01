# Changelog

All notable changes to this project are listed here, newest first.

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

[1.0.0]: https://github.com/webship/webship-js-claude-plugin/releases/tag/v1.0.0
