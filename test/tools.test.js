import { after, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { FIXTURE, call, cleanTmp, makeProject, rpc } from './helpers.js';
import { editConfig } from '../src/tools.js';
import { matchesTags, parseFeature } from '../src/gherkin.js';
import { fileURLToPath } from 'node:url';

after(cleanTmp);

// The run tests need the real cucumber-js, a dev dependency. Without `npm ci` they are
// skipped, so `npm test` still runs everything else in a fresh clone.
const HAS_CUCUMBER = fs.existsSync(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'node_modules', '@cucumber', 'cucumber', 'package.json'));
const needsCucumber = HAS_CUCUMBER ? {} : { skip: 'cucumber-js is not installed: run npm ci first' };
const read = (dir, f) => fs.readFileSync(path.join(dir, f), 'utf8');

describe('webshipjs_setup', () => {
  test('uses the installed webship-js scaffold and sets the launch URL and page wait', async () => {
    const dir = makeProject('setup');
    fs.rmSync(path.join(dir, 'cucumber.js'));
    fs.rmSync(path.join(dir, 'tests'), { recursive: true });
    const r = await call('webshipjs_setup', { project_dir: dir, launch_url: 'https://mystore.example', min_wait_page: 1500, install: false });
    assert.equal(r.isError, false, r.text);
    assert.equal(r.data.webshipJs, '2.0.0-fixture');
    assert.match(read(dir, 'cucumber.js'), /launchUrl: process\.env\.LAUNCH_URL \|\| 'https:\/\/mystore\.example'/);
    assert.match(read(dir, 'cucumber.js'), /page: 1500/);
    assert.ok(fs.existsSync(path.join(dir, 'playwright.config.ts')));
    assert.match(read(dir, 'tests/step-definitions/custom.js'), /Add your custom step definitions here/);
    for (const d of ['tests/features', 'tests/reports', 'tests/screenshots', 'tests/selectors']) assert.ok(fs.existsSync(path.join(dir, d)), d);
  });

  test('keeps an existing cucumber.js', async () => {
    const dir = makeProject('setup-keep');
    const before = read(dir, 'cucumber.js');
    const r = await call('webshipjs_setup', { project_dir: dir, launch_url: 'https://other.example', install: false });
    assert.equal(r.isError, false, r.text);
    assert.equal(r.data.configKept, true);
    assert.equal(read(dir, 'cucumber.js'), before);
  });

  test('without webship-js and install false it says what to do', async () => {
    const dir = makeProject('setup-bare', { withPackages: false });
    fs.rmSync(path.join(dir, 'cucumber.js'));
    const r = await call('webshipjs_setup', { project_dir: dir, launch_url: 'https://mystore.example', install: false });
    assert.equal(r.isError, true);
    assert.match(r.text, /npm install webship-js/);
    assert.ok(fs.existsSync(path.join(dir, 'tests/step-definitions/custom.js')));
  });
});

describe('webship-js major line', needsCucumber, () => {
  test('a project with another major webship-js gets a warning from setup and run', async () => {
    const dir = makeProject('major');
    const pkg = path.join(dir, 'node_modules/webship-js/package.json');
    fs.writeFileSync(pkg, JSON.stringify({ name: 'webship-js', version: '3.0.0', private: true }));
    const setup = await call('webshipjs_setup', { project_dir: dir, launch_url: 'https://x.example', install: false });
    assert.match(setup.text, /Warning: This project has webship-js 3\.0\.0; this plugin line \(2\.0\.x\) works with webship-js 2\.0\.x/);
    const run = await call('webshipjs_run_tests', { project_dir: dir, tags: '@smoke' });
    assert.match(run.data.warning, /webship-js 3\.0\.0/);
    fs.writeFileSync(pkg, JSON.stringify({ name: 'webship-js', version: '2.0.25', private: true }));
    const ok = await call('webshipjs_run_tests', { project_dir: dir, tags: '@smoke' });
    assert.equal(ok.data.warning, null);
  });
});

describe('webshipjs_create_feature', () => {
  test('writes into tests/features and counts scenarios and tags', async () => {
    const dir = makeProject('feature');
    const content = '@login\nFeature: Login\n\n  Scenario: Works\n    Given I am on "/"\n';
    const r = await call('webshipjs_create_feature', { project_dir: dir, filename: 'login--form-validation', content });
    assert.equal(r.isError, false, r.text);
    assert.equal(r.data.file, 'tests/features/login--form-validation.feature');
    assert.equal(r.data.scenarios, 1);
    assert.deepEqual(r.data.tags, ['@login']);
    assert.equal(read(dir, 'tests/features/login--form-validation.feature'), content);
  });

  test('refuses to overwrite unless asked, and refuses paths outside the project', async () => {
    const dir = makeProject('feature-guard');
    const content = 'Feature: X\n  Scenario: Y\n    Given I am on "/"\n';
    const again = await call('webshipjs_create_feature', { project_dir: dir, filename: 'home--smoke.feature', content });
    assert.equal(again.isError, true);
    assert.match(again.text, /overwrite: true/);
    const ok = await call('webshipjs_create_feature', { project_dir: dir, filename: 'home--smoke.feature', content, overwrite: true });
    assert.equal(ok.data.replaced, true);
    const out = await call('webshipjs_create_feature', { project_dir: dir, filename: '../../evil.feature', content });
    assert.equal(out.isError, true);
    assert.match(out.text, /outside the project/);
    const bad = await call('webshipjs_create_feature', { project_dir: dir, filename: 'x', content: 'Scenario: no feature' });
    assert.equal(bad.isError, true);
  });
});

describe('webshipjs_create_custom_step', () => {
  test('appends code that compiles and refuses code that does not', async () => {
    const dir = makeProject('custom');
    const step = "Then('I should see the badge {string}', function (n) { return n; });";
    const r = await call('webshipjs_create_custom_step', { project_dir: dir, step_code: step });
    assert.equal(r.isError, false, r.text);
    assert.ok(read(dir, 'tests/step-definitions/custom.js').includes(step));
    const before = read(dir, 'tests/step-definitions/custom.js');
    const bad = await call('webshipjs_create_custom_step', { project_dir: dir, step_code: "Then('x', function ( {" });
    assert.equal(bad.isError, true);
    assert.match(bad.text, /would not compile/);
    assert.equal(read(dir, 'tests/step-definitions/custom.js'), before);
  });
});

describe('webshipjs_create_custom_step: replace and remove', () => {
  const step = (name) => `/**\n * Press the ${name} button.\n *\n * Example #1: When I press the big button\n */\nWhen(/^(?:I |we )*press the big button$/, async function () {\n  await this.page.getByRole('button', { name: '${name}' }).click();\n});`;

  test('replace swaps the step a phrase matches, doc comment included', async () => {
    const dir = makeProject('custom-replace');
    await call('webshipjs_create_custom_step', { project_dir: dir, step_code: step('Sav') });
    const r = await call('webshipjs_create_custom_step', { project_dir: dir, mode: 'replace', match: 'When I press the big button', step_code: step('Save') });
    assert.equal(r.isError, false, r.text);
    const src = read(dir, 'tests/step-definitions/custom.js');
    assert.ok(src.includes("name: 'Save'"));
    assert.ok(!src.includes("name: 'Sav'"));
    assert.equal(src.match(/Press the Save button/g).length, 1);
    assert.equal((src.match(/press the big button\$/g) || []).length, 1);
    assert.match(src, /I should see \{string\}/);
  });

  test('replace by pattern text, remove, and the errors', async () => {
    const dir = makeProject('custom-remove');
    const none = await call('webshipjs_create_custom_step', { project_dir: dir, mode: 'replace', match: 'I fly to the moon', step_code: step('x') });
    assert.equal(none.isError, true);
    assert.match(none.text, /No custom step matches/);
    assert.match(none.text, /I am on \{string\}/);
    const byPattern = await call('webshipjs_create_custom_step', { project_dir: dir, mode: 'replace', match: "I should see {string}", step_code: "Then('I should see {string}', function (t) { if (!this.text.includes(t)) throw new Error('missing ' + t); });" });
    assert.equal(byPattern.isError, false, byPattern.text);
    const removed = await call('webshipjs_create_custom_step', { project_dir: dir, mode: 'remove', match: 'I am on "/"' });
    assert.equal(removed.isError, false, removed.text);
    const src = read(dir, 'tests/step-definitions/custom.js');
    assert.doesNotMatch(src, /I am on \{string\}/);
    assert.match(src, /AfterStep/);
    const bad = await call('webshipjs_create_custom_step', { project_dir: dir, mode: 'replace', match: 'I should see "x"', step_code: "Then('x', function ( {" });
    assert.equal(bad.isError, true);
    const noCode = await call('webshipjs_create_custom_step', { project_dir: dir, mode: 'replace', match: 'x' });
    assert.match(noCode.text, /step_code is required/);
  });
});

describe('webshipjs_run_tests', needsCucumber, () => {
  test('a passing tag returns PASSED with the counts and the report', async () => {
    const dir = makeProject('run-pass');
    const r = await call('webshipjs_run_tests', { project_dir: dir, tags: '@smoke' });
    assert.equal(r.data.passed, true, r.text);
    assert.deepEqual([r.data.counts.scenarios, r.data.counts.passed, r.data.counts.failed], [1, 1, 0]);
    assert.equal(r.data.reports.json, 'tests/reports/cucumber_report.json');
    assert.deepEqual(r.data.failures, []);
    assert.match(r.text, /Result: PASSED/);
    // The command it really ran (node and the cucumber-js bin), and the same run to type by hand.
    assert.match(r.data.command, /^node \S*@cucumber\/cucumber\/bin\/cucumber\.js --config cucumber\.js --tags @smoke$/);
    assert.equal(r.data.rerun, 'npx cucumber-js --config cucumber.js --tags @smoke');
    assert.match(r.text, /Rerun by hand: npx cucumber-js --config cucumber\.js --tags @smoke/);
  });

  test('a failure lists the step, the error, the screenshot and the failure page', async () => {
    const dir = makeProject('run-fail');
    const r = await call('webshipjs_run_tests', { project_dir: dir });
    assert.equal(r.isError, false);
    assert.equal(r.data.passed, false);
    assert.equal(r.data.counts.scenarios, 5);
    assert.equal(r.data.counts.failed, 1);
    const [f] = r.data.failures;
    assert.equal(f.scenario, 'An empty checkout shows the warning');
    assert.equal(f.uri, 'tests/features/cart--checkout.feature');
    assert.equal(f.stepLine, 11);
    assert.match(f.step, /Then I should see "Your cart is empty"/);
    assert.match(f.error, /was not found on the page "\/checkout"/);
    assert.deepEqual(f.screenshots, ['tests/screenshots/failed_20270101_120000.cart--checkout.feature_11.png']);
    assert.deepEqual(f.pages, ['tests/screenshots/failed_20270101_120000.cart--checkout.feature_11.html']);
    assert.equal(r.data.failurePages.length, 2);
    assert.match(r.text, /Failure page: tests\/screenshots\/failed_.*\.html/);
    assert.match(r.text, /Screenshot: tests\/screenshots\/failed_.*\.png/);
  });

  test('a passing run after a failed one lists no old failure pages', async () => {
    const dir = makeProject('run-after');
    await call('webshipjs_run_tests', { project_dir: dir });
    const r = await call('webshipjs_run_tests', { project_dir: dir, tags: '@smoke' });
    assert.equal(r.data.passed, true);
    assert.deepEqual(r.data.failurePages, []);
    assert.doesNotMatch(r.text, /failure pages/i);
  });

  test('runs one feature, one scenario line, a name, and a tag expression', async () => {
    const dir = makeProject('run-narrow');
    const one = await call('webshipjs_run_tests', { project_dir: dir, feature: 'tests/features/home--smoke.feature' });
    assert.equal(one.data.counts.scenarios, 1);
    assert.match(one.data.command, /--config \S*webship-js-mcp-\S+cucumber\.cjs$/);
    assert.equal(one.data.rerun, 'npx cucumber-js --config cucumber.js tests/features/home--smoke.feature');
    assert.match(one.text, /a one-run config that loads cucumber\.js and runs only tests\/features\/home--smoke\.feature/);
    const line = await call('webshipjs_run_tests', { project_dir: dir, feature: 'tests/features/cart--checkout.feature:4' });
    assert.equal(line.data.counts.scenarios, 1);
    assert.equal(line.data.passed, true);
    const named = await call('webshipjs_run_tests', { project_dir: dir, name: 'Pages have titles' });
    assert.equal(named.data.counts.scenarios, 2);
    const expr = await call('webshipjs_run_tests', { project_dir: dir, tags: '@cart and not @wip' });
    assert.equal(expr.data.counts.scenarios, 3);
    assert.equal(expr.data.passed, true);
    const missing = await call('webshipjs_run_tests', { project_dir: dir, feature: 'tests/features/nope.feature' });
    assert.equal(missing.isError, true);
  });

  test('a project without cucumber.js is an error', async () => {
    const dir = makeProject('run-none');
    fs.rmSync(path.join(dir, 'cucumber.js'));
    const r = await call('webshipjs_run_tests', { project_dir: dir });
    assert.equal(r.isError, true);
    assert.match(r.text, /webshipjs_setup/);
  });
});

describe('webshipjs_generate_report', needsCucumber, () => {
  test('builds the HTML report and summarises the last run with its failure pages', async () => {
    const dir = makeProject('report');
    const none = await call('webshipjs_generate_report', { project_dir: dir });
    assert.equal(none.isError, true);
    await call('webshipjs_run_tests', { project_dir: dir });
    const r = await call('webshipjs_generate_report', { project_dir: dir });
    assert.equal(r.isError, false, r.text);
    assert.equal(r.data.counts.failed, 1);
    assert.equal(r.data.reports.html, 'tests/reports/cucumber_report.html');
    assert.ok(fs.existsSync(path.join(dir, 'tests/reports/cucumber_report.html')));
    assert.equal(r.data.failures[0].pages.length, 1);
    assert.match(r.text, /5 scenarios: 4 passed, 1 failed/);
  });
});

describe('webshipjs_generate_report: only the failure pages of the report run', needsCucumber, () => {
  const oldPage = (dir) => {
    const f = path.join(dir, 'tests/screenshots/failed_20261231_090000.cart--checkout.feature_11.png');
    fs.writeFileSync(f, 'old');
    const past = new Date(Date.now() - 3 * 60 * 60 * 1000);
    fs.utimesSync(f, past, past);
    return 'tests/screenshots/failed_20261231_090000.cart--checkout.feature_11.png';
  };

  test('after webshipjs_run_tests, from the run record', async () => {
    const dir = makeProject('report-run');
    const old = oldPage(dir);
    const run = await call('webshipjs_run_tests', { project_dir: dir });
    assert.ok(!run.data.failurePages.includes(old));
    assert.match(run.text, /only the files this run saved/);
    const r = await call('webshipjs_generate_report', { project_dir: dir });
    assert.equal(r.data.run.source, 'run record');
    assert.ok(!r.data.failurePages.includes(old), r.data.failurePages.join());
    assert.ok(!r.data.failures[0].screenshots.includes(old));
    assert.equal(r.data.failures[0].screenshots.length, 1);
    assert.match(r.text, /only those of the run that wrote this report/);
  });

  test('after a run made elsewhere, from the file times', async () => {
    const dir = makeProject('report-times');
    const old = oldPage(dir);
    const { execFileSync } = await import('node:child_process');
    const bin = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'node_modules', '@cucumber', 'cucumber', 'bin', 'cucumber.js');
    try { execFileSync(process.execPath, [bin], { cwd: dir, stdio: 'ignore' }); } catch { /* the run fails on purpose */ }
    const r = await call('webshipjs_generate_report', { project_dir: dir });
    assert.equal(r.data.run.source, 'file times');
    assert.ok(!r.data.failurePages.includes(old));
    assert.equal(r.data.failurePages.length, 2);
    assert.match(r.text, /1 older one is left out/);
  });
});

describe('webshipjs_list_features', () => {
  test('lists files, scenario counts, lines and tags, and filters by tags', async () => {
    const dir = makeProject('features');
    const r = await call('webshipjs_list_features', { project_dir: dir });
    assert.equal(r.data.features.length, 2);
    assert.equal(r.data.scenarios, 4);
    const cart = r.data.features.find((f) => f.file === 'tests/features/cart--checkout.feature');
    assert.deepEqual(cart.tags, ['@cart', '@wip']);
    assert.deepEqual(cart.scenarios.map((s) => s.line), [4, 9, 13]);
    assert.equal(cart.scenarios[2].examples, 2);
    const wip = await call('webshipjs_list_features', { project_dir: dir, tags: '@wip' });
    assert.equal(wip.data.scenarios, 1);
    assert.match(wip.text, /:9 An empty checkout shows the warning/);
  });
});

describe('webshipjs_list_steps', () => {
  test('lists categories from webship-js, packs and the project', async () => {
    const dir = makeProject('steps');
    const r = await call('webshipjs_list_steps', { project_dir: dir });
    assert.equal(r.data.total, 6);
    assert.deepEqual(Object.keys(r.data.categories).sort(), [
      'custom (project)', 'demo (@webship-js/demo-steps)', 'form (webship-js@2.0.0-fixture)', 'navigation (webship-js@2.0.0-fixture)',
    ]);
  });

  test('one category gives phrases, patterns and descriptions; search narrows', async () => {
    const dir = makeProject('steps-cat');
    const nav = await call('webshipjs_list_steps', { project_dir: dir, category: 'navigation' });
    assert.equal(nav.data.total, 2);
    assert.equal(nav.data.steps[0].examples[0], 'Given I am on "/about-us.html"');
    assert.match(nav.data.steps[0].description, /Open a specific page/);
    const fill = await call('webshipjs_list_steps', { project_dir: dir, category: 'all', search: 'fill in' });
    assert.equal(fill.data.total, 1);
    assert.equal(fill.data.steps[0].category, 'form');
    const own = await call('webshipjs_list_steps', { project_dir: dir, category: 'project' });
    assert.equal(own.data.total, 2);
    const none = await call('webshipjs_list_steps', { project_dir: dir, category: 'nothing-like-this' });
    assert.equal(none.isError, true);
  });

  test('the steps resource finds a project in a sub-folder such as e2e/', async () => {
    const repo = makeProject('steps-e2e-repo', { withPackages: false });
    for (const f of fs.readdirSync(repo)) fs.rmSync(path.join(repo, f), { recursive: true, force: true });
    fs.cpSync(FIXTURE, path.join(repo, 'e2e'), { recursive: true });
    fs.mkdirSync(path.join(repo, 'src', 'node_modules', 'x'), { recursive: true });
    const before = process.env.CLAUDE_PROJECT_DIR;
    process.env.CLAUDE_PROJECT_DIR = repo;
    try {
      const res = await rpc('resources/read', { uri: 'webshipjs://steps/all' });
      const text = res.result.contents[0].text;
      assert.match(text, /^# Steps of e2e /);
      assert.match(text, /I should see the demo badge/);
      fs.rmSync(path.join(repo, 'e2e'), { recursive: true, force: true });
      const none = await rpc('resources/read', { uri: 'webshipjs://steps/all' });
      assert.match(none.result.contents[0].text, /No webship-js project found/);
    } finally {
      if (before === undefined) delete process.env.CLAUDE_PROJECT_DIR; else process.env.CLAUDE_PROJECT_DIR = before;
    }
  });

  test('the steps resource reads the same list', async () => {
    const dir = makeProject('steps-res');
    const before = process.env.CLAUDE_PROJECT_DIR;
    process.env.CLAUDE_PROJECT_DIR = dir;
    try {
      const res = await rpc('resources/read', { uri: 'webshipjs://steps/all' });
      assert.match(res.result.contents[0].text, /I should see the demo badge/);
    } finally {
      if (before === undefined) delete process.env.CLAUDE_PROJECT_DIR; else process.env.CLAUDE_PROJECT_DIR = before;
    }
  });
});

describe('webshipjs_update_config', () => {
  test('changes the launch URL, the page wait and the step timeout', async () => {
    const dir = makeProject('config');
    const r = await call('webshipjs_update_config', { project_dir: dir, launch_url: 'https://staging.example', min_wait_page: 500, timeout: 60000 });
    assert.equal(r.isError, false, r.text);
    assert.deepEqual(r.data.changed, ['launch_url', 'min_wait_page', 'timeout']);
    const src = read(dir, 'cucumber.js');
    assert.match(src, /process\.env\.LAUNCH_URL \|\| 'https:\/\/staging\.example'/);
    assert.match(src, /page: 500/);
    assert.match(src, /timeout: 60000/);
    assert.match(r.text, /launch_url: http:\/\/localhost:8080 -> https:\/\/staging\.example/);
  });

  test('nothing to change is an error', async () => {
    const dir = makeProject('config-none');
    const r = await call('webshipjs_update_config', { project_dir: dir });
    assert.equal(r.isError, true);
  });

  test('editConfig adds a timeout when the file has none', () => {
    const out = editConfig("module.exports = {\n  default: {\n    paths: [],\n  },\n};\n", { timeout: 45000 });
    assert.deepEqual(out.changed, ['timeout']);
    assert.match(out.source, /default: \{\n    timeout: 45000,/);
  });
});

describe('gherkin', () => {
  test('tag expressions', () => {
    assert.equal(matchesTags('@a and not @b', ['@a']), true);
    assert.equal(matchesTags('@a and not @b', ['@a', '@b']), false);
    assert.equal(matchesTags('(@a or @c) and @d', ['@c', '@d']), true);
    assert.equal(matchesTags('', []), true);
  });

  test('doc strings and backgrounds are not scenarios', () => {
    const f = parseFeature('Feature: F\n  Background:\n    Given x\n  Scenario: S\n    Given y\n      """\n      Scenario: not one\n      """\n');
    assert.equal(f.scenarios.length, 1);
  });
});
