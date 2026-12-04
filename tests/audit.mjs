import { createRequire } from 'module'; import fs from 'fs'; import path from 'path';
const require = createRequire(new URL('../package.json', import.meta.url));
const { JSDOM } = require('jsdom'); const { loadPyodide } = require('pyodide');
const root = new URL('..', import.meta.url).pathname.replace(/\/$/, '');
const py = await loadPyodide();
const H = fs.readFileSync(root + '/engine/harness.js', 'utf8'); const ctx = {}; new Function('module', H + ';module.exports=PY_HARNESS')(ctx); py.runPython(ctx.exports);
const fn = py.globals.get('run_user');
const html = fs.readFileSync(root + '/index.html', 'utf8').replace(/<script src="[^"]+"><\/script>/g, '');
const dom = new JSDOM(html, { runScripts: 'outside-only', url: 'https://x.test/', pretendToBeVisual: true });
const w = dom.window; w.alert = (m) => console.log('ALERT', m); w.confirm = () => true; w.scrollTo = () => {};
w.__run = (code, o) => { const r = fn(code, py.toPy(o.inputs || []), py.toPy(o.files || {}), py.toPy(o.argv || []), o.seed ?? 0, !!o.echo); const a = r.toJs({ dict_converter: Object.fromEntries }); r.destroy(); return { out: a[0], err: a[1] ?? null, errType: a[2] ?? null, errLine: a[3] ?? null, files: a[4] || {}, timedOut: false }; };
w.eval(`window.PyRunner = function (o) { this.ready = true; setTimeout(function(){ o.onStatus && o.onStatus('ready'); }, 0); };
  PyRunner.prototype.run = function (code, o) { var self=this; return new Promise(function (res) { setTimeout(function () { res(window.__run(code, o || {})); }, 0); }); };`);
const files = [...fs.readFileSync(root + '/index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]).filter(f=>f!=='engine/runner.js');
for (const f of files) w.eval(fs.readFileSync(root + '/' + f, 'utf8'));
const tick = (ms = 30) => new Promise((r) => setTimeout(r, ms));
const $ = (s) => w.document.querySelector(s); const click = (s) => { const e = $(s); if (!e) throw new Error('missing ' + s); e.click(); };
const text = () => $('#app').textContent.replace(/\s+/g, ' ');
const A = w.__accel; const ok = (c, m) => { if (!c) { console.log('FAIL:', m); process.exitCode = 1; } else console.log('ok -', m); };
await tick();


let bad = 0; const chk = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) bad++; };
// 1) Learn: solve every problem of every topic with Next; never the same one twice in a row; all reached
for (const c of w.D335.PATH.filter(w.Mastery.hasContent)) {
  click('nav button[data-go="learn"]'); await tick(); click(`[data-act="guided"][data-c="${c}"]`); await tick();
  const total = w.D335.CHALLENGES.filter(x => x.comp === c).length, seen = []; let rep = 0;
  for (let k = 0; k < total; k++) { if (seen.length && seen[seen.length-1] === A.wb.ch.id) rep++; seen.push(A.wb.ch.id); $('#code').value = A.wb.inst.solution; click('[data-act="submit"]'); await tick(150); if (!A.wb.finished) { chk(false, c + ' solution failed in app: ' + A.wb.ch.id); } click('[data-act="next"]'); await tick(); }
  const lv = seen.map(id => w.D335.challengeById(id).level);
  chk(rep === 0 && new Set(seen).size === total && lv.every((l, i) => i === 0 || l >= lv[i-1]), `${c}: ${total} problems in order L1→L3, none repeated`);
}
// 2) Skip three times in a row: all different, skipped ones count as misses only if tried
click('nav button[data-go="mastery"]'); await tick(); click('[data-act="mastery-next"]'); await tick();
const sk = [A.wb.ch.id]; $('#code').value = 'print(0)'; click('[data-act="submit"]'); await tick(150);
const n0 = A.store.data.attempts.length; click('[data-act="next"]'); await tick();
chk(A.store.data.attempts.length === n0 + 1, 'skip after trying records a miss');
for (let k = 0; k < 3; k++) { sk.push(A.wb.ch.id); const n1 = A.store.data.attempts.length; click('[data-act="next"]'); await tick(); if (A.store.data.attempts.length !== n1) chk(false, 'skip without trying should record nothing'); }
chk(sk.every((x, i) => i === 0 || x !== sk[i-1]), 'skips never repeat: ' + sk.join(', '));
// 3) Lesson round trip keeps the same problem and your code
click('nav button[data-go="learn"]'); await tick(); click('[data-act="guided"][data-c="func"]'); await tick();
const key = A.wb.inst.key; $('#code').value = 'my half-done code'; click('[data-act="lesson"]'); await tick();
chk(text().includes('Your code is saved'), 'lesson shows a way back to the problem');
click('[data-act="resume"]'); await tick();
chk(A.wb.inst.key === key && $('#code').value === 'my half-done code', 'back to the same problem with code kept');
click('[data-act="lesson"]'); await tick(); click('[data-act="lesson-done"][data-guided]'); await tick();
chk(A.wb.inst.key === key, '"Practice: guided problems" also returns to it');
// 4) Learn-mode Guided button after giving up gives a different problem
const stuck = A.wb.ch.id; $('#code').value = 'print(0)'; click('[data-act="submit"]'); await tick(150);
click('nav button[data-go="learn"]'); await tick(); click('[data-act="guided"][data-c="func"]'); await tick();
chk(A.wb.ch.id !== stuck, 'after leaving a problem, Guided gives a different one (' + stuck + ' → ' + A.wb.ch.id + ')');
// 5) Every view renders without errors
for (const v of ['today', 'learn', 'mastery', 'exam', 'dash']) { click(`nav button[data-go="${v}"]`); await tick(); chk(text().length > 200, 'view renders: ' + v); }
click('[data-act="report"]'); await tick(); chk(text().includes('What to study'), 'report renders');
console.log(bad ? bad + ' FAILED' : 'AUDIT PASSED'); process.exit(0);
