// Enough of a Gherkin reader to list features: the feature, its tags and its
// scenarios with their lines and tags. Keywords are English, as webship-js writes them.

const SCENARIO = /^\s*(Scenario Outline|Scenario Template|Scenario|Example):\s*(.*)$/;

export function parseFeature(src) {
  const lines = src.split(/\r?\n/);
  const feature = { name: '', tags: [], line: 0, scenarios: [] };
  let pending = [];
  let ruleTags = [];
  let current = null;
  let inDocString = null;
  lines.forEach((raw, i) => {
    const line = raw.trim();
    if (inDocString) { if (line.startsWith(inDocString)) inDocString = null; return; }
    if (line.startsWith('"""') || line.startsWith('```')) { inDocString = line.slice(0, 3); return; }
    if (!line || line.startsWith('#')) return;
    if (line.startsWith('@')) {
      pending.push(...line.replace(/\s#.*$/, '').split(/\s+/).filter((t) => t.startsWith('@')));
      return;
    }
    let m;
    if ((m = line.match(/^Feature:\s*(.*)$/))) {
      Object.assign(feature, { name: m[1].trim(), tags: pending, line: i + 1 });
      pending = [];
    } else if ((m = line.match(/^Rule:\s*(.*)$/))) {
      ruleTags = pending; pending = []; current = null;
    } else if ((m = raw.match(SCENARIO))) {
      current = {
        name: m[2].trim(),
        line: i + 1,
        outline: /Outline|Template/.test(m[1]),
        tags: [...new Set([...feature.tags, ...ruleTags, ...pending])],
        examples: 0,
      };
      feature.scenarios.push(current);
      pending = [];
    } else if (/^Examples:|^Scenarios:/.test(line)) {
      pending = [];
      if (current) current.inExamples = true, current.headerSeen = false;
    } else if (line.startsWith('|') && current && current.inExamples) {
      if (current.headerSeen) current.examples += 1; else current.headerSeen = true;
    } else if (/^(Background):/.test(line)) {
      current = null; pending = [];
    }
  });
  for (const s of feature.scenarios) { delete s.inExamples; delete s.headerSeen; if (!s.outline) delete s.examples; }
  feature.allTags = [...new Set([...feature.tags, ...feature.scenarios.flatMap((s) => s.tags)])].sort();
  return feature;
}

/** Whether a tag expression such as "@login and not @wip" selects a set of tags. */
export function matchesTags(expression, tags) {
  if (!expression || !expression.trim()) return true;
  const tokens = expression.match(/\(|\)|@[^\s()]+|\band\b|\bor\b|\bnot\b/gi) || [];
  let i = 0;
  const peek = () => tokens[i] && tokens[i].toLowerCase();
  const orExpr = () => { let v = andExpr(); while (peek() === 'or') { i += 1; const r = andExpr(); v = v || r; } return v; };
  const andExpr = () => { let v = notExpr(); while (peek() === 'and') { i += 1; const r = notExpr(); v = v && r; } return v; };
  const notExpr = () => { if (peek() === 'not') { i += 1; return !notExpr(); } return atom(); };
  const atom = () => {
    const t = tokens[i++];
    if (t === '(') { const v = orExpr(); i += 1; return v; }
    return tags.includes(t);
  };
  return orExpr();
}
