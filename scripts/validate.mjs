// Validates every reference solution, test case, starter and lesson example by running
// them in real Python (Pyodide), the same harness the site uses.
// Usage: npm install && node scripts/validate.mjs [seedsPerChallenge]
import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
import vm from 'vm';
import { fileURLToPath } from 'url';

const require = createRequire(import.meta.url);
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const SEEDS = Number(process.argv[2] || 25);
// Load content in the same order as the site does (taken from index.html).
const pageScripts = [...fs.readFileSync(path.join(root, 'index.html'), 'utf8').matchAll(/<script src="((?:core|content)\/[^"]+)"/g)].map((m) => m[1]);
for (const f of ['engine/harness.js', ...pageScripts]) {
  vm.runInThisContext(fs.readFileSync(path.join(root, f), 'utf8'), { filename: f });
}
const PY_HARNESS = globalThis.PY_HARNESS;
const { loadPyodide } = require('pyodide');
const py = await loadPyodide();
py.runPython(PY_HARNESS);
const fn = py.globals.get('run_user');
const run = (code, c = {}) => {
  const r = fn(code + (c.append ? '\n' + c.append + '\n' : ''), py.toPy(c.inputs || []), py.toPy(c.files || {}), py.toPy(c.argv || []), c.seed ?? 0, false);
  const a = r.toJs({ dict_converter: Object.fromEntries }); r.destroy();
  return { out: a[0], err: a[1] ?? null, errType: a[2] ?? null, files: a[4] || {} };
};
const norm = (t) => { const a = String(t ?? '').replace(/\r/g, '').split('\n').map((l) => l.replace(/[ \t]+$/, '')); while (a.length && a[a.length - 1] === '') a.pop(); return a.join('\n'); };

const D = globalThis.D335;
const problems = [];
const fail = (where, msg) => problems.push(`${where}: ${msg}`);
let runs = 0;

const comps = new Set(D.COMPETENCIES.map((c) => c.id));
const ids = new Set();
for (const ch of [...D.CHALLENGES, ...D.DIAGNOSTIC]) {
  if (ids.has(ch.id)) fail(ch.id, 'duplicate id'); ids.add(ch.id);
  if (!comps.has(ch.comp)) fail(ch.id, 'unknown competency ' + ch.comp);
  if (!ch.diag && (!ch.hints || ch.hints.length < 3)) fail(ch.id, 'needs 3 progressive hints');
  if (!ch.diag && ch.lesson && !D.LESSONS.some((l) => l.id === ch.lesson)) fail(ch.id, 'unknown lesson ' + ch.lesson);
  const seen = new Set();
  for (let s = 1; s <= SEEDS; s++) {
    const inst = D.makeInstance(ch, s);
    if (!inst.prompt || inst.prompt.includes('undefined')) fail(ch.id + '#' + s, 'bad prompt text');
    if (!inst.cases.length) fail(ch.id, 'no test cases');
    seen.add(inst.prompt + JSON.stringify(inst.cases));
    let starterPassesAll = true;
    for (const c of inst.cases) {
      const a = run(inst.solution, c), b = run(inst.solution, c); runs += 2;
      if (ch.kind === 'errname') { if (!a.errType) fail(ch.id, 'errname item must raise an error'); continue; }
      if (a.err) { fail(`${ch.id}#${s}`, 'reference solution errored: ' + a.err.trim().split('\n').pop()); continue; }
      if (norm(a.out) !== norm(b.out)) fail(`${ch.id}#${s}`, 'solution output is not deterministic');
      if (!norm(a.out) && !(c.checkFiles || []).length) fail(`${ch.id}#${s}`, 'solution printed nothing');
      if (ch.kind === 'fix' || (inst.starter && inst.starter.trim())) {
        const st = run(inst.starter, c); runs++;
        if (st.err || norm(st.out) !== norm(a.out)) starterPassesAll = false;
      }
    }
    if ((ch.kind === 'fix' || (inst.starter && inst.starter.trim())) && starterPassesAll && ch.kind !== 'errname') fail(`${ch.id}#${s}`, 'starter code already passes every test (should need work)');
  }
  if (ch.gen && seen.size < 2 && SEEDS > 3) fail(ch.id, 'randomization produced no variation');
}
for (const l of D.LESSONS) {
  if (!comps.has(l.comp)) fail(l.id, 'unknown competency');
  l.body.forEach((b, i) => {
    const code = b.code || b.check;
    if (!code) return;
    const r = run(code, { inputs: b.inputs || [] }); runs++;
    if (r.err) fail(`${l.id} block ${i}`, 'example errored: ' + r.err.trim().split('\n').pop());
    else if (!norm(r.out)) fail(`${l.id} block ${i}`, 'example printed nothing');
  });
}
// Every competency with content needs guided (L1), independent (L2) and exam-style (L3) problems.
const lv = {};
for (const ch of D.CHALLENGES) { lv[ch.comp] = lv[ch.comp] || new Set(); lv[ch.comp].add(ch.level); }
for (const c of Object.keys(lv)) for (const L of [1, 2, 3]) if (!lv[c].has(L)) fail(c, 'has no level ' + L + ' problems');
for (const c of Object.keys(lv)) if (!D.LESSONS.some((l) => l.comp === c)) fail(c, 'has problems but no lessons');
// Progress safety: problem and lesson ids are stored in saved progress, so they must never disappear.
const idFile = path.join(root, 'scripts/ids.json');
const known = fs.existsSync(idFile) ? JSON.parse(fs.readFileSync(idFile, 'utf8')) : [];
const nowIds = new Set([...D.CHALLENGES, ...D.DIAGNOSTIC, ...D.LESSONS].map((x) => x.id));
for (const id of known) if (!nowIds.has(id)) fail(id, 'id was removed or renamed — this would orphan saved progress');
if (process.argv.includes('--write-ids') && !problems.length) fs.writeFileSync(idFile, JSON.stringify([...new Set([...known, ...nowIds])].sort(), null, 0) + '\n');
// Teach before testing: a problem's reference solution may only use Python features that appear in
// lesson examples of its own competency or an earlier one on the learning path.
const BUILTINS = 'print input int float str len round range sum min max sorted set list enumerate format abs type bool tuple dict isinstance open zip any all'.split(' ');
const KW = 'while for break continue def return import from try except finally raise in not and or elif else if None is with as lambda global pass True False'.split(' ');
function tokens(code) {
  const t = new Set(); code = code.replace(/#.*$/gm, '').replace(/"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g, (m) => /^f/.test(m) ? 'F' : '""');
  for (const m of code.matchAll(/\.([a-zA-Z_]+)\(/g)) t.add('.' + m[1] + '()');
  for (const m of code.matchAll(/\b([a-z_]+)\(/g)) if (BUILTINS.includes(m[1])) t.add(m[1] + '()');
  for (const k of KW) if (new RegExp('\\b' + k + '\\b').test(code)) t.add(k);
  for (const op of ['//', '%', '**', '+=', '-=', '*=', '!=']) if (code.includes(op)) t.add(op);
  if (/\bsep\s*=/.test(code)) t.add('sep='); if (/\bend\s*=/.test(code)) t.add('end=');
  if (/\[[^\]\n]*\bfor\b/.test(code)) t.add('list comprehension');
  if (/[\w)\]]\[/.test(code)) t.add('indexing [ ]');
  if (/(^|[^\w])f["']/.test(code)) t.add('f-string');
  if (/\{[^}]*:/.test(code) && /=\s*\{/.test(code)) t.add('dict literal');
  if (/^\s*\w+\s*,\s*\w+\s*=/m.test(code)) t.add('unpacking');
  return t;
}
// raw code (keep f-string prefix detection before stripping)
function tok(code) { const t = tokens(code); if (/(^|[^\w])f"/.test(code) || /(^|[^\w])f'/.test(code)) t.add('f-string'); return t; }
var taughtBy = {};
D.PATH.forEach((c, i) => {
  const s = new Set();
  D.LESSONS.filter(l => D.PATH.indexOf(l.comp) <= i).forEach(l => l.body.forEach(b => [b.code, b.check, b.right].forEach(x => x && tok(x).forEach(v => s.add(v)))));
  taughtBy[c] = s;
});
for (const ch of D.CHALLENGES) {
  const miss = [...tok(D.makeInstance(ch, 7).solution)].filter((x) => !taughtBy[ch.comp].has(x));
  if (miss.length) fail(ch.id, 'uses something no lesson has taught yet: ' + miss.join(' '));
  if (ch.lesson) { const L = D.LESSONS.find((l) => l.id === ch.lesson); if (L && D.PATH.indexOf(L.comp) > D.PATH.indexOf(ch.comp)) fail(ch.id, 'links to a lesson from a later topic'); }
}
const byComp = {};
for (const ch of D.CHALLENGES) { byComp[ch.comp] = byComp[ch.comp] || [0, 0, 0]; byComp[ch.comp][ch.level - 1]++; }
console.log(`Validated ${D.CHALLENGES.length} challenges + ${D.DIAGNOSTIC.length} diagnostic items + ${D.LESSONS.length} lessons, ${SEEDS} random variations each (${runs} Python runs).`);
console.log('Challenges by competency [L1, L2, L3]:', JSON.stringify(byComp));
if (problems.length) { console.log(`\n${problems.length} problem(s):\n` + problems.slice(0, 60).join('\n')); process.exit(1); }
console.log('All reference solutions, tests, starters and lesson examples passed.');
