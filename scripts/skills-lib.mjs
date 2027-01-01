// Reading and checking skills and agents against the Agent Skills and Claude Code rules.

import fs from 'node:fs';
import path from 'node:path';

/** Split a Markdown file into its YAML frontmatter (simple key: value lines) and body. */
export function frontmatter(src) {
  const m = src.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) return null;
  const data = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([A-Za-z][\w-]*):\s*(.*)$/);
    if (!kv) continue;
    let v = kv[2].trim();
    if (/^".*"$/.test(v) || /^'.*'$/.test(v)) v = v.slice(1, -1);
    data[kv[1]] = v;
  }
  return { data, raw: m[1], body: m[2] };
}

const NAME = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/** Problems of one skill folder, as strings (empty when valid). */
export function checkSkill(dir) {
  const problems = [];
  const file = path.join(dir, 'SKILL.md');
  if (!fs.existsSync(file)) return [`${dir}: no SKILL.md`];
  const fm = frontmatter(fs.readFileSync(file, 'utf8'));
  if (!fm) return [`${file}: no frontmatter`];
  const { name, description } = fm.data;
  if (!name) problems.push(`${file}: no name`);
  else {
    if (name.length > 64) problems.push(`${file}: name longer than 64`);
    if (!NAME.test(name)) problems.push(`${file}: name must be lowercase letters, numbers and hyphens`);
    if (/anthropic|claude/.test(name)) problems.push(`${file}: name uses a reserved word`);
    if (name !== path.basename(dir)) problems.push(`${file}: name "${name}" differs from its folder`);
  }
  if (!description) problems.push(`${file}: no description`);
  else {
    if (description.length > 1024) problems.push(`${file}: description longer than 1024 (${description.length})`);
    if (/<[a-z/][^>]*>/i.test(description)) problems.push(`${file}: description has XML tags`);
  }
  const bodyLines = fm.body.split('\n').length;
  if (bodyLines > 500) problems.push(`${file}: body has ${bodyLines} lines (keep under 500)`);
  // Links to reference files: one level deep, and they exist.
  for (const m of fm.body.matchAll(/\]\(((?!https?:|#)[^)\s]+)\)/g)) {
    const target = m[1];
    if (target.startsWith('../')) problems.push(`${file}: link leaves the skill: ${target}`);
    else if (!fs.existsSync(path.join(dir, target))) problems.push(`${file}: missing ${target}`);
    else if (target.split('/').length > 2) problems.push(`${file}: reference deeper than one level: ${target}`);
  }
  for (const f of walkFiles(dir)) {
    if (f.endsWith('.md') && f !== file) {
      const lines = fs.readFileSync(f, 'utf8').split('\n');
      if (lines.length > 100 && !lines.slice(0, 40).some((l) => /^## Contents/.test(l))) problems.push(`${f}: over 100 lines without a Contents list`);
    }
    if (fs.statSync(f).size > 256 * 1024) problems.push(`${f}: larger than 256 KiB`);
  }
  return problems;
}

const AGENT_FIELDS = new Set(['name', 'description', 'model', 'effort', 'maxTurns', 'autoCompactWindow', 'tools', 'disallowedTools', 'skills', 'memory', 'background', 'omitClaudeMd', 'isolation', 'color']);

export function checkAgent(file) {
  const problems = [];
  const fm = frontmatter(fs.readFileSync(file, 'utf8'));
  if (!fm) return [`${file}: no frontmatter`];
  for (const k of Object.keys(fm.data)) if (!AGENT_FIELDS.has(k)) problems.push(`${file}: field "${k}" is not read in plugin agents`);
  if (!fm.data.name || !NAME.test(fm.data.name)) problems.push(`${file}: name must be kebab-case`);
  if (fm.data.name && fm.data.name !== path.basename(file, '.md')) problems.push(`${file}: name differs from the file name`);
  if (!fm.data.description || fm.data.description.length < 40) problems.push(`${file}: description missing or too short`);
  if (fm.body.trim().split('\n').length < 10) problems.push(`${file}: body too short`);
  return problems;
}

export function walkFiles(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walkFiles(p)); else out.push(p);
  }
  return out.sort();
}

/** The SKILL.md of a skill with only the frontmatter the claude.ai upload reads. */
export function uploadSkillMd(src) {
  const fm = frontmatter(src);
  const quote = (s) => (/[:#'"{}\[\],&*?|<>=!%@`]/.test(s) || /^\s|\s$/.test(s) ? JSON.stringify(s) : s);
  return `---\nname: ${quote(fm.data.name)}\ndescription: ${quote(fm.data.description)}\n---\n${fm.body.startsWith('\n') ? '' : '\n'}${fm.body}`;
}
