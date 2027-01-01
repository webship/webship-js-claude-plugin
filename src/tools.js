// The eight webship-js tools (Automated Functional Testing Recipes, Recipe 252) and the
// two resources (Recipe 254). Every tool stays inside the project_dir it is given.

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { baseDir, configFile, findPackage, findProjects, inside, projectRoot, readJson, readSettings, rel, walk } from './project.js';
import { matchesTags, parseFeature } from './gherkin.js';
import { allSteps, phrase, stepBlocks, stepMatcher } from './steps.js';
import { attachFailurePages, collectResults, cucumberBin, failureSnapshot, failureText, reportRun, runCommand, saveRunRecord, tail } from './run.js';

const DEFAULTS = {
  // Seconds. Tool inputs override these; so do the environment variables.
  runTimeout: Number(process.env.WEBSHIP_MCP_RUN_TIMEOUT) || 900,
  installTimeout: Number(process.env.WEBSHIP_MCP_INSTALL_TIMEOUT) || 900,
  outputLines: 60,
};

// The webship-js major line this plugin line works with (plugin 2.0.x for webship-js 2.0.x).
export const WEBSHIP_JS_RANGE = '^2.0';
export const WEBSHIP_JS_MAJOR = 2;

/** A warning when the project's webship-js is of another major line, else null. */
export function majorWarning(root) {
  const core = findPackage(root, 'webship-js');
  if (!core) return null;
  let version = '';
  try { version = readJson(path.join(core, 'package.json')).version || ''; } catch { return null; }
  const major = Number(String(version).split('.')[0]);
  if (major === WEBSHIP_JS_MAJOR) return null;
  return `This project has webship-js ${version}; this plugin line (2.0.x) works with webship-js ${WEBSHIP_JS_MAJOR}.0.x. Use the plugin line that matches webship-js ${major}.x, or install webship-js@${WEBSHIP_JS_RANGE}.`;
}

const projectDirProp = {
  type: 'string',
  description: 'The webship-js project folder, relative to the Claude Code project (default ".").',
  default: '.',
};

const obj = (properties, required = []) => ({ type: 'object', properties, required, additionalProperties: false });

const compiles = (src) => {
  try {
    new vm.Script(`(function (exports, require, module, __filename, __dirname) {\n${src}\n})`, { filename: 'custom.js' });
    return null;
  } catch (e) {
    return e.message;
  }
};

/** A config file that loads the project's default profile and runs only `paths`. */
function featureConfig(cfg, paths) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'webship-js-mcp-'));
  const file = path.join(dir, 'cucumber.cjs');
  fs.writeFileSync(file, `// Made by webshipjs_run_tests for one run.
const loaded = require(${JSON.stringify(cfg)});
const profile = (loaded && loaded.default) || loaded;
module.exports = { default: { ...profile, paths: ${JSON.stringify(paths)} } };
`);
  return file;
}

const CUSTOM_STEPS = `const { Given, When, Then } = require('@cucumber/cucumber');
const playwrightConfig = require(require('path').join(process.cwd(), 'playwright.config'));

// Add your custom step definitions here.
`;

/** Change launchUrl, minWaitTime.page and the step timeout in cucumber.js source. */
export function editConfig(src, { launch_url, min_wait_page, timeout }) {
  const changed = [];
  const missing = [];
  let out = src;
  const swap = (key, re, fn) => {
    if (re.test(out)) { out = out.replace(re, fn); changed.push(key); } else missing.push(key);
  };
  if (launch_url !== undefined) {
    const safe = launch_url.replace(/['\\]/g, '');
    swap('launch_url', /(launchUrl:\s*(?:process\.env\.LAUNCH_URL\s*\|\|\s*)?)(['"`])[^'"`]*\2/, (_, a) => `${a}'${safe}'`);
  }
  if (min_wait_page !== undefined) {
    swap('min_wait_page', /(minWaitTime:\s*\{[^}]*?\bpage:\s*)\d+/, (_, a) => `${a}${min_wait_page}`);
  }
  if (timeout !== undefined) {
    if (/^(\s*)timeout:\s*\d+/m.test(out)) swap('timeout', /^(\s*timeout:\s*)\d+/m, (_, a) => `${a}${timeout}`);
    else swap('timeout', /(default:\s*\{)/, (_, a) => `${a}\n    timeout: ${timeout},`);
  }
  return { source: out, changed, missing };
}

export const tools = [
  {
    name: 'webshipjs_setup',
    title: 'Set up a webship-js test project',
    description: 'Create a webship-js test project in project_dir: tests/features, tests/step-definitions/custom.js, tests/reports, tests/screenshots, cucumber.js and playwright.config.ts, with the launch URL and the page wait set. Installs webship-js 2.0.x (npm, webship-js@^2.0) when it is missing and install is true, and warns when the project has another major line. An existing cucumber.js is kept.',
    annotations: { destructiveHint: false, idempotentHint: true, openWorldHint: true },
    inputSchema: obj({
      project_dir: projectDirProp,
      launch_url: { type: 'string', format: 'uri', description: 'The site under test, such as https://mysite.ddev.site.' },
      min_wait_page: { type: 'integer', minimum: 0, default: 3000, description: 'worldParameters.minWaitTime.page in ms.' },
      install: { type: 'boolean', default: true, description: 'Run npm install webship-js@^2.0 (and its scaffold) when the project has no webship-js.' },
    }, ['launch_url']),
    async handler({ project_dir, launch_url, min_wait_page, install }) {
      const root = projectRoot(project_dir, { mustExist: false });
      fs.mkdirSync(root, { recursive: true });
      const log = [];
      const hadConfig = Boolean(configFile(root));
      let core = findPackage(root, 'webship-js');
      if (!core && install) {
        if (!fs.existsSync(path.join(root, 'package.json'))) {
          const name = path.basename(root).toLowerCase().replace(/[^a-z0-9._-]+/g, '-').replace(/^[._-]+/, '') || 'webship-js-tests';
          fs.writeFileSync(path.join(root, 'package.json'), `${JSON.stringify({ name, version: '1.0.0', private: true }, null, 2)}\n`);
          log.push('wrote package.json');
        }
        const npm = await runCommand('npm', ['install', '--save', `webship-js@${WEBSHIP_JS_RANGE}`], { cwd: root, env: { INIT_CWD: root }, timeoutSeconds: DEFAULTS.installTimeout });
        log.push(`npm install webship-js@${WEBSHIP_JS_RANGE}: ${npm.code === 0 ? 'done' : `failed (exit ${npm.code})`} in ${npm.seconds} s`);
        if (npm.code !== 0) {
          return { isError: true, summary: `npm install webship-js@${WEBSHIP_JS_RANGE} failed in ${root}.\n${tail(npm.output, 30)}`, data: { project: root, log } };
        }
        core = findPackage(root, 'webship-js');
      }
      if (core && !fs.existsSync(path.join(root, 'playwright.config.ts'))) {
        // The scaffold of webship-js writes what is missing and keeps the rest.
        const init = await runCommand(process.execPath, [path.join(core, 'bin', 'init-webship.js'), '--cwd', root, '--skip-browsers'], { cwd: root, timeoutSeconds: DEFAULTS.installTimeout });
        log.push(`init-webship-js: ${init.code === 0 ? 'done' : `failed (exit ${init.code})`}`);
      }
      for (const d of ['tests/features', 'tests/step-definitions', 'tests/reports', 'tests/screenshots', 'tests/selectors']) {
        fs.mkdirSync(path.join(root, d), { recursive: true });
      }
      const custom = path.join(root, 'tests/step-definitions/custom.js');
      if (!fs.existsSync(custom)) { fs.writeFileSync(custom, CUSTOM_STEPS); log.push('wrote tests/step-definitions/custom.js'); }
      const cfg = configFile(root);
      let configNote;
      if (!cfg) {
        configNote = 'No cucumber.js: webship-js is not installed. Run `npm install webship-js` (or call this tool with install: true), then call webshipjs_setup again.';
      } else if (hadConfig) {
        configNote = `${rel(root, cfg)} kept as it was (change it with webshipjs_update_config).`;
      } else {
        const edit = editConfig(fs.readFileSync(cfg, 'utf8'), { launch_url, min_wait_page });
        fs.writeFileSync(cfg, edit.source);
        configNote = `${rel(root, cfg)}: launchUrl ${launch_url}, minWaitTime.page ${min_wait_page} ms.`;
      }
      const browsersNote = core ? 'Install the browser once: npx playwright install chromium' : '';
      const warning = majorWarning(root);
      const data = {
        project: root,
        webshipJs: core ? readJson(path.join(core, 'package.json')).version : null,
        config: cfg ? rel(root, cfg) : null,
        configKept: hadConfig,
        warning,
        log,
      };
      return {
        isError: !cfg,
        summary: [`Project ready in ${root}.`, configNote, browsersNote, warning && `Warning: ${warning}`].filter(Boolean).join('\n'),
        data,
      };
    },
  },

  {
    name: 'webshipjs_create_feature',
    title: 'Write a feature file',
    description: 'Write a Gherkin .feature file into tests/features/ (sub-folders allowed). Name files page--test-category.feature. Refuses to replace an existing file unless overwrite is true.',
    annotations: { destructiveHint: false, openWorldHint: false },
    inputSchema: obj({
      project_dir: projectDirProp,
      filename: { type: 'string', minLength: 1, description: 'Such as login--form-validation.feature.' },
      content: { type: 'string', minLength: 1, description: 'The Gherkin text, starting with Feature:.' },
      overwrite: { type: 'boolean', default: false },
    }, ['filename', 'content']),
    async handler({ project_dir, filename, content, overwrite }) {
      const root = projectRoot(project_dir);
      if (!/^\s*(#.*\n|@.*\n|\s*\n)*\s*Feature:/m.test(content)) {
        return { isError: true, summary: 'The content has no "Feature:" line.' };
      }
      const name = filename.endsWith('.feature') ? filename : `${filename}.feature`;
      const file = inside(path.join(root, 'tests/features'), name);
      const existed = fs.existsSync(file);
      if (existed && !overwrite) {
        return { isError: true, summary: `${rel(root, file)} exists. Pass overwrite: true to replace it.` };
      }
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, content.endsWith('\n') ? content : `${content}\n`);
      const f = parseFeature(content);
      return {
        summary: `${existed ? 'Replaced' : 'Wrote'} ${rel(root, file)}: ${f.scenarios.length} scenario${f.scenarios.length === 1 ? '' : 's'}${f.allTags.length ? ` (${f.allTags.join(' ')})` : ''}.`,
        data: { file: rel(root, file), replaced: existed, feature: f.name, scenarios: f.scenarios.length, tags: f.allTags },
      };
    },
  },

  {
    name: 'webshipjs_create_custom_step',
    title: 'Add, change or remove a custom step definition',
    description: 'Manage the custom step definitions in tests/step-definitions/custom.js (JavaScript using Given/When/Then from @cucumber/cucumber). mode "append" (default) adds step_code at the end. mode "replace" swaps the existing step that match names for step_code, with its doc comment. mode "remove" deletes it. match is a phrase the step handles (such as: I press the "Save" button) or a piece of its pattern. The file is checked for syntax errors first and nothing is written if it would not compile.',
    annotations: { destructiveHint: true, openWorldHint: false },
    inputSchema: obj({
      project_dir: projectDirProp,
      step_code: { type: 'string', description: "The step, with its doc comment. Such as: Then('the cart badge should show {int}', async function (n) { ... }); Required for append and replace." },
      mode: { type: 'string', enum: ['append', 'replace', 'remove'], default: 'append' },
      match: { type: 'string', description: 'For replace and remove: a phrase the existing step matches, or text of its pattern.' },
    }),
    async handler({ project_dir, step_code, mode, match }) {
      const root = projectRoot(project_dir);
      const rel_ = 'tests/step-definitions/custom.js';
      const file = path.join(root, rel_);
      if (!fs.existsSync(file)) return { isError: true, summary: `No ${rel_}: run webshipjs_setup first.` };
      if (mode !== 'remove' && !(step_code && step_code.trim())) return { isError: true, summary: `step_code is required for mode "${mode}".` };
      const before = fs.readFileSync(file, 'utf8');
      let after;
      let line;
      let replaced = null;
      if (mode === 'append') {
        after = `${before.replace(/\s*$/, '\n')}\n${step_code.trim()}\n`;
        line = before.replace(/\s*$/, '\n').split('\n').length + 1;
      } else {
        if (!match || !match.trim()) return { isError: true, summary: `match is required for mode "${mode}": a phrase the step handles, or text of its pattern.` };
        const blocks = stepBlocks(before);
        const phrase = match.trim().replace(/^(Given|When|Then|And|But)\s+/, '');
        const hits = blocks.filter((b) => {
          if (b.pattern.includes(match.trim())) return true;
          try { return stepMatcher(b.pattern).test(phrase); } catch { return false; }
        });
        if (!hits.length) {
          return { isError: true, summary: `No custom step matches "${match}". Steps in ${rel_}:\n${blocks.map((b) => `  line ${b.line}: ${b.keyword} ${b.pattern}`).join('\n') || '  (none)'}` };
        }
        if (hits.length > 1) {
          return { isError: true, summary: `"${match}" matches ${hits.length} steps; give more of the pattern:\n${hits.map((b) => `  line ${b.line}: ${b.keyword} ${b.pattern}`).join('\n')}` };
        }
        const [b] = hits;
        replaced = `${b.keyword} ${b.pattern}`;
        line = b.line;
        after = mode === 'remove'
          ? `${before.slice(0, b.start)}${before.slice(b.end).replace(/^\n+/, before.slice(0, b.start).endsWith('\n\n') ? '' : '\n')}`
          : `${before.slice(0, b.start)}${step_code.trim()}\n${before.slice(b.end)}`;
      }
      const problem = compiles(after);
      if (problem) return { isError: true, summary: `Not written: ${rel_} would not compile: ${problem}` };
      fs.writeFileSync(file, after);
      const verb = { append: `Appended to ${rel_} at line ${line}.`, replace: `Replaced the step at line ${line} of ${rel_} (${replaced}).`, remove: `Removed the step at line ${line} of ${rel_} (${replaced}).` }[mode];
      return { summary: verb, data: { file: rel_, mode, line, replaced } };
    },
  },

  {
    name: 'webshipjs_run_tests',
    title: 'Run the webship-js suite',
    description: 'Run the webship-js suite with the project\'s own cucumber-js: all features, a tag expression (tags, such as "@smoke and not @wip"), one feature file or a scenario (feature, such as tests/features/login.feature:12), or a scenario name. Returns whether it passed, the counts, and for every failed scenario the step, the error, the failure screenshot and failure page webship-js saved, plus the report paths.',
    annotations: { readOnlyHint: false, destructiveHint: false, openWorldHint: true },
    inputSchema: obj({
      project_dir: projectDirProp,
      tags: { type: 'string', description: 'A Cucumber tag expression, such as "@login" or "@desktop and not @wip".' },
      feature: { type: 'string', description: 'A feature file or folder in the project, optionally with :line.' },
      name: { type: 'string', description: 'Run only scenarios whose name matches this regular expression.' },
      timeout: { type: 'integer', minimum: 10, maximum: 7200, description: `Seconds before the run is stopped (default ${DEFAULTS.runTimeout}).` },
    }),
    async handler({ project_dir, tags, feature, name, timeout }) {
      const root = projectRoot(project_dir);
      const cfg = configFile(root);
      if (!cfg) return { isError: true, summary: `No cucumber.js in ${root}: run webshipjs_setup first.` };
      const bin = cucumberBin(root);
      if (!bin) return { isError: true, summary: `cucumber-js is not installed for ${root}: run npm install webship-js.` };
      const args = [bin, '--config', path.basename(cfg)];
      let wrapper = null;
      if (feature) {
        const [file, line] = feature.split(/:(?=\d+$)/);
        const abs = inside(root, file);
        if (!fs.existsSync(abs)) return { isError: true, summary: `${feature} does not exist in the project.` };
        // A path on the command line is added to the paths of cucumber.js (cucumber-js 12),
        // so a feature run goes through a config that keeps the project's and sets paths.
        wrapper = featureConfig(cfg, [`${rel(root, abs)}${line ? `:${line}` : ''}`]);
        // cucumber-js reads --config against the cwd, even an absolute path.
        args[2] = path.relative(root, wrapper);
      }
      if (tags) args.push('--tags', tags);
      if (name) args.push('--name', name);
      const since = Date.now() - 1000;
      const before = failureSnapshot(root, readSettings(root));
      let run;
      const runArgs = [...args];
      try {
        run = await runCommand(process.execPath, args, { cwd: root, timeoutSeconds: timeout || DEFAULTS.runTimeout });
      } finally {
        if (wrapper) fs.rmSync(path.dirname(wrapper), { recursive: true, force: true });
      }
      if (wrapper) args[2] = path.basename(cfg), args.push(feature);
      const { reports, summary, otherFailureFiles, failureFiles, settings } = collectResults(root, since, before);
      if (reports.json && reports.json.fresh) {
        saveRunRecord(root, { startedAt: since + 1000, finishedAt: Date.now(), reportTime: fs.statSync(path.resolve(root, settings.reportJson)).mtimeMs, failurePages: failureFiles });
      }
      const passed = run.code === 0 && !run.timedOut;
      // The exact command this tool ran, and the same run as a person would type it.
      const quote = (a) => (/[\s"'$]/.test(a) ? `"${a.replace(/"/g, '\\"')}"` : a);
      const shown = (a) => (path.isAbsolute(a) && a.startsWith(root + path.sep) ? rel(root, a) : a);
      const command = ['node', shown(runArgs[0]), ...runArgs.slice(1)].map(quote).join(' ');
      const rerun = ['npx', 'cucumber-js', ...args.slice(1)].map(quote).join(' ');
      const counts = summary && summary.counts;
      const failures = (summary && summary.failures) || [];
      const warning = majorWarning(root);
      const lines = [
        ...(warning ? [`Warning: ${warning}`] : []),
        `$ ${command}`,
        ...(wrapper ? [`(a one-run config that loads ${path.basename(cfg)} and runs only ${feature})`] : []),
        `Rerun by hand: ${rerun}`,
        `Result: ${passed ? 'PASSED' : run.timedOut ? `STOPPED after ${timeout || DEFAULTS.runTimeout} s` : `FAILED (exit ${run.code})`} in ${run.seconds} s`,
      ];
      if (counts) lines.push(`Scenarios: ${counts.scenarios} (${counts.passed} passed, ${counts.failed} failed${counts.undefined ? `, ${counts.undefined} undefined` : ''}${counts.skipped ? `, ${counts.skipped} skipped` : ''}${counts.pending ? `, ${counts.pending} pending` : ''})`);
      if (failures.length) lines.push('', 'Failures:', failureText(failures));
      if (otherFailureFiles.length) lines.push('', `Other failure pages saved: ${otherFailureFiles.join(', ')}`);
      if (failureFiles.length) lines.push('', 'Failure pages: only the files this run saved; older ones are left out.');
      const reportList = Object.entries(reports).filter(([, r]) => r.fresh).map(([k, r]) => `${k.toUpperCase()} ${r.path}`);
      if (reportList.length) lines.push('', `Reports: ${reportList.join(', ')}`);
      if (!passed && (!counts || !failures.length)) lines.push('', 'Output:', tail(run.output, DEFAULTS.outputLines));
      return {
        isError: false,
        summary: lines.join('\n'),
        data: {
          passed,
          exitCode: run.code,
          timedOut: run.timedOut,
          seconds: run.seconds,
          command,
          rerun,
          counts: counts || null,
          warning,
          failures,
          failurePages: failureFiles,
          reports: Object.fromEntries(Object.entries(reports).filter(([, r]) => r.fresh).map(([k, r]) => [k, r.path])),
          output: tail(run.output, passed ? 15 : DEFAULTS.outputLines),
        },
      };
    },
  },

  {
    name: 'webshipjs_generate_report',
    title: 'Generate the test report',
    description: 'Build the HTML (and optionally PDF) report from the last run\'s tests/reports/cucumber_report.json with webship-js generate-reports, and summarise it: pass/fail counts, failure details with their failure pages (only those of the run that wrote the report, never older ones), and the report paths.',
    annotations: { destructiveHint: false, openWorldHint: false },
    inputSchema: obj({
      project_dir: projectDirProp,
      format: { type: 'string', enum: ['html', 'pdf', 'all'], default: 'html' },
    }),
    async handler({ project_dir, format }) {
      const root = projectRoot(project_dir);
      const settings = readSettings(root);
      const json = path.resolve(root, settings.reportJson);
      if (!fs.existsSync(json)) return { isError: true, summary: `No ${settings.reportJson} yet: run webshipjs_run_tests first.` };
      const core = findPackage(root, 'webship-js');
      const gen = core && path.join(core, 'bin', 'generate-reports.js');
      let note = '';
      if (gen && fs.existsSync(gen)) {
        const out = await runCommand(process.execPath, [gen, '--json', settings.reportJson, '--format', format], { cwd: root, timeoutSeconds: DEFAULTS.runTimeout });
        if (out.code !== 0) note = `generate-reports failed (exit ${out.code}):\n${tail(out.output, 15)}`;
      } else {
        note = 'webship-js is not installed here, so no HTML report was built; the summary is read from the JSON report.';
      }
      const { reports, summary } = collectResults(root, 0);
      if (!summary || summary.error) return { isError: true, summary: summary ? summary.error : 'The JSON report could not be read.' };
      const { counts, failures } = summary;
      // Only the failure pages of the run that wrote this report, not those of older runs.
      const run = reportRun(root, settings, summary);
      const leftOver = attachFailurePages(failures, run.files);
      const lines = [
        `${counts.scenarios} scenario${counts.scenarios === 1 ? '' : 's'}: ${counts.passed} passed, ${counts.failed} failed${counts.undefined ? `, ${counts.undefined} undefined` : ''}${counts.skipped ? `, ${counts.skipped} skipped` : ''}.`,
      ];
      if (failures.length) lines.push('', 'Failures:', failureText(failures));
      if (leftOver.length) lines.push('', `Other failure pages of this run: ${leftOver.join(', ')}`);
      lines.push('', `Reports: ${Object.entries(reports).map(([k, r]) => `${k.toUpperCase()} ${r.path}`).join(', ')}`);
      lines.push('', `Failure pages: only those of the run that wrote this report (${run.startedAt} to ${run.finishedAt}, from the ${run.source}); ${run.older === 1 ? '1 older one is left out.' : run.older ? `${run.older} older ones are left out.` : 'older ones are left out.'}`);
      if (note) lines.push('', note);
      return {
        summary: lines.join('\n'),
        data: { counts, failures, failurePages: run.files, run: { startedAt: run.startedAt, finishedAt: run.finishedAt, source: run.source }, reports: Object.fromEntries(Object.entries(reports).map(([k, r]) => [k, r.path])), note: note || undefined },
      };
    },
  },

  {
    name: 'webshipjs_list_features',
    title: 'List the feature files',
    description: 'List the feature files under tests/features/ with their scenario counts, tags and scenarios (name and line). tags filters scenarios by a tag expression.',
    annotations: { readOnlyHint: true, openWorldHint: false },
    inputSchema: obj({
      project_dir: projectDirProp,
      tags: { type: 'string', description: 'Only scenarios this tag expression selects, such as "@smoke".' },
    }),
    async handler({ project_dir, tags }) {
      const root = projectRoot(project_dir);
      const files = walk(path.join(root, 'tests/features'), (n) => n.endsWith('.feature'));
      const features = [];
      for (const f of files) {
        const parsed = parseFeature(fs.readFileSync(f, 'utf8'));
        const scenarios = parsed.scenarios.filter((s) => matchesTags(tags, s.tags));
        if (tags && !scenarios.length) continue;
        features.push({ file: rel(root, f), feature: parsed.name, tags: parsed.allTags, scenarios });
      }
      const total = features.reduce((n, f) => n + f.scenarios.length, 0);
      if (!features.length) return { summary: tags ? `No scenario matches ${tags}.` : 'No feature files in tests/features/.', data: { features, scenarios: 0 } };
      const lines = features.map((f) => `${f.file}: ${f.scenarios.length} scenario${f.scenarios.length === 1 ? '' : 's'}${f.tags.length ? ` (${f.tags.join(' ')})` : ''}\n${f.scenarios.map((s) => `  :${s.line} ${s.name}${s.tags.length ? `  ${s.tags.join(' ')}` : ''}`).join('\n')}`);
      return { summary: `${features.length} feature file${features.length === 1 ? '' : 's'}, ${total} scenario${total === 1 ? '' : 's'}${tags ? ` for ${tags}` : ''}.\n${lines.join('\n')}`, data: { features, scenarios: total } };
    },
  },

  {
    name: 'webshipjs_list_steps',
    title: 'Step definition reference',
    description: 'The step definitions the project can use, read from the installed webship-js, any @webship-js/* step pack and tests/step-definitions. category is a step file name: action (click, press, follow, attach a file), form (fill in, select, check, radio), field (field states, special fields), input (hover, pointer, double-click), keyboard (keys), assertion (should see text, elements), web-first (visible, count, text, value, attribute, class), element (order, position, attributes), link (link targets), wait, navigation, path (URL and path), modal, dialog (browser alerts), iframe, table, api, rest, response (status, headers), network, cookie, storage, auth, a11y, screenshot, video, responsive, scroll, selectors, clock, javascript, xml, yaml, file-download, metatag, debug; or a pack name, "project" for custom steps, or "all". Call with category "categories" to list the categories. search filters by words in the phrase, pattern or description.',
    annotations: { readOnlyHint: true, openWorldHint: false },
    inputSchema: obj({
      category: { type: 'string', default: 'categories', description: 'A category, a pack name, "project", "all" or "categories".' },
      project_dir: projectDirProp,
      search: { type: 'string', description: 'Words that every listed step must contain, such as "fill in".' },
    }),
    async handler({ category, project_dir, search }) {
      const root = projectRoot(project_dir);
      const steps = allSteps(root);
      if (!steps.length) return { isError: true, summary: 'No step definitions found: webship-js is not installed in this project (npm install webship-js).' };
      const cats = {};
      for (const s of steps) { const k = `${s.category} (${s.source})`; cats[k] = (cats[k] || 0) + 1; }
      const c = category.toLowerCase();
      if (c === 'categories' && !search) {
        return {
          summary: `${steps.length} steps in ${Object.keys(cats).length} categories:\n${Object.entries(cats).map(([k, n]) => `${k}: ${n}`).join('\n')}`,
          data: { total: steps.length, categories: cats },
        };
      }
      const words = (search || '').toLowerCase().split(/\s+/).filter(Boolean);
      const picked = steps.filter((s) => {
        const inCategory = c === 'all' || c === 'categories' || s.category.toLowerCase().includes(c) || s.source.toLowerCase().includes(c);
        const hay = `${phrase(s)} ${s.pattern} ${s.description} ${s.examples.join(' ')}`.toLowerCase();
        return inCategory && words.every((w) => hay.includes(w));
      });
      if (!picked.length) {
        return { isError: true, summary: `No step matches category "${category}"${search ? ` and "${search}"` : ''}. Categories: ${Object.keys(cats).join(', ')}` };
      }
      const brief = c === 'all' && !search;
      const lines = picked.map((s) => brief
        ? `${phrase(s)}  [${s.category}]`
        : `${phrase(s)}\n    ${s.keyword} ${s.pattern}${s.description ? `\n    ${s.description}` : ''}${s.examples.length > 1 ? `\n    Also: ${s.examples.slice(1, 4).join(' | ')}` : ''}  [${s.file}:${s.line}]`);
      return {
        summary: `${picked.length} step${picked.length === 1 ? '' : 's'}:\n${lines.join('\n')}`,
        data: { total: picked.length, steps: picked.map(({ keyword, pattern, description, examples, category: cat, source, file, line }) => ({ keyword, pattern, description, examples: brief ? examples.slice(0, 1) : examples, category: cat, source, file, line })) },
      };
    },
  },

  {
    name: 'webshipjs_update_config',
    title: 'Update cucumber.js settings',
    description: 'Change settings in the project\'s cucumber.js: launch_url (worldParameters.launchUrl; LAUNCH_URL still wins), min_wait_page (worldParameters.minWaitTime.page, ms) and timeout (the Cucumber step timeout, ms; webship-js steps read WEBSHIP_STEP_TIMEOUT too).',
    annotations: { destructiveHint: false, idempotentHint: true, openWorldHint: false },
    inputSchema: obj({
      project_dir: projectDirProp,
      launch_url: { type: 'string', format: 'uri' },
      min_wait_page: { type: 'integer', minimum: 0 },
      timeout: { type: 'integer', minimum: 1000 },
    }),
    async handler({ project_dir, launch_url, min_wait_page, timeout }) {
      const root = projectRoot(project_dir);
      const file = configFile(root);
      if (!file) return { isError: true, summary: 'No cucumber.js: run webshipjs_setup first.' };
      if (launch_url === undefined && min_wait_page === undefined && timeout === undefined) {
        return { isError: true, summary: 'Nothing to update: pass launch_url, min_wait_page or timeout.' };
      }
      const before = readSettings(root);
      const edit = editConfig(fs.readFileSync(file, 'utf8'), { launch_url, min_wait_page, timeout });
      const problem = !compiles(fs.readFileSync(file, 'utf8')) && compiles(edit.source);
      if (problem) return { isError: true, summary: `Not written: the new cucumber.js would not compile: ${problem}` };
      if (edit.changed.length) fs.writeFileSync(file, edit.source);
      const after = readSettings(root);
      const lines = [];
      if (edit.changed.includes('launch_url')) lines.push(`launch_url: ${before.launchUrl} -> ${after.launchUrl}`);
      if (edit.changed.includes('min_wait_page')) lines.push(`min_wait_page: ${before.minWaitPage} -> ${after.minWaitPage}`);
      if (edit.changed.includes('timeout')) lines.push(`timeout: ${timeout} ms (webship-js steps also read WEBSHIP_STEP_TIMEOUT)`);
      if (edit.missing.length) lines.push(`Not found in ${rel(root, file)}: ${edit.missing.join(', ')}`);
      return {
        isError: !edit.changed.length,
        summary: `${edit.changed.length ? `Updated ${rel(root, file)}` : 'Nothing changed'}.\n${lines.join('\n')}`,
        data: { file: rel(root, file), changed: edit.changed, missing: edit.missing, launchUrl: after.launchUrl, minWaitPage: after.minWaitPage },
      };
    },
  },
];

export const TIPS = `# webship-js tips

1. Steps wait on their own: a web-first step waits for what it acts on or checks, so a fixed wait between "I press" and "I should see" is not needed. "I wait for AJAX to finish" is still there for older features.
2. Check an HTML attribute with the attribute steps, not with text steps.
3. Handle rate limits and other site rules with a custom step in tests/step-definitions/custom.js.
4. Lower worldParameters.minWaitTime.page when a message goes away on its own before the check.
5. Tag scenarios @desktop and @mobile to run them at those viewport sizes.
6. Name feature files page--test-category.feature, such as login--form-validation.feature.
7. Custom steps go in tests/step-definitions/custom.js (webshipjs_create_custom_step).
8. "I fill in" finds the field the way a person does: by its label, then placeholder, then name.
9. "I should see" checks visible text; "the response should contain" checks the page source.
10. Every scenario runs in a fresh browser context: no scenario may depend on another.
11. A failed step saves a screenshot and the page's HTML (failed_* in tests/screenshots); webshipjs_run_tests lists them for each failure.
`;

export const resources = [
  {
    uri: 'webshipjs://steps/all',
    name: 'steps-all',
    title: 'All webship-js steps',
    description: 'Every step definition the project can use (webship-js, step packs, custom steps), one line each. Reads the webship-js project at the project root, or the first one found in a folder below it (such as e2e/).',
    mimeType: 'text/plain',
    async read() {
      // The project root when webship-js is there, else the first webship-js project found below it (e2e/, tests-e2e/...).
      const base = baseDir();
      const projects = findPackage(base, 'webship-js') ? [base] : findProjects(base);
      if (!projects.length) return `No webship-js project found in ${base} or the folders below it (a folder with cucumber.js and webship-js installed). Install it with: npm install webship-js`;
      const root = projects[0];
      const steps = allSteps(root);
      const head = [`# Steps of ${rel(base, root) || '.'} (webship-js project${projects.length > 1 ? `; also found: ${projects.slice(1).map((p) => rel(base, p)).join(', ')}; use webshipjs_list_steps with project_dir for those` : ''})`, ''];
      return [...head, ...steps.map((s) => `${phrase(s)}  [${s.category}]`)].join('\n');
    },
  },
  {
    uri: 'webshipjs://tips',
    name: 'tips',
    title: 'webship-js tips',
    description: 'The house rules for writing webship-js features and steps.',
    mimeType: 'text/markdown',
    async read() { return TIPS; },
  },
];
