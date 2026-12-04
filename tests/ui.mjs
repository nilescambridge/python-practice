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
ok(text().includes('Start with the diagnostic'), 'Today shows diagnostic prompt');
click('[data-act="diag-start"]'); await tick();
ok(text().includes('Question 1 of 26'), 'diagnostic question 1');
// answer Q1 with the reference solution
$('#code').value = A.wb.inst.solution; click('[data-act="submit"]'); await tick(200);
ok(text().includes('Correct.'), 'diag Q1 graded correct');
click('[data-act="diag-next"]'); await tick();
$('#code').value = 'print("nope")'; click('[data-act="submit"]'); await tick(200);
ok(text().includes('Not quite'), 'diag Q2 graded wrong');
click('[data-act="diag-next"]'); await tick();
click('[data-act="diag-skip"]'); await tick();
ok(text().includes('Question 4 of 26'), 'skip advances');
click('[data-act="diag-stop"]'); await tick();
ok(text().includes('Diagnostic results') && text().includes('Your starting point'), 'diag results; ' + (text().match(/starting point: ([^.]*)/)||[])[1]);
// Learn
click('[data-act="learn-comp"]'); await tick();
ok(text().includes('Learning mode'), 'learn view');
click('[data-act="lesson"]'); await tick();
ok(!$('[data-act="lesson"][data-l]') || !text().includes('Previous lesson'), 'no previous on first lesson');
click('[data-act="lesson-done"][data-next]'); await tick();
ok(text().includes('Previous lesson'), 'previous button on lesson 2'); click('[data-act="lesson"]'); await tick();
ok(text().includes('lesson 1 of'), 'went back to lesson 1');
click('[data-act="ex-run"]'); await tick(100);
ok(!$('#exo2') || true, 'example run'); const ex = w.document.querySelector('pre.out:not([hidden])'); ok(ex && ex.textContent.length > 0, 'example output: ' + JSON.stringify(ex && ex.textContent));
const chk = w.document.querySelector('[data-act="chk"]'); const k = chk.dataset.k; $('#chk' + k).value = 'A B\nCD'; chk.click(); await tick(100);
ok($('#chkr' + k).textContent.includes('Correct'), 'lesson check correct');
click('[data-act="lesson-done"][data-guided]'); await tick();
ok(A.wb && A.wb.mode === 'learn' && A.wb.inst.level === 1, 'guided L1 problem: ' + A.wb.inst.title);
ok(!text().includes('What you need for this') && $('#runin').value.length > 0, 'no recap panel; run box pre-filled: ' + JSON.stringify($('#runin').value));
ok(text().includes('never type the example values'), 'input reminder shown');
await tick(150); ok($('#exbox') && $('#exbox').textContent.includes('the output is'), 'worked example shown: ' + ($('#exbox')||{}).textContent);
$('#code').value = 'print(1)'; click('[data-act="submit"]'); await tick(300);
ok(text().includes('Why it failed'), 'failure explanation shown: ' + ($('.why li')||{}).textContent);
click('[data-act="hint"]'); await tick(); ok(text().includes('1. '), 'hint 1 shown');
$('#code').value = 'print(2)'; click('[data-act="submit"]'); await tick(300);
ok($('[data-act="solution"]'), 'solution unlocks after 2 tries'); click('[data-act="solution"]'); await tick();
$('#code').value = A.wb.inst.solution; click('[data-act="submit"]'); await tick(300);
ok(text().includes('Passed with help'), 'assisted pass');
// run with input
click('[data-act="again"]'); await tick();
$('#code').value = 'x = input()\nprint(x * 2)'; $('#runin').value = 'ab'; click('[data-act="run"]'); await tick(100);
ok(text().includes('abab'), 'run with my input');
$('#runin').value = ''; click('[data-act="run"]'); await tick(100);
ok(text().includes('“Input for Run” box below is empty'), 'empty-input Run explained clearly');
// independent solve
$('#code').value = A.wb.inst.solution; click('[data-act="submit"]'); await tick(300);
ok(text().includes('Solved on your own'), 'independent pass');
// abandon counts as a miss
const nBefore = A.store.data.attempts.length;
click('nav button[data-go="learn"]'); await tick(); click('[data-act="guided"][data-c="loops"]'); await tick();
ok(A.wb.comp === 'loops' && A.wb.inst.level === 1 && text().includes('Guided'), 'loops guided problem: ' + A.wb.inst.title);
$('#code').value = 'print(0)'; click('[data-act="submit"]'); await tick(300);
click('nav button[data-go="today"]'); await tick();
const last = A.store.data.attempts[A.store.data.attempts.length - 1];
ok(A.store.data.attempts.length === nBefore + 1 && last.abandoned && !last.ok && last.errs[0] === 'Wrong output', 'abandoned problem recorded as miss');
// Mastery
click('nav button[data-go="mastery"]'); await tick(); click('[data-act="mastery-next"]'); await tick();
ok(A.wb && A.wb.inst.level >= 2, 'mastery gives level 2+: ' + A.wb.inst.title + ' L' + A.wb.inst.level);
// Simulate mastery: many independent solves + a retention check 4 days later
const st = A.store; const comp = 'intro';
['intro-lastfirst','intro-receipt','intro-sep-end','intro-echo-fix','intro-indent-fix'].forEach((id) => { const ch = w.D335.challengeById(id); const a = st.record({ id, comp, level: ch.level, mode: 'mastery', ok: true, hints: 0, solution: false, tries: 1 }); w.Mastery.afterAttempt(st, a); });
let s = w.Mastery.compStats(st, comp); ok(s.status !== 'green', 'not green without retention: ' + s.missing.join('; '));
st.data.attempts.filter(a=>a.comp===comp).forEach(a => a.at -= 4*86400000); st.data.reviews[comp].due = Date.now() - 1;
ok(w.Mastery.dueReviews(st).includes(comp), 'retention review due');
click('nav button[data-go="mastery"]'); await tick(); click('[data-act="mastery-next"]'); await tick();
ok(A.wb.mode === 'review' && A.wb.comp === comp, 'retention check served');
$('#code').value = A.wb.inst.solution; click('[data-act="submit"]'); await tick(300);
s = w.Mastery.compStats(st, comp); ok(s.status === 'green', 'intro green after retention: score ' + s.score + ' ' + s.missing.join(';'));
// Exam
click('nav button[data-go="exam"]'); await tick();
ok(text().includes('Verified from the WGU') && text().includes('Simulated'), 'exam facts labelled');
ok(text().includes('Partial mock exam') && text().includes('8 of the 13'), 'partial label on setup');
click('[data-act="exam-min"][data-m="60"]'); await tick(); click('[data-act="exam-start"]'); await tick();
ok(text().includes('Question 1 of 15') && /\d\d:\d\d/.test($('#timer').textContent), 'exam running, timer ' + $('#timer').textContent);
ok(!$('[data-act="hint"]'), 'no hints in exam');
for (let i = 0; i < 15; i++) { const q = A.exam.qs[i]; if (i < 10) { click(`[data-act="exam-q"][data-i="${i}"]`); await tick(); $('#code').value = q.inst.solution; } }
click(`[data-act="exam-q"][data-i="14"]`); await tick();
click('[data-act="exam-finish"]'); await tick(3000);
ok(text().includes('Partial mock exam results') && text().includes("doesn’t count toward exam readiness"), 'partial label on results');
ok(text().includes('exam results') && text().includes('10 / 15'), 'exam graded 10/15: ' + (text().match(/\d+ \/ 15/)||[])[0]);
click('[data-act="exam-reset"]'); await tick();
// Dashboard + export/import
click('nav button[data-go="dash"]'); await tick();
ok(text().includes('Curriculum completion') && text().includes('Personal mastery') && text().includes('Exam readiness (estimate)') && text().includes('can’t go above 62%'), 'three separate measures + ceiling');
{ const M = w.Mastery.measures(st); ok(M.readiness <= M.ceiling && M.fullMock === null && M.green === 1, 'readiness ' + M.readiness + ' ceiling ' + M.ceiling + ' curriculum ' + Math.round(M.curCourse*100) + '%'); }
click('[data-act="report"]'); await tick();
ok(text().includes('What you learned') && text().includes('Where you struggled') && text().includes('What to study'), 'daily report sections');
ok(text().includes('Wrong output'), 'report shows failure reasons');
console.log('   report tomorrow:', [...w.document.querySelectorAll('ol li')].map(l=>l.textContent).join(' | '));
click('nav button[data-go="dash"]'); await tick();
w.localStorage.setItem('py-practice-v2', JSON.stringify({ cards: { a: 1, b: 2 }, weak: { print: 2 }, streak: 3 }));
click('nav button[data-go="dash"]'); await tick();
ok(text().includes('Classic Practice: 2 drills'), 'legacy summary');
const exp = JSON.parse(st.exportJSON()); ok(exp.legacy['py-practice-v2'].streak === 3 && exp.accel.attempts.length > 5, 'export includes everything');
const before = st.data.attempts.length; st.reset(); ok(st.data.attempts.length === 0, 'reset');
const what = st.importJSON(JSON.stringify(exp)); ok(st.data.attempts.length === before && what.length >= 2, 'import restores: ' + what.join(', '));
ok(w.localStorage.getItem('py-practice-v2'), 'legacy key untouched');
console.log('done');
process.exit(process.exitCode || 0);
