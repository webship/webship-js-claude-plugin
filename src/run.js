// Running commands in a project, and reading what a webship-js run leaves behind:
// the Cucumber JSON report, the HTML report and the failure pages (a screenshot and
// the page's HTML for every failed step).

import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { findPackage, plain, readJson, readSettings, rel, runRecordFile } from './project.js';

/**
 * Run a command with stdin closed, collecting its output. The whole process group
 * is stopped when the time is up, so a browser it started goes with it.
 */
export function runCommand(command, args, { cwd, env = {}, timeoutSeconds }) {
  return new Promise((resolve) => {
    const started = Date.now();
    const win = process.platform === 'win32';
    const child = spawn(command, args, {
      cwd,
      env: { ...process.env, FORCE_COLOR: '0', NO_COLOR: '1', ...env },
      stdio: ['ignore', 'pipe', 'pipe'],
      detached: !win,
      shell: win && !/\.exe$/i.test(command) && command !== process.execPath,
    });
    let output = '';
    let timedOut = false;
    child.stdout.on('data', (d) => { output += d; });
    child.stderr.on('data', (d) => { output += d; });
    const stop = () => {
      timedOut = true;
      try { if (win) child.kill('SIGTERM'); else process.kill(-child.pid, 'SIGTERM'); } catch { /* already gone */ }
    };
    const timer = timeoutSeconds ? setTimeout(stop, timeoutSeconds * 1000) : null;
    child.on('error', (e) => { output += `\n${e.message}`; });
    child.on('close', (code, signal) => {
      if (timer) clearTimeout(timer);
      const text = plain(output).split('\n').filter((l) => !/has not been tested with this version of Cucumber/.test(l)).join('\n');
      resolve({ code, signal, timedOut, output: text, seconds: Math.round((Date.now() - started) / 100) / 10 });
    });
  });
}

/** The cucumber-js the project would run: its own, found the way Node resolves it. */
export function cucumberBin(root) {
  const pkg = findPackage(root, '@cucumber/cucumber');
  if (!pkg) return null;
  const { bin } = readJson(path.join(pkg, 'package.json'));
  const file = typeof bin === 'string' ? bin : bin && (bin['cucumber-js'] || Object.values(bin)[0]);
  return file ? path.join(pkg, file) : null;
}

const ERROR_LINES = 8;

/** Read a Cucumber JSON report into counts and failures. */
export function summariseReport(features) {
  const counts = { scenarios: 0, passed: 0, failed: 0, skipped: 0, pending: 0, undefined: 0, steps: 0 };
  const failures = [];
  let durationNs = 0;
  for (const ft of features) {
    for (const sc of ft.elements || []) {
      if (sc.type === 'background') continue;
      counts.scenarios += 1;
      const steps = (sc.steps || []).filter((s) => !s.hidden);
      counts.steps += steps.length;
      for (const s of sc.steps || []) durationNs += (s.result && s.result.duration) || 0;
      const statuses = steps.map((s) => (s.result && s.result.status) || 'unknown');
      const bad = (sc.steps || []).find((s) => s.result && ['failed', 'ambiguous'].includes(s.result.status));
      let status = 'passed';
      if (bad) status = 'failed';
      else if (statuses.includes('undefined')) status = 'undefined';
      else if (statuses.includes('pending')) status = 'pending';
      else if (statuses.includes('skipped')) status = 'skipped';
      counts[status] += 1;
      if (status === 'failed' || status === 'undefined') {
        const step = bad || steps.find((s) => s.result && s.result.status === 'undefined');
        failures.push({
          feature: ft.name,
          uri: ft.uri,
          scenario: sc.name,
          line: sc.line,
          tags: (sc.tags || []).map((t) => t.name),
          status,
          step: step ? `${(step.keyword || '').trim()} ${step.name}`.trim() : undefined,
          stepLine: step ? step.line : undefined,
          hook: step && step.hidden ? (step.keyword || '').trim() : undefined,
          error: step && step.result && step.result.error_message
            ? plain(step.result.error_message).split('\n').slice(0, ERROR_LINES).join('\n').trim()
            : status === 'undefined' ? 'No step definition matches this step.' : undefined,
        });
      }
    }
  }
  return { counts, failures, durationSeconds: Math.round(durationNs / 1e8) / 10 };
}

/**
 * Files under the screenshot folders that carry the failure prefix. With `before`
 * (what failureSnapshot gave before a run), only the files the run added or changed.
 */
export function failureFiles(root, settings, before = null) {
  const now = failureSnapshot(root, settings);
  return [...now.keys()].filter((f) => !before || before.get(f) !== now.get(f)).sort();
}

/** The failure files that exist now, each with its change time. */
export function failureSnapshot(root, settings) {
  const found = new Map();
  for (const d of settings.screenshotDirs) {
    const dir = path.resolve(root, d);
    if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) continue;
    for (const name of fs.readdirSync(dir)) {
      if (settings.failedPrefix && !name.startsWith(settings.failedPrefix)) continue;
      const file = path.join(dir, name);
      const st = fs.statSync(file);
      if (st.isFile()) found.set(rel(root, file), `${st.mtimeMs}:${st.size}`);
    }
  }
  return found;
}

/**
 * Give every failure the failure page files webship-js saved for it: the file name
 * holds "<feature file>.feature_<step line>". Returns the files no failure claimed.
 */
export function attachFailurePages(failures, files) {
  const left = new Set(files);
  for (const f of failures) {
    f.screenshots = [];
    f.pages = [];
    if (!f.uri || !f.stepLine) continue;
    const key = `${path.basename(f.uri, '.feature')}.feature_${f.stepLine}`;
    for (const file of files) {
      if (!path.basename(file).includes(key)) continue;
      if (/\.html?$/i.test(file)) f.pages.push(file); else f.screenshots.push(file);
      left.delete(file);
    }
  }
  return [...left];
}

/** The report files of the project that exist, and whether this run wrote them. */
export function reportFiles(root, settings, since = 0) {
  const out = {};
  const html = settings.reportHtml;
  for (const [key, file] of [['json', settings.reportJson], ['html', html], ['pdf', html.replace(/\.html?$/i, '.pdf')]]) {
    const abs = path.resolve(root, file);
    if (fs.existsSync(abs)) out[key] = { path: rel(root, abs), fresh: fs.statSync(abs).mtimeMs >= since };
  }
  return out;
}

/** Everything a run left behind, for the tools to return. */
export function collectResults(root, since, before = null) {
  const settings = readSettings(root);
  const reports = reportFiles(root, settings, since);
  let summary = null;
  if (reports.json && reports.json.fresh) {
    try {
      summary = summariseReport(readJson(path.resolve(root, reports.json.path)));
    } catch (e) {
      summary = { error: `Could not read ${reports.json.path}: ${e.message}` };
    }
  }
  const files = failureFiles(root, settings, before);
  const otherFailureFiles = summary && summary.failures ? attachFailurePages(summary.failures, files) : files;
  return { settings, reports, summary, failureFiles: files, otherFailureFiles };
}

/** Record a run, so the report tool can tell its failure pages from older ones. */
export function saveRunRecord(root, record) {
  fs.writeFileSync(runRecordFile(root), `${JSON.stringify({ root, ...record }, null, 2)}\n`);
}

/**
 * The run that wrote the JSON report, and the failure pages of that run only:
 * from the run record when webshipjs_run_tests made the run, else from the file
 * times (a page saved between the run's start, the report time less the run's
 * length, and the report time).
 */
export function reportRun(root, settings, summary) {
  const json = path.resolve(root, settings.reportJson);
  const reportTime = fs.statSync(json).mtimeMs;
  let record = null;
  try { record = JSON.parse(fs.readFileSync(runRecordFile(root), 'utf8')); } catch { /* no record */ }
  if (record && record.root === root && Math.abs(record.reportTime - reportTime) < 2000) {
    const files = (record.failurePages || []).filter((f) => fs.existsSync(path.resolve(root, f)));
    return { startedAt: new Date(record.startedAt).toISOString(), finishedAt: new Date(record.finishedAt).toISOString(), source: 'run record', files };
  }
  const lengthMs = ((summary && summary.durationSeconds) || 0) * 1000;
  const start = reportTime - lengthMs - 30000;
  const all = failureSnapshot(root, settings);
  const files = [...all.keys()].filter((f) => {
    const t = fs.statSync(path.resolve(root, f)).mtimeMs;
    return t >= start && t <= reportTime + 5000;
  }).sort();
  return { startedAt: new Date(start).toISOString(), finishedAt: new Date(reportTime).toISOString(), source: 'file times', files, older: all.size - files.length };
}

/** The last lines of a long output. */
export const tail = (s, n) => {
  const lines = String(s).trimEnd().split('\n');
  return lines.length > n ? [`... (${lines.length - n} lines above)`, ...lines.slice(-n)].join('\n') : lines.join('\n');
};

/** The failure lines for a summary: one block per failed scenario, with its files. */
export function failureText(failures) {
  return failures.map((f, i) => {
    const where = f.uri ? `${f.uri}:${f.line}` : '';
    const lines = [`${i + 1}. ${f.feature} / ${f.scenario}${where ? ` (${where})` : ''}`];
    if (f.step) lines.push(`   Step (line ${f.stepLine}): ${f.step}`);
    if (f.error) lines.push(...f.error.split('\n').slice(0, 4).map((l) => `   ${l}`));
    if (f.screenshots && f.screenshots.length) lines.push(`   Screenshot: ${f.screenshots.join(', ')}`);
    if (f.pages && f.pages.length) lines.push(`   Failure page: ${f.pages.join(', ')}`);
    return lines.join('\n');
  }).join('\n');
}
