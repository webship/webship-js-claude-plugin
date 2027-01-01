#!/usr/bin/env node
// Build the release assets into dist/:
//   dist/claude-ai-skills/<skill>.zip  one zip per skill, for claude.ai (Settings, Capabilities, Skills) and the Skills API
//   dist/webship-js.mcpb               the MCP server as a Claude Desktop extension
// Fails when a skill or an agent breaks the rules.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { zip } from './zip.mjs';
import { checkAgent, checkSkill, uploadSkillMd, walkFiles } from './skills-lib.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const rel = (p) => path.relative(ROOT, p).split(path.sep).join('/');

const skills = fs.readdirSync(path.join(ROOT, 'skills')).filter((d) => fs.existsSync(path.join(ROOT, 'skills', d, 'SKILL.md'))).sort();
const agents = fs.readdirSync(path.join(ROOT, 'agents')).filter((f) => f.endsWith('.md')).sort();
const problems = [
  ...skills.flatMap((s) => checkSkill(path.join(ROOT, 'skills', s))),
  ...agents.flatMap((a) => checkAgent(path.join(ROOT, 'agents', a))),
];
if (problems.length) { console.error(problems.map(rel).join('\n')); process.exit(1); }

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(path.join(DIST, 'claude-ai-skills'), { recursive: true });
for (const s of skills) {
  const dir = path.join(ROOT, 'skills', s);
  const entries = walkFiles(dir).map((f) => {
    const name = `${s}/${path.relative(dir, f).split(path.sep).join('/')}`;
    const data = fs.readFileSync(f);
    return { name, data: path.basename(f) === 'SKILL.md' && path.dirname(f) === dir ? Buffer.from(uploadSkillMd(data.toString('utf8'))) : data };
  });
  fs.writeFileSync(path.join(DIST, 'claude-ai-skills', `${s}.zip`), zip(entries));
}

const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'mcpb', 'manifest.json'), 'utf8'));
manifest.version = pkg.version;
const mcpbFiles = [
  ...walkFiles(path.join(ROOT, 'src')),
  path.join(ROOT, 'package.json'), path.join(ROOT, 'LICENSE'), path.join(ROOT, 'README.md'), path.join(ROOT, 'assets', 'logo.png'),
];
const mcpb = zip([
  { name: 'manifest.json', data: Buffer.from(`${JSON.stringify(manifest, null, 2)}\n`) },
  ...mcpbFiles.map((f) => ({ name: rel(f), data: fs.readFileSync(f) })),
]);
fs.writeFileSync(path.join(DIST, 'webship-js.mcpb'), mcpb);
console.log(`dist/: ${skills.length} skill zips, webship-js.mcpb (${Math.round(mcpb.length / 1024)} KiB); ${agents.length} agents checked`);
