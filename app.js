// D335 Python Accelerator — app (Learning, Mastery and Exam modes, diagnostic, dashboard).
(function () {
  'use strict';
  var store = new AccelStore();
  var runner = new PyRunner({ base: 'engine/', timeoutMs: 6000, onStatus: function (s) { pyStatus = s; paintStatus(); } });
  var grader = new Grader(runner);
  var pyStatus = 'loading';
  var app = document.getElementById('app');
  var view = { name: 'today' };      // current screen
  var wb = null;                     // active workbench (problem) state
  var exam = null;                   // active mock exam
  var lastActive = Date.now();
  var recent = [];                   // problems shown lately, so Next/Skip never serve the same one straight back

  // ---------------- helpers ----------------
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function comp(id) { return D335.compById(id) || { id: id, name: id }; }
  function seed() { return 1 + Math.floor(Math.random() * 1e6); }
  function pct(x) { return Math.round((x || 0) * 100) + '%'; }
  function mins(sec) { return Math.round(sec / 60); }
  function hrs(sec) { var h = sec / 3600; return h < 10 ? h.toFixed(1) : String(Math.round(h)); }
  function $(sel) { return app.querySelector(sel); }
  function lines(t) { t = String(t || '').replace(/\r/g, ''); if (!t) return []; var a = t.split('\n'); if (a[a.length - 1] === '') a.pop(); return a; }
  var LEVEL_NAME = { 1: 'Guided', 2: 'Independent', 3: 'Exam-style' };
  function levelTag(l) { return '<span class="tag l' + l + '">Level ' + l + ' · ' + LEVEL_NAME[l] + '</span>'; }
  function dotFor(st) { return '<span class="dot ' + (st.started || st.diag ? st.status : 'grey') + '"></span>'; }

  function paintStatus() {
    var el = document.getElementById('pystatus'); if (!el) return;
    el.className = 'pill ' + (pyStatus === 'ready' ? 'ok' : pyStatus === 'failed' ? 'bad' : '');
    el.textContent = pyStatus === 'ready' ? 'Python ready' : pyStatus === 'failed' ? 'Python failed to load — refresh' : 'Loading Python…';
    var t = document.getElementById('todaymin'); if (t) t.textContent = mins(store.todaySeconds()) + ' / ' + store.data.settings.dailyMinutes + ' min today';
  }
  function go(name, extra) {
    if (exam && exam.running && name !== 'exam') { if (!confirm('Leave the mock exam? Your answers so far are kept until you finish or restart.')) return; }
    if (view.name === 'work' && name !== 'work' && !(wb && wb.keep)) leaveProblem();
    view = Object.assign({ name: name }, extra || {});
    render(); window.scrollTo(0, 0);
  }
  function setNav() {
    document.querySelectorAll('nav button').forEach(function (b) {
      var v = view.name, m = b.dataset.go;
      b.classList.toggle('on', m === v || (m === 'learn' && (v === 'lesson' || (v === 'work' && wb && wb.mode === 'learn'))) || (m === 'mastery' && v === 'work' && wb && wb.mode !== 'learn' && wb.mode !== 'diag') || (m === 'today' && v === 'diag'));
    });
  }

  // ---------------- active time tracking ----------------
  ['keydown', 'pointerdown', 'scroll', 'input'].forEach(function (e) { document.addEventListener(e, function () { lastActive = Date.now(); }, { passive: true }); });
  setInterval(function () {
    if (document.visibilityState === 'visible' && Date.now() - lastActive < 120000) { store.addTime(15); paintStatus(); }
  }, 15000);

  // ---------------- render ----------------
  function render() {
    setNav();
    var v = view.name, html = '';
    if (v === 'today') html = vToday();
    else if (v === 'diag') html = vDiag();
    else if (v === 'learn') html = vLearn();
    else if (v === 'lesson') html = vLesson();
    else if (v === 'work') html = vWork();
    else if (v === 'mastery') html = vMasteryHome();
    else if (v === 'exam') html = vExam();
    else if (v === 'dash') html = vDash();
    else if (v === 'report') html = vReport();
    var load = pyStatus === 'ready' ? '' : '<div class="loading">' + (pyStatus === 'failed' ? 'Python couldn’t load. Check your internet connection and refresh the page.' : 'Loading real Python in your browser (first visit takes 10–30 seconds). You can read lessons meanwhile.') + '</div>';
    app.innerHTML = load + html;
    paintStatus();
    if (v === 'work' || (v === 'exam' && exam && exam.running)) ensureExample();
    if (v === 'work' || v === 'diag' || (v === 'exam' && exam && exam.running)) { var ed = $('#code'); if (ed && !ed.dataset.nofocus) ed.focus(); }
  }

  // ---------------- Today ----------------
  function vToday() {
    var st = Mastery.allStats(store), d = store.data, recs = Mastery.recommendations(store);
    var today = store.todaySeconds(), target = d.settings.dailyMinutes * 60, per = target / 4;
    var focus = learnFocus(st);
    var sessions = [
      { t: 'Learn', d: focus ? 'Lesson + guided problems: ' + comp(focus).name : 'Learning path complete for current content', act: 'learn' },
      { t: 'Practice to mastery', d: 'New problems on your own. Hints are allowed but count as assisted.', act: 'mastery' },
      { t: 'Retention & weak spots', d: 'Due retention checks first, then your weakest topics.', act: 'mastery' },
      { t: 'Mixed or timed', d: 'Mixed problems from everything you’ve started, or a mock exam when ready.', act: 'mixed' }
    ];
    var h = '<h1>Today</h1><p class="sub">Target: ' + d.settings.dailyMinutes + ' minutes, as four 45-minute sessions. Take a 5–10 minute break between sessions. Only active time counts.</p>';
    h += '<div class="card"><div class="row"><div class="big">' + mins(today) + '</div><div class="muted">of ' + d.settings.dailyMinutes + ' minutes today</div></div><div class="meter" style="margin-top:8px"><i style="width:' + Math.min(100, today / target * 100) + '%"></i></div></div>';
    if (!d.diag || !d.diag.done) {
      h += '<div class="card warnbox"><b>Start with the diagnostic.</b> It finds your real starting point so you don’t re-study what you know or skip what you don’t. No hints, and “I haven’t learned this yet” is a perfectly good answer. ' + (d.diag && d.diag.idx ? '(You’re partway through.)' : '') + '<div class="row" style="margin-top:10px"><button class="btn pri" data-act="diag-start">' + (d.diag && d.diag.idx ? 'Continue diagnostic' : 'Take the diagnostic') + '</button></div></div>';
    }
    h += '<h2>Sessions</h2>';
    sessions.forEach(function (s, i) {
      var done = today >= per * (i + 1);
      h += '<div class="card sess' + (done ? ' done' : '') + '"><div class="n">' + (done ? '✓' : i + 1) + '</div><div style="flex:1"><b>' + s.t + '</b> <span class="muted small">· 45 min</span><div class="muted">' + esc(s.d) + '</div></div><button class="btn' + (!done && today >= per * i ? ' pri' : '') + '" data-act="sess" data-s="' + s.act + '">Start</button></div>';
    });
    h += '<div class="row" style="margin-top:12px"><button class="btn" data-act="report">Today’s study report</button></div>';
    if (recs.length) {
      h += '<h2>Recommended next</h2><div class="card"><ol style="margin:0;padding-left:20px">' + recs.map(function (r) { return '<li style="margin:4px 0">' + esc(r.text) + '</li>'; }).join('') + '</ol></div>';
    }
    h += '<h2>Competencies</h2><div class="card"><div class="grid">' + D335.PATH.map(function (c) {
      var s = st[c]; return '<div>' + dotFor(s) + '<b>' + esc(comp(c).name) + '</b><div class="muted small">' + (Mastery.hasContent(c) ? (s.started ? 'Score ' + s.score + ' · ' + s.distinct + '/3 solo' : 'Not started') : 'Content coming next') + '</div></div>';
    }).join('') + '</div></div>';
    return h;
  }
  // First topic on the path to *learn*: not green, and not already shown solid by the diagnostic.
  function learnFocus(st) {
    st = st || Mastery.allStats(store);
    for (var i = 0; i < D335.PATH.length; i++) {
      var c = D335.PATH[i], s = st[c];
      if (!Mastery.hasContent(c) || s.status === 'green') continue;
      if (s.diag && s.diag.total && s.diag.right === s.diag.total && !s.started) continue;
      return c;
    }
    return null;
  }

  // ---------------- Diagnostic ----------------
  function diagItems() {
    var order = D335.PATH;
    return D335.DIAGNOSTIC.slice().sort(function (a, b) { return order.indexOf(a.comp) - order.indexOf(b.comp); });
  }
  function startDiag() {
    var d = store.data;
    if (!d.diag || d.diag.done) d.diag = { done: false, idx: 0, answers: {}, startedAt: Date.now() };
    store.save(); loadDiagItem(); go('diag');
  }
  function loadDiagItem() {
    var items = diagItems(), d = store.data.diag, ch = items[d.idx];
    if (!ch) return finishDiag();
    var inst = D335.makeInstance(ch, 1000 + d.idx);
    wb = { mode: 'diag', ch: ch, inst: inst, code: inst.starter || '', input: '', out: null, graded: null, busy: false };
  }
  function finishDiag(stopEarly) {
    var d = store.data.diag, items = diagItems(), res = {};
    items.forEach(function (ch, i) {
      res[ch.comp] = res[ch.comp] || { right: 0, total: 0, skipped: 0 };
      res[ch.comp].total++;
      var a = d.answers[ch.id];
      if (a === 'ok') res[ch.comp].right++; else if (a === 'skip' || a == null) res[ch.comp].skipped++;
    });
    d.results = res; d.done = true; d.at = Date.now(); d.stoppedEarly = !!stopEarly;
    store.save(); wb = null; go('diag', { results: true });
  }
  function vDiag() {
    var d = store.data.diag;
    if (view.results || (d && d.done)) {
      var st = Mastery.allStats(store), f = learnFocus(st);
      var h = '<h1>Diagnostic results</h1><p class="sub">This sets your starting point. It does not mark anything as mastered — mastery needs repeated independent solves and a retention check.</p><div class="card"><table><tr><th>Competency</th><th>Right</th><th>Meaning</th></tr>';
      D335.PATH.forEach(function (c) {
        var r = d.results[c] || { right: 0, total: 0 };
        var mean = r.total && r.right === r.total ? 'Looks solid — verify in Mastery mode' : r.right ? 'Partly there — learn and practice' : 'Learn from the start';
        h += '<tr><td>' + esc(comp(c).name) + '</td><td>' + r.right + ' / ' + r.total + '</td><td class="muted">' + mean + '</td></tr>';
      });
      h += '</table></div><div class="card"><b>Your starting point:</b> ' + (f ? esc(comp(f).name) : 'everything with content looks solid — move to Mastery mode') + '.<div class="row" style="margin-top:10px">' + (f ? '<button class="btn pri" data-act="learn-comp" data-c="' + f + '">Start learning ' + esc(comp(f).name) + '</button>' : '') + '<button class="btn" data-go="today">Back to Today</button><button class="btn" data-act="diag-redo">Retake diagnostic</button></div></div>';
      return h;
    }
    if (!wb || wb.mode !== 'diag') loadDiagItem();
    var items = diagItems(), i = d.idx, ch = wb.ch;
    var h2 = '<div class="row"><h1 style="flex:1">Diagnostic</h1><span class="pill">Question ' + (i + 1) + ' of ' + items.length + '</span></div><p class="sub">Topic: ' + esc(comp(ch.comp).name) + '. No hints. One submission per question. If you haven’t learned this yet, press “Haven’t learned this” — that’s useful information, not failure.</p>';
    h2 += '<div class="meter"><i style="width:' + (i / items.length * 100) + '%"></i></div>';
    h2 += workPanel({ submitLabel: 'Submit answer', allowHints: false, diag: true });
    h2 += '<div class="row" style="margin-top:16px"><button class="btn" data-act="diag-stop">Stop here (count the rest as not learned yet)</button></div>';
    return h2;
  }

  // ---------------- Learn ----------------
  function vLearn() {
    var st = Mastery.allStats(store), f = learnFocus(st);
    var h = '<h1>Learning mode</h1><p class="sub">Plain-English lessons with examples that run real Python, then guided problems (level 1 → 3) with progressive hints. Reading a lesson doesn’t count as knowing it — the problems prove it.</p>';
    D335.PATH.forEach(function (c) {
      var s = st[c], ls = D335.lessonsFor(c), has = Mastery.hasContent(c);
      h += '<div class="card"><div class="row"><div style="flex:1">' + dotFor(s) + '<b>' + esc(comp(c).name) + '</b>' + (c === f ? ' <span class="tag l2">Start here</span>' : '') + '<div class="muted small">' + esc(comp(c).unit || '') + '</div></div>';
      if (has) h += '<button class="btn' + (c === f ? ' pri' : '') + '" data-act="guided" data-c="' + c + '">Guided problems</button>';
      h += '</div>';
      if (ls.length) h += '<div class="row" style="margin-top:8px">' + ls.map(function (l) { return '<button class="btn sm" data-act="lesson" data-l="' + l.id + '">' + (store.data.lessons[l.id] ? '✓ ' : '') + esc(l.title) + '</button>'; }).join('') + '</div>';
      else h += '<div class="muted small" style="margin-top:6px">Lessons and problems for this topic arrive in the next content update. Meanwhile, the <a href="lab.html">Lab</a> has practice for it.</div>';
      h += '</div>';
    });
    return h;
  }
  function vLesson() {
    var l = D335.LESSONS.filter(function (x) { return x.id === view.lesson; })[0];
    if (!l) return '<p>Lesson not found.</p>';
    var list = D335.lessonsFor(l.comp), i = list.indexOf(l), next = list[i + 1], prev = list[i - 1];
    var nav = '<div class="row" style="margin-bottom:8px"><button class="btn sm" data-go="learn">← All topics</button>' + (prev ? '<button class="btn sm" data-act="lesson" data-l="' + prev.id + '">← Previous lesson: ' + esc(prev.title) + '</button>' : '') + '</div>';
    var h = nav + '<div class="muted small">' + esc(comp(l.comp).name) + ' · lesson ' + (i + 1) + ' of ' + list.length + '</div><h1>' + esc(l.title) + '</h1>';
    l.body.forEach(function (b, k) {
      h += '<div class="lessonblk">';
      if (b.p) h += '<p>' + esc(b.p) + '</p>';
      else if (b.code) {
        h += '<pre>' + esc(b.code) + '</pre>' + (b.inputs ? '<div class="muted small">Typed input: ' + esc(b.inputs.join(', ')) + '</div>' : '') + '<div class="row"><button class="btn sm" data-act="ex-run" data-k="' + k + '">Run it</button></div><pre class="out" id="exo' + k + '" hidden></pre>' + (b.note ? '<div class="note">' + esc(b.note) + '</div>' : '');
      } else if (b.wrong) {
        h += '<div class="wrongright"><div><div class="lbl">✗ Wrong</div><pre class="err">' + esc(b.wrong) + '</pre></div><div><div class="lbl">✓ Right</div><pre>' + esc(b.right) + '</pre></div></div><div class="muted">' + esc(b.why) + '</div>';
      } else if (b.check) {
        h += '<div class="card" style="margin:0"><b>Quick check:</b> what does this print? Type the exact output.<pre>' + esc(b.check) + '</pre><textarea class="inp" id="chk' + k + '" spellcheck="false" autocomplete="off"></textarea><div class="row" style="margin-top:8px"><button class="btn pri sm" data-act="chk" data-k="' + k + '">Check</button><button class="btn sm" data-act="chk-show" data-k="' + k + '">Show answer</button></div><div id="chkr' + k + '"></div></div>';
      }
      h += '</div>';
    });
    var resume = wb && wb.mode !== 'diag' && wb.mode !== 'exam' && !wb.finished && wb.inst.lesson === l.id;
    if (resume) h = '<div class="note"><b>You came here from a problem.</b> Your code is saved. <button class="btn sm pri" data-act="resume">Back to the problem: ' + esc(wb.inst.title) + '</button></div>' + h;
    h += '<div class="row" style="margin-top:20px">' + (resume ? '<button class="btn pri" data-act="resume">Back to the problem</button>' : '') + (prev ? '<button class="btn" data-act="lesson" data-l="' + prev.id + '">← Previous lesson</button>' : '') + (next ? '<button class="btn pri" data-act="lesson-done" data-next="' + next.id + '">Next lesson: ' + esc(next.title) + '</button>' : '') + '<button class="btn' + (next ? '' : ' pri') + '" data-act="lesson-done" data-guided="' + l.comp + '">Practice: guided problems</button><button class="btn" data-go="learn">All topics</button></div>';
    return h;
  }

  // ---------------- Workbench (problems) ----------------
  // mode: learn | mastery | review | mixed
  // A problem left unsolved after trying (or after taking hints) counts as a miss, so accuracy stays honest.
  function leaveProblem() {
    if (!wb || wb.mode === 'diag' || wb.mode === 'exam' || wb.finished || wb.loggedFail) return;
    if (!wb.tries && !wb.hints && !wb.solution) return;
    wb.loggedFail = true;
    var a = store.record({ id: wb.ch.id, comp: wb.ch.comp, level: wb.ch.level, mode: wb.mode, ok: false, abandoned: true, hints: wb.hints, solution: wb.solution, tries: wb.tries, seed: wb.inst.seed, errs: (wb.errs || []).slice(0, 6), why: (wb.lastWhy || '').slice(0, 200) });
    Mastery.afterAttempt(store, a);
  }
  function startProblem(mode, compId, opts) {
    leaveProblem();
    opts = opts || {};
    var ch = opts.ch;
    var avoid = {}; recent.slice(-3).forEach(function (id) { avoid[id] = 1; });
    if (!ch) {
      if (mode === 'learn') {
        // Guided order: easiest unsolved first, but a problem you just saw or skipped goes to the back of the line.
        var done = {}; store.data.attempts.forEach(function (a) { if (a.comp === compId && a.ok) done[a.id] = 1; });
        var todo = D335.CHALLENGES.filter(function (c) { return c.comp === compId && !done[c.id]; }).sort(function (a, b) { return a.level - b.level; });
        ch = todo.filter(function (c) { return !avoid[c.id]; })[0] || Mastery.pickChallenge(store, compId, { exclude: avoid }) || todo[0];
      } else ch = Mastery.pickChallenge(store, compId, { minLevel: 2, prefer: opts.prefer, exclude: avoid });
    }
    if (!ch) { alert('No problems for that topic yet.'); return; }
    var inst = D335.makeInstance(ch, seed());
    recent.push(ch.id); if (recent.length > 20) recent.shift();
    wb = { mode: mode, comp: compId, ch: ch, inst: inst, code: inst.starter || '', input: '', out: null, graded: null, hints: 0, tries: 0, solution: false, finished: false, busy: false };
    go('work');
  }
  function nextMastery(kind) {
    var st = Mastery.allStats(store);
    var due = Mastery.dueReviews(store).filter(Mastery.hasContent);
    if (kind !== 'mixed' && due.length) return startProblem('review', due[0]);
    var cands = D335.PATH.filter(function (c) { return Mastery.hasContent(c) && st[c].status !== 'green' && (st[c].started || (st[c].diag && st[c].diag.right)); });
    if (kind === 'mixed') {
      var started = D335.PATH.filter(function (c) { return Mastery.hasContent(c) && st[c].started; });
      if (started.length) { var c = started[Math.floor(Math.random() * started.length)]; return startProblem('mixed', c); }
    }
    var f = learnFocus(st);
    if (!cands.length) cands = f ? [f] : D335.PATH.filter(Mastery.hasContent);
    cands.sort(function (a, b) { return st[a].score - st[b].score; });
    var pick = cands[0], s = st[pick];
    startProblem('mastery', pick, { prefer: s.distinct >= 2 && !s.l3 ? 'hard' : null });
  }
  function vMasteryHome() {
    var st = Mastery.allStats(store), due = Mastery.dueReviews(store);
    var h = '<h1>Mastery mode</h1><p class="sub">New, unfamiliar problems (level 2–3) chosen from your weakest topics, plus retention checks when they’re due. Solve them on your own: using a hint or the solution makes it an assisted pass, which doesn’t count toward mastery.</p>';
    h += '<div class="card"><div class="row"><div style="flex:1"><b>' + (due.length ? due.length + ' retention check' + (due.length > 1 ? 's' : '') + ' due' : 'No retention checks due') + '</b><div class="muted small">Mastered = 3 different new problems solved solo (incl. a level 3), 80%+ solo accuracy on recent tries, and a retention check passed 3+ days later.</div></div><button class="btn pri" data-act="mastery-next">Start</button><button class="btn" data-act="mixed-next">Mixed practice</button></div></div>';
    h += '<div class="card"><table><tr><th>Topic</th><th>Status</th><th>What’s still needed</th><th></th></tr>';
    D335.PATH.filter(Mastery.hasContent).forEach(function (c) {
      var s = st[c];
      h += '<tr><td>' + dotFor(s) + esc(comp(c).name) + '</td><td>' + (s.status === 'green' ? 'Mastered' : s.started ? 'Score ' + s.score : 'Not started') + '</td><td class="small muted">' + (s.status === 'green' ? '—' : esc(s.missing.slice(0, 2).join('; '))) + '</td><td><button class="btn sm" data-act="mastery-comp" data-c="' + c + '">Practice</button></td></tr>';
    });
    return h + '</table></div>';
  }
  function vWork() {
    if (!wb) return '<p>No problem loaded. <button class="btn" data-go="today">Back</button></p>';
    var label = { learn: 'Learning · guided', mastery: 'Mastery', review: 'Retention check', mixed: 'Mixed practice' }[wb.mode];
    var h = '<div class="row"><div class="muted small" style="flex:1">' + label + ' · ' + esc(comp(wb.inst.comp).name) + '</div>' + (wb.inst.lesson ? '<button class="btn sm" data-act="lesson" data-l="' + wb.inst.lesson + '">Open the lesson</button>' : '') + '</div>';
    if (wb.mode === 'review') h += '<div class="note">Retention check: no hints if you want it to count. This is a problem you haven’t seen in this exact form.</div>';
    return h + workPanel({ submitLabel: 'Submit (run the tests)', allowHints: true });
  }
  function workPanel(o) {
    var inst = wb.inst, g = wb.graded, kind = inst.kind;
    var usesInput = inst.cases.some(function (c) { return c.inputs && c.inputs.length; });
    var h = '<div class="card"><div class="row" style="margin-bottom:6px"><b style="flex:1">' + esc(inst.title) + '</b>' + levelTag(inst.level) + (kind === 'fix' ? '<span class="tag">Fix the bug</span>' : '') + '</div><div class="prompt">' + esc(inst.prompt) + '</div>' +
      (wb.mode !== 'diag' && kind !== 'errname' ? '<div id="exbox">' + (wb.exampleHtml || '') + '</div>' : '') +
      (usesInput && kind !== 'errname' ? '<div class="muted small" style="margin-top:8px">The tests type in different values each time. Read them with input() — never type the example values into your code.</div>' : '') + '</div>';
    if (wb.mode === 'learn') h += lessonRecap(inst);
    h += '<div class="wb"><div>';
    if (kind === 'errname') {
      h += '<pre>' + esc(inst.starter || inst.solution) + '</pre><div class="lbl">Which error does this code raise?</div><select id="errpick"><option value="">Choose…</option>' + Object.keys(ERROR_PLAIN).concat(['No error']).map(function (e) { return '<option' + (wb.code === e ? ' selected' : '') + '>' + e + '</option>'; }).join('') + '</select>';
    } else {
      h += '<div class="lbl">Your code (main.py) <span class="muted" style="font-weight:400">· Tab indents · Ctrl+Enter submits</span></div><textarea class="code" id="code" spellcheck="false" autocomplete="off" autocapitalize="off">' + esc(wb.code) + '</textarea>';
      var c0 = inst.cases[0] || {};
      if (c0.files && Object.keys(c0.files).length) h += '<div class="muted small">Files available to your program (example test): ' + Object.keys(c0.files).map(esc).join(', ') + '</div>';
      if (c0.argv && c0.argv.length) h += '<div class="muted small">Command-line arguments in the tests: sys.argv[1:] like ' + esc(JSON.stringify(c0.argv)) + '</div>';
    }
    var locked = wb.finished || (o.diag && g);
    h += '<div class="row" style="margin-top:10px">';
    if (!locked) h += '<button class="btn pri" data-act="submit"' + (wb.busy ? ' disabled' : '') + '>' + (wb.busy ? 'Testing…' : o.submitLabel) + '</button>';
    if (kind !== 'errname' && !locked) h += '<button class="btn" data-act="run"' + (wb.busy ? ' disabled' : '') + '>Run with my input</button>';
    if (o.diag && !g) h += '<button class="btn" data-act="diag-skip">Haven’t learned this</button>';
    if (o.diag && g) h += '<button class="btn pri" data-act="diag-next">Next question</button>';
    if (!o.diag && (wb.finished)) h += '<button class="btn pri" data-act="next">Next problem</button><button class="btn" data-act="again">Same skill, new numbers</button>';
    if (!o.diag && !wb.finished) h += '<button class="btn" data-act="next" title="Moves on. It comes back later.">Skip for now</button>';
    h += '</div>';
    if (kind !== 'errname' && !locked) h += '<div class="lbl">Input for “Run” (one line per input() call)</div><textarea class="inp" id="runin" spellcheck="false" autocomplete="off" placeholder="Example: type a name like Sam here, then press Run">' + esc(wb.input) + '</textarea>';
    h += '</div><div>';
    // right column: output, results, hints
    if (wb.out) h += '<div class="lbl">Output of your run</div>' + (wb.out.err ? '<pre class="out">' + esc(wb.out.out) + '</pre><pre class="err">' + esc(String(wb.out.err).trim().split('\n').pop()) + '</pre><ul class="why">' + runWhy(wb.out, wb.ranWith).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '<pre class="out">' + esc(wb.out.timedOut ? '' : wb.out.out) + '</pre>');
    if (g) h += resultsHtml(g, o.diag);
    if (o.allowHints && !o.diag) h += hintsHtml();
    h += '</div></div>';
    return h;
  }
  // A worked example in the style of course labs: "if the input is ..., the output is ...".
  // The output comes from running the reference solution on one test case.
  function ensureExample() {
    var w = wb;
    if (!w || w.mode === 'diag' || w.inst.kind === 'errname' || w.exampleHtml || w.exampleBusy || pyStatus !== 'ready') return;
    var c = w.inst.cases[0]; if (!c) return;
    w.exampleBusy = true;
    grader.expected(w.inst.key, w.inst.solution, c).then(function (r) {
      w.exampleBusy = false;
      if (r.err) return;
      var h = '<div class="lbl" style="margin-top:10px">Example</div>';
      if (c.append) h += '<div class="small">If the tests run <code>' + esc(c.append) + '</code>, the output is:</div>';
      else if (c.inputs && c.inputs.length) h += '<div class="small">If the input is:</div><pre style="margin:4px 0">' + esc(c.inputs.join('\n')) + '</pre><div class="small">the output is:</div>';
      else h += '<div class="small">The output is:</div>';
      if (c.argv && c.argv.length) h = h.replace('If the input is:', 'With arguments ' + esc(c.argv.join(' ')) + ' and the input:');
      h += '<pre class="out" style="margin:4px 0">' + esc(r.out) + '</pre>';
      w.exampleHtml = h; if (w.q) w.q.exampleHtml = h;
      var el = document.getElementById('exbox'); if (el && wb === w) el.innerHTML = h;
    });
  }
  // Learning mode: the worked examples from this problem's lesson, right next to the task.
  function lessonRecap(inst) {
    var l = D335.LESSONS.filter(function (x) { return x.id === inst.lesson; })[0];
    if (!l) return '';
    var ex = l.body.filter(function (b) { return b.code; });
    if (!ex.length) return '';
    return '<details class="card"' + (inst.level === 1 ? ' open' : '') + '><summary><b>What you need for this</b> <span class="muted small">— examples from the lesson “' + esc(l.title) + '”</span></summary>' +
      ex.map(function (b) { return '<pre>' + esc(b.code) + '</pre>' + (b.inputs ? '<div class="muted small">Typed input: ' + esc(b.inputs.join(', ')) + '</div>' : '') + (b.note ? '<div class="muted small" style="margin-bottom:8px">' + esc(b.note) + '</div>' : ''); }).join('') + '</details>';
  }
  function resultsHtml(g, diag) {
    if (diag) return g.passed ? '<div class="okbox"><b>Correct.</b></div>' : '<div class="badbox"><b>Not quite.</b> That’s fine — the diagnostic is finding your starting point.</div>';
    var h = g.passed ? '<div class="okbox"><b>All ' + g.results.length + ' tests passed.</b> ' + (wb.independent ? 'Solved on your own — this counts toward mastery.' : 'Passed with help (assisted). Try a fresh one on your own next.') + '</div>' : '<div class="badbox"><b>' + g.results.filter(function (r) { return r.ok; }).length + ' of ' + g.results.length + ' tests passed.</b></div>';
    var bad = g.results.filter(function (r) { return !r.ok; })[0];
    if (bad) {
      h += '<div class="card" style="margin:8px 0"><b>Why it failed (test ' + (bad.idx + 1) + ')</b><ul class="why">' + bad.why.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
      if (bad.inputs && bad.inputs.length) h += '<div class="lbl">Test input</div><pre>' + esc(bad.inputs.join('\n')) + '</pre>';
      if (bad.argv && bad.argv.length) h += '<div class="lbl">Arguments</div><pre>' + esc(bad.argv.join(' ')) + '</pre>';
      h += '<div class="two"><div><div class="lbl">Expected output</div><pre class="out">' + esc(bad.expected) + '</pre></div><div><div class="lbl">Your output</div><pre class="' + (bad.err ? 'err' : 'out') + '">' + esc(bad.got) + '</pre></div></div></div>';
    }
    return h;
  }
  function hintsHtml() {
    var hs = wb.inst.hints || [], h = '<div class="card" style="margin-top:8px"><div class="row"><b style="flex:1">Hints</b>';
    if (wb.hints < hs.length && !wb.finished) h += '<button class="btn sm" data-act="hint">' + (wb.hints ? 'Next hint' : 'Get a hint') + ' (' + (wb.hints + 1) + '/' + hs.length + ')</button>';
    h += '</div>';
    if (!wb.hints) h += '<div class="muted small">Stuck? Hints go from a nudge to almost-the-answer. Using one makes this an assisted pass.</div>';
    for (var i = 0; i < wb.hints; i++) h += '<div class="note">' + (i + 1) + '. ' + esc(hs[i]) + '</div>';
    var canSol = wb.tries >= 2 || wb.hints >= hs.length;
    if (wb.solution) h += '<div class="lbl">Reference solution</div><pre>' + esc(wb.inst.solution) + '</pre><div class="muted small">Read it, close it, then retype it from memory in the editor and submit. Then do a fresh one.</div>';
    else if (canSol && !wb.finished) h += '<button class="btn sm" data-act="solution" style="margin-top:6px">Show the solution</button>';
    else if (!wb.finished) h += '<div class="muted small" style="margin-top:6px">The solution unlocks after 2 tries or all hints.</div>';
    return h + '</div>';
  }
  function readEditor() {
    var ed = $('#code'); if (ed) wb.code = ed.value;
    var ri = $('#runin'); if (ri) wb.input = ri.value;
    var ep = $('#errpick'); if (ep) wb.code = ep.value;
  }
  function needPython() {
    if (pyStatus === 'ready') return false;
    alert(pyStatus === 'failed' ? 'Python couldn’t load, so nothing was graded. Check your connection and refresh the page.' : 'Python is still loading — wait until the top bar says “Python ready”.');
    return true;
  }
  // For "Run with my input": an EOFError almost always means the Input box has too few lines.
  function runWhy(out, ranWith) {
    if (out.errType !== 'EOFError') return explainError(out);
    var n = (ranWith || []).length;
    return [n === 0
      ? 'Your program called input(), but the “Input for Run” box below is empty, so there was nothing to read. Type a value there (one line per input() call), then press Run again. Or press Submit to run the real tests, which supply their own input.'
      : 'Your program called input() more times than there are lines in the “Input for Run” box (' + n + ' line' + (n > 1 ? 's' : '') + '). Add one line per input() call, or check for an extra input().'];
  }
  function doRun() {
    if (needPython()) return;
    readEditor(); wb.busy = true; render();
    runner.run(wb.code, { inputs: lines(wb.input), files: (wb.inst.cases[0] || {}).files || {}, argv: (wb.inst.cases[0] || {}).argv || [], echo: true }).then(function (r) {
      wb.busy = false; wb.out = r; wb.ranWith = lines(wb.input); if (r.err && !r.timedOut && r.errType === 'EOFError') r.err = r.err + '';
      render();
    });
  }
  function doSubmit() {
    if (needPython()) return;
    readEditor();
    if (!String(wb.code).trim()) { alert(wb.inst.kind === 'errname' ? 'Choose an answer first.' : 'Write some code first.'); return; }
    wb.busy = true; wb.out = null; render();
    grader.grade(wb.inst, wb.code).then(function (g) {
      wb.busy = false; wb.graded = g;
      if (wb.mode === 'diag') {
        store.data.diag.answers[wb.ch.id] = g.passed ? 'ok' : 'wrong';
        store.record({ id: wb.ch.id, comp: wb.ch.comp, level: wb.ch.level, mode: 'diag', ok: g.passed, hints: 0, solution: false, tries: 1 });
        render(); return;
      }
      wb.tries++;
      if (!g.passed) {
        var bad = g.results.filter(function (r) { return !r.ok; })[0];
        wb.errs = wb.errs || [];
        wb.errs.push(bad.err ? String(bad.got).split(':')[0].trim() : 'Wrong output');
        wb.lastWhy = (bad.why && bad.why[0]) || '';
      }
      if (g.passed && !wb.finished) {
        wb.finished = true;
        var a = store.record({ id: wb.ch.id, comp: wb.ch.comp, level: wb.ch.level, mode: wb.mode, ok: true, hints: wb.hints, solution: wb.solution, tries: wb.tries, seed: wb.inst.seed, errs: (wb.errs || []).slice(0, 6), why: (wb.lastWhy || '').slice(0, 200) });
        wb.independent = a.independent; Mastery.afterAttempt(store, a);
      } else if (!g.passed && wb.tries === 3 && !wb.loggedFail) {
        wb.loggedFail = true; // count a struggle once so accuracy reflects it
        var f = store.record({ id: wb.ch.id, comp: wb.ch.comp, level: wb.ch.level, mode: wb.mode, ok: false, hints: wb.hints, solution: wb.solution, tries: wb.tries, seed: wb.inst.seed, errs: (wb.errs || []).slice(0, 6), why: (wb.lastWhy || '').slice(0, 200) });
        Mastery.afterAttempt(store, f);
      }
      render();
    });
  }

  // ---------------- Exam mode ----------------
  function buildExam(minutes) {
    var comps = D335.PATH.filter(Mastery.hasContent), qs = [], used = {};
    for (var i = 0; i < 15; i++) {
      var c = comps[i % comps.length];
      var ch = Mastery.pickChallenge(store, c, { minLevel: i % 3 === 2 ? 3 : 2, exclude: used }) || Mastery.pickChallenge(store, c, { minLevel: 2, exclude: used }) || Mastery.pickChallenge(store, c, { exclude: used });
      used[ch.id] = 1;
      var inst = D335.makeInstance(ch, seed());
      qs.push({ ch: ch, inst: inst, code: inst.starter || '', input: '', out: null, result: null });
    }
    qs.sort(function () { return Math.random() - 0.5; });
    return { running: true, coverage: comps.length, comps: comps, minutes: minutes, start: Date.now(), end: Date.now() + minutes * 60000, qs: qs, cur: 0, graded: false };
  }
  function examLeft() { return Math.max(0, Math.round((exam.end - Date.now()) / 1000)); }
  var examTick = null;
  function vExam() {
    var F = D335.EXAM_FACTS;
    if (!exam) {
      var cov = D335.PATH.filter(Mastery.hasContent).length;
      var h = '<h1>Exam mode</h1>' + (cov < 13 ? '<div class="warnbox"><b>Partial mock exam.</b> It covers only ' + cov + ' of the 13 competencies, so a good score here does NOT mean you’re ready for the real exam, and it isn’t counted in exam readiness.</div>' : '') + '<p class="sub">A timed mock exam: 15 original problems, no hints, hidden tests, exact output checking. You can run your code with your own input, like in PyCharm.</p>';
      h += '<div class="two"><div class="card"><b>Verified from the WGU course materials</b><ul>' + F.verified.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div><div class="card warnbox"><b>Simulated (our practice settings, not WGU’s)</b><ul>' + F.simulated.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div></div>';
      h += '<div class="card"><div class="lbl">Timer</div><div class="row">' + [60, 120, 240].map(function (m) { return '<button class="btn' + (store.data.settings.examMinutes === m ? ' pri' : '') + '" data-act="exam-min" data-m="' + m + '">' + m + ' minutes</button>'; }).join('') + '</div><div class="row" style="margin-top:14px"><button class="btn pri" data-act="exam-start">Start ' + (cov < 13 ? 'partial ' : '') + 'mock exam</button></div><div class="muted small" style="margin-top:8px">Covers the topics that have content so far (' + D335.PATH.filter(Mastery.hasContent).map(function (c) { return comp(c).name; }).join(', ') + '). More topics join as content is added.</div></div>';
      if (store.data.exams.length) {
        h += '<h2>Past mock exams</h2><div class="card"><table><tr><th>Date</th><th>Score</th><th>Coverage</th><th>Timer</th><th>Time used</th></tr>' + store.data.exams.slice().reverse().map(function (e) { return '<tr><td>' + new Date(e.at).toLocaleString() + '</td><td>' + e.score + ' / ' + e.total + '</td><td>' + (e.coverage === 13 ? 'Full' : 'Partial (' + (e.coverage || '?') + '/13)') + '</td><td>' + e.minutes + ' min</td><td>' + Math.round(e.usedSec / 60) + ' min</td></tr>'; }).join('') + '</table></div>';
      }
      return h;
    }
    if (exam.graded) return vExamResults();
    var q = exam.qs[exam.cur], left = examLeft();
    wb = { mode: 'exam', ch: q.ch, inst: q.inst, code: q.code, input: q.input, out: q.out, graded: null, busy: !!exam.busy, exampleHtml: q.exampleHtml };
    wb.q = q;
    var hh = '<div class="row"><h1 style="flex:1">' + (exam.coverage < 13 ? 'Partial mock exam <span class="tag">' + exam.coverage + ' of 13 topics</span>' : 'Mock exam') + '</h1><span class="timer' + (left < 300 ? ' low' : '') + '" id="timer">' + fmtTime(left) + '</span><button class="btn" data-act="exam-finish">Finish & grade</button></div>';
    hh += '<div class="qnav">' + exam.qs.map(function (x, i) { return '<button class="' + (i === exam.cur ? 'on ' : '') + (x.code.trim() && x.code !== x.inst.starter ? 'done' : '') + '" data-act="exam-q" data-i="' + i + '">' + (i + 1) + '</button>'; }).join('') + '</div>';
    hh += '<div class="card"><div class="row" style="margin-bottom:6px"><b style="flex:1">Question ' + (exam.cur + 1) + ' of 15 · ' + esc(q.inst.title) + '</b>' + (q.inst.kind === 'fix' ? '<span class="tag">Fix the bug</span>' : '') + '</div><div class="prompt">' + esc(q.inst.prompt) + '</div><div id="exbox">' + (q.exampleHtml || '') + '</div></div>';
    hh += '<div class="wb"><div><div class="lbl">Your code (main.py)</div><textarea class="code" id="code" spellcheck="false" autocomplete="off" autocapitalize="off">' + esc(q.code) + '</textarea><div class="row" style="margin-top:10px"><button class="btn" data-act="exam-run"' + (exam.busy ? ' disabled' : '') + '>Run with my input</button>' + (exam.cur > 0 ? '<button class="btn" data-act="exam-q" data-i="' + (exam.cur - 1) + '">← Previous</button>' : '') + (exam.cur < 14 ? '<button class="btn pri" data-act="exam-q" data-i="' + (exam.cur + 1) + '">Next →</button>' : '<button class="btn pri" data-act="exam-finish">Finish & grade</button>') + '</div><div class="lbl">Input for “Run”</div><textarea class="inp" id="runin" spellcheck="false" autocomplete="off" placeholder="One line per input() call">' + esc(q.input) + '</textarea></div><div>';
    if (q.out) hh += '<div class="lbl">Output</div><pre class="out">' + esc(q.out.out) + '</pre>' + (q.out.err ? '<pre class="err">' + esc(String(q.out.err).trim().split('\n').pop()) + '</pre>' + (q.out.errType === 'EOFError' ? '<div class="muted small">' + esc(runWhy(q.out, lines(q.input))[0]) + '</div>' : '') : '');
    else hh += '<div class="muted small">No hints in exam mode. Tests are hidden until you finish. Your output must match exactly.</div>';
    return hh + '</div></div>';
  }
  function fmtTime(s) { var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + ':' : '') + String(m).padStart(2, '0') + ':' + String(x).padStart(2, '0'); }
  function examSave() { if (!exam || exam.graded) return; var q = exam.qs[exam.cur], ed = $('#code'), ri = $('#runin'); if (ed) q.code = ed.value; if (ri) q.input = ri.value; }
  function examFinish(auto) {
    examSave();
    if (!auto && !confirm('Finish and grade the exam now?')) return;
    exam.running = false; exam.grading = true; clearInterval(examTick);
    app.innerHTML = '<div class="card">Grading 15 questions with real Python…</div>';
    var chain = Promise.resolve(), used = Math.round((Date.now() - exam.start) / 1000);
    exam.qs.forEach(function (q) {
      chain = chain.then(function () { return grader.grade(q.inst, q.code || '#'); }).then(function (g) { q.result = g; });
    });
    chain.then(function () {
      exam.graded = true; exam.grading = false;
      var byComp = {}, score = 0;
      exam.qs.forEach(function (q) {
        var ok = q.result.passed; if (ok) score++;
        byComp[q.ch.comp] = byComp[q.ch.comp] || [0, 0]; byComp[q.ch.comp][1]++; if (ok) byComp[q.ch.comp][0]++;
        var a = store.record({ id: q.ch.id, comp: q.ch.comp, level: q.ch.level, mode: 'exam', ok: ok, hints: 0, solution: false, tries: 1, seed: q.inst.seed });
        Mastery.afterAttempt(store, a);
      });
      store.data.exams.push({ at: Date.now(), minutes: exam.minutes, score: score, total: 15, usedSec: used, byComp: byComp, auto: !!auto, coverage: exam.coverage, comps: exam.comps });
      store.save(); render();
    });
  }
  function vExamResults() {
    var e = store.data.exams[store.data.exams.length - 1];
    var h = '<h1>' + (e.coverage < 13 ? 'Partial mock' : 'Mock') + ' exam results</h1>' + (e.coverage < 13 ? '<div class="warnbox">This mock covered only ' + e.coverage + ' of 13 competencies (' + e.comps.map(function (c) { return comp(c).name; }).join(', ') + '). It doesn’t count toward exam readiness.</div>' : '') + '<div class="card"><div class="big">' + e.score + ' / 15</div><div class="muted">' + (e.auto ? 'Time ran out. ' : '') + 'Time used: ' + Math.round(e.usedSec / 60) + ' of ' + e.minutes + ' minutes (simulated timer).</div></div>';
    h += '<div class="card"><table><tr><th>Topic</th><th>Correct</th></tr>' + Object.keys(e.byComp).map(function (c) { return '<tr><td>' + esc(comp(c).name) + '</td><td>' + e.byComp[c][0] + ' / ' + e.byComp[c][1] + '</td></tr>'; }).join('') + '</table></div><h2>Every question</h2>';
    exam.qs.forEach(function (q, i) {
      var g = q.result, bad = g.results.filter(function (r) { return !r.ok; })[0];
      h += '<details class="card"><summary><b>' + (g.passed ? '✓' : '✗') + ' Q' + (i + 1) + ': ' + esc(q.inst.title) + '</b> <span class="muted small">' + esc(comp(q.ch.comp).name) + '</span></summary><div class="prompt" style="margin-top:8px">' + esc(q.inst.prompt) + '</div><div class="lbl">Your code</div><pre>' + esc(q.code) + '</pre>';
      if (bad) h += '<ul class="why">' + bad.why.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul><div class="two"><div><div class="lbl">Expected</div><pre class="out">' + esc(bad.expected) + '</pre></div><div><div class="lbl">Yours</div><pre class="out">' + esc(bad.got) + '</pre></div></div><div class="lbl">A working solution</div><pre>' + esc(q.inst.solution) + '</pre>';
      h += '</details>';
    });
    return h + '<div class="row"><button class="btn pri" data-act="exam-reset">Done</button></div>';
  }

  // ---------------- Dashboard ----------------
  function vDash() {
    var st = Mastery.allStats(store), d = store.data, recs = Mastery.recommendations(store);
    var nd = d.attempts.filter(function (a) { return a.mode !== 'diag'; });
    var ind = nd.filter(function (a) { return a.independent; }).length, assisted = nd.filter(function (a) { return a.ok && !a.independent; }).length;
    var hintsUsed = nd.filter(function (a) { return a.hints; }).length, sols = nd.filter(function (a) { return a.solution; }).length;
    var revs = nd.filter(function (a) { return a.mode === 'review'; }), ret = revs.length ? revs.filter(function (a) { return a.independent; }).length / revs.length : null;
    var M = Mastery.measures(store);
    var h = '<h1>Progress & exam readiness</h1><p class="sub">Three separate measures. Topics that don’t have content yet count as zero — nothing is filled in for you.</p>';
    if (M.covered < M.total) h += '<div class="warnbox">Only ' + M.covered + ' of 13 competencies have lessons and problems so far. Exam readiness can’t go above ' + M.ceiling + '% until the rest are added and practiced.</div>';
    h += '<div class="grid">';
    h += '<div class="card" style="margin:0"><div class="muted small">1 · Curriculum completion</div><div class="big">' + pct(M.curCourse) + '</div><div class="small muted">of the whole course (lessons read + guided problems solved). ' + pct(M.curAvailable) + ' of the content available so far.</div></div>';
    h += '<div class="card" style="margin:0"><div class="muted small">2 · Personal mastery</div><div class="big">' + M.green + ' / 13</div><div class="small muted">competencies mastered by the strict rule. Average competency score ' + Math.round(M.masteryAvg) + '/100.</div></div>';
    h += '<div class="card" style="margin:0"><div class="muted small">3 · Exam readiness (estimate)</div><div class="big">' + M.readiness + '%</div><div class="small muted">' + (M.fullMock == null ? 'Based on mastery evidence across all 13 competencies. Full mock exams will be included once all topics are covered; partial mocks don’t count.' : 'Mastery evidence plus your latest full mock exam (' + pct(M.fullMock) + ').') + ' Not a prediction of your WGU score.</div></div>';
    h += '</div><div class="grid" style="margin-top:12px">';
    [['Independent accuracy', nd.length ? pct(ind / nd.length) : '—'], ['Retention checks passed', ret == null ? 'None yet' : pct(ret)], ['Hours studied', hrs(store.totalSeconds()) + ' h'], ['Mock exams', d.exams.length ? d.exams.slice(-3).map(function (e) { return e.score + '/15' + (e.coverage === 13 ? '' : '*'); }).join(', ') : 'None yet']].forEach(function (k) {
      h += '<div class="card" style="margin:0"><div class="muted small">' + k[0] + '</div><div class="big">' + k[1] + '</div></div>';
    });
    if (d.exams.some(function (e) { return e.coverage !== 13; })) h += '</div><div class="muted small">* partial mock (not all 13 competencies covered)';
    h += '</div><div class="card small muted">Attempts: ' + nd.length + ' · solved on your own: ' + ind + ' · solved with help: ' + assisted + ' · used hints: ' + hintsUsed + ' · viewed solution: ' + sols + '</div>';
    if (recs.length) h += '<h2>Recommended next actions</h2><div class="card"><ol style="margin:0;padding-left:20px">' + recs.map(function (r) { return '<li style="margin:4px 0">' + esc(r.text) + '</li>'; }).join('') + '</ol></div>';
    h += '<h2>Competencies</h2><div class="card" style="overflow-x:auto"><table><tr><th>Competency</th><th>Curriculum</th><th>Mastery score</th><th>Solo new problems</th><th>Level 3</th><th>Recent solo accuracy</th><th>Retention</th><th>Diagnostic</th></tr>';
    D335.PATH.forEach(function (c) {
      var s = st[c], has = Mastery.hasContent(c);
      h += '<tr><td>' + dotFor(s) + esc(comp(c).name) + (has ? '' : '<div class="muted small">content coming</div>') + '</td><td>' + (M.curriculum[c].available ? M.curriculum[c].done + '/' + M.curriculum[c].total : '—') + '</td><td>' + s.score + '</td><td>' + s.distinct + ' / 3</td><td>' + (s.l3 ? '✓' : '—') + '</td><td>' + (s.recent ? pct(s.indAcc) + ' <span class="muted small">(' + s.recent + ')</span>' : '—') + '</td><td>' + (s.retention ? '✓' : s.retRate != null ? pct(s.retRate) : '—') + '</td><td>' + (s.diag ? s.diag.right + '/' + s.diag.total : '—') + '</td></tr>';
    });
    h += '</table><div class="small muted" style="margin-top:8px"><span class="dot green"></span>mastered <span class="dot yellow" style="margin-left:10px"></span>in progress <span class="dot red" style="margin-left:10px"></span>needs work <span class="dot grey" style="margin-left:10px"></span>not started</div></div>';
    var L = store.legacySummary();
    h += '<h2>Earlier progress (kept as-is)</h2><div class="card">';
    if (!L.practice && !L.lab) h += '<div class="muted">No earlier Practice or Lab progress found in this browser. If you used the Claude version, export there and import here.</div>';
    if (L.practice) h += '<div>Classic Practice: ' + L.practice.cards + ' drills tracked' + (L.practice.weak.length ? ', weak spots: ' + esc(L.practice.weak.slice(0, 8).join(', ')) : '') + '. <a href="practice.html">Open classic Practice</a></div>';
    if (L.lab) h += '<div>Lab: ' + L.lab.passed + ' challenges passed. <a href="lab.html">Open the Lab</a></div>';
    h += '<div class="muted small" style="margin-top:6px">Earlier progress is shown for reference and doesn’t count toward mastery here — mastery needs fresh independent solves.</div></div>';
    var days = Object.keys(d.time).concat([dayKey()]).filter(function (k, i, a) { return a.indexOf(k) === i; }).sort().reverse().slice(0, 14);
    if (days.length) h += '<h2>Daily study reports</h2><div class="card row">' + days.map(function (k) { return '<button class="btn sm" data-act="report" data-day="' + k + '">' + k + '</button>'; }).join('') + '</div>';
    h += '<h2>Backup & settings</h2><div class="card"><div class="row"><button class="btn" data-act="export">Download progress file</button><label class="btn">Import progress file<input type="file" id="importf" accept=".json,application/json" hidden></label><button class="btn" data-act="backup">Undo last import (restore backup)</button></div><details style="margin-top:10px"><summary class="small">Paste progress instead (e.g. copied from the Claude version)</summary><textarea class="inp" id="pastejson" spellcheck="false" autocomplete="off" placeholder="Paste the copied progress text here"></textarea><div class="row" style="margin-top:6px"><button class="btn sm" data-act="paste-import">Import pasted progress</button></div></details><div class="muted small" style="margin-top:8px">The file includes this app, classic Practice and the Lab. Progress lives in this browser only, so download a file now and then.</div>';
    h += '<div class="row" style="margin-top:12px"><span class="muted small">Daily target</span><select id="daily">' + [60, 90, 120, 180, 240].map(function (m) { return '<option value="' + m + '"' + (d.settings.dailyMinutes === m ? ' selected' : '') + '>' + m + ' min</option>'; }).join('') + '</select><button class="btn sm" data-act="diag-redo">Retake diagnostic</button></div></div>';
    return h;
  }

  // ---------------- Daily study report ----------------
  function vReport() {
    var day = view.day || dayKey(), d = store.data, isToday = day === dayKey();
    var at = d.attempts.filter(function (a) { return dayKey(a.at) === day && a.mode !== 'diag'; });
    var lessons = D335.LESSONS.filter(function (l) { return d.lessons[l.id] && dayKey(d.lessons[l.id]) === day; });
    var sec = d.time[day] || 0;
    var h = '<h1>Study report · ' + day + '</h1><p class="sub">' + mins(sec) + ' active minutes' + (isToday ? ' so far' : '') + ' (target ' + d.settings.dailyMinutes + ').</p>';
    // What you learned
    var firstSolo = {};
    d.attempts.forEach(function (a) { if (a.independent && a.mode !== 'diag' && !firstSolo[a.comp]) firstSolo[a.comp] = a.at; });
    var newSolo = Object.keys(firstSolo).filter(function (c) { return dayKey(firstSolo[c]) === day; });
    h += '<h2>What you learned</h2><div class="card">';
    if (!lessons.length && !at.length) h += '<div class="muted">No lessons or problems recorded for this day.</div>';
    if (lessons.length) h += '<div><b>Lessons read:</b> ' + lessons.map(function (l) { return esc(l.title); }).join(', ') + '</div>';
    if (newSolo.length) h += '<div style="margin-top:6px"><b>First solo solve in:</b> ' + newSolo.map(function (c) { return esc(comp(c).name); }).join(', ') + '</div>';
    var byC = {};
    at.forEach(function (a) { var b = byC[a.comp] = byC[a.comp] || { solo: 0, help: 0, miss: 0, errs: {}, missed: [] }; if (a.independent) b.solo++; else if (a.ok) b.help++; else { b.miss++; var ch = D335.challengeById(a.id); if (ch) b.missed.push(ch.title); } (a.errs || []).forEach(function (e) { b.errs[e] = (b.errs[e] || 0) + 1; }); });
    if (at.length) {
      h += '<table style="margin-top:10px"><tr><th>Topic</th><th>Solved alone</th><th>Solved with help</th><th>Not solved</th></tr>' + Object.keys(byC).map(function (c) { var b = byC[c]; return '<tr><td>' + esc(comp(c).name) + '</td><td>' + b.solo + '</td><td>' + b.help + '</td><td>' + b.miss + '</td></tr>'; }).join('') + '</table>';
    }
    h += '</div>';
    // Where you struggled
    var struggles = Object.keys(byC).filter(function (c) { var b = byC[c]; return b.help + b.miss > 0; }).sort(function (a, b) { return (byC[b].help + byC[b].miss) - (byC[a].help + byC[a].miss); });
    var errTot = {}; at.forEach(function (a) { (a.errs || []).forEach(function (e) { errTot[e] = (errTot[e] || 0) + 1; }); });
    var errList = Object.keys(errTot).sort(function (a, b) { return errTot[b] - errTot[a]; });
    h += '<h2>Where you struggled</h2><div class="card">';
    if (!struggles.length && !errList.length) h += '<div class="muted">' + (at.length ? 'Nothing — every problem was solved on your own.' : 'No practice recorded.') + '</div>';
    struggles.forEach(function (c) { var b = byC[c]; h += '<div style="margin:4px 0"><b>' + esc(comp(c).name) + ':</b> ' + (b.help ? b.help + ' needed help' : '') + (b.help && b.miss ? ', ' : '') + (b.miss ? b.miss + ' not solved' : '') + (b.missed.length ? ' <span class="muted small">(' + esc(b.missed.slice(0, 4).join(', ')) + ')</span>' : '') + '</div>'; });
    if (errList.length) {
      h += '<div class="lbl">Most common reasons your submissions failed</div><ul class="why">' + errList.slice(0, 5).map(function (e) { return '<li><b>' + esc(e) + '</b> × ' + errTot[e] + (ERROR_PLAIN[e] ? ' — ' + esc(ERROR_PLAIN[e]) : e === 'Wrong output' ? ' — the program ran, but printed something different from what was asked. Compare spacing, capitals and punctuation line by line.' : '') + '</li>'; }).join('') + '</ul>';
    }
    h += '</div>';
    // Tomorrow
    var tomorrow = [], tEnd = new Date(); tEnd.setHours(24 + 23, 59, 59, 0);
    var due = Object.keys(d.reviews).filter(function (c) { return d.reviews[c].due <= tEnd.getTime(); });
    if (due.length) tomorrow.push('Retention check' + (due.length > 1 ? 's' : '') + ' first: ' + due.map(function (c) { return comp(c).name; }).join(', ') + '. Do them without hints.');
    struggles.slice(0, 2).forEach(function (c) {
      var b = byC[c], l = D335.lessonsFor(c)[0];
      tomorrow.push('Revisit ' + comp(c).name + ': ' + (b.miss ? 'reread the lesson' + (l ? ' (' + l.title + ')' : '') + ', then redo a guided problem, then try a new one alone.' : 'try 2 new problems with no hints to turn assisted passes into solo ones.'));
    });
    var st = Mastery.allStats(store), f = learnFocus(st);
    if (f && struggles.indexOf(f) < 0) tomorrow.push((st[f].started ? 'Keep building ' : 'Start ') + comp(f).name + (st[f].started && st[f].missing.length ? ': ' + st[f].missing[0] + '.' : ' with its first lesson.'));
    if (!d.diag || !d.diag.done) tomorrow.unshift('Finish the diagnostic so the plan matches what you already know.');
    if (sec < d.settings.dailyMinutes * 60 * 0.5 && isToday) tomorrow.push('Aim for the full ' + d.settings.dailyMinutes + ' minutes (four 45-minute sessions).');
    h += '<h2>What to study ' + (isToday ? 'tomorrow' : 'next') + '</h2><div class="card"><ol style="margin:0;padding-left:20px">' + tomorrow.map(function (x) { return '<li style="margin:4px 0">' + esc(x) + '</li>'; }).join('') + '</ol></div>';
    return h + '<div class="row"><button class="btn" data-go="today">Back to Today</button></div>';
  }

  // ---------------- events ----------------
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-go],[data-act]'); if (!t) return;
    if (t.dataset.go) { if (view.name === 'exam' && exam && exam.running) examSave(); return go(t.dataset.go); }
    var a = t.dataset.act;
    if (a === 'diag-start') startDiag();
    else if (a === 'diag-redo') { if (confirm('Retake the diagnostic? Your practice history stays.')) { store.data.diag = null; store.save(); startDiag(); } }
    else if (a === 'diag-skip') { store.data.diag.answers[wb.ch.id] = 'skip'; store.data.diag.idx++; store.save(); loadDiagItem(); if (!store.data.diag.done) render(); }
    else if (a === 'diag-next') { store.data.diag.idx++; store.save(); loadDiagItem(); if (!store.data.diag.done) render(); }
    else if (a === 'diag-stop') { if (confirm('Stop the diagnostic and count the remaining questions as not learned yet?')) finishDiag(true); }
    else if (a === 'sess') { var s = t.dataset.s; if (s === 'learn') { var f = learnFocus(); f ? go('learn') : go('mastery'); } else if (s === 'mixed') nextMastery('mixed'); else nextMastery(); }
    else if (a === 'learn-comp') go('learn');
    else if (a === 'report') go('report', { day: t.dataset.day || dayKey() });
    else if (a === 'lesson') { if (view.name === 'work' && wb) { readEditor(); wb.keep = true; } go('lesson', { lesson: t.dataset.l }); }
    else if (a === 'resume') { wb.keep = false; go('work'); }
    else if (a === 'lesson-done') { store.data.lessons[view.lesson] = Date.now(); store.save(); if (t.dataset.next) go('lesson', { lesson: t.dataset.next }); else if (wb && wb.keep && !wb.finished && wb.comp === t.dataset.guided) { wb.keep = false; go('work'); } else startProblem('learn', t.dataset.guided); }
    else if (a === 'guided') startProblem('learn', t.dataset.c);
    else if (a === 'ex-run' || a === 'chk' || a === 'chk-show') lessonAction(a, +t.dataset.k);
    else if (a === 'run') doRun();
    else if (a === 'submit') doSubmit();
    else if (a === 'hint') { readEditor(); wb.hints++; render(); }
    else if (a === 'solution') { readEditor(); wb.solution = true; render(); }
    else if (a === 'next') { if (wb.mode === 'learn') startProblem('learn', wb.comp); else if (wb.mode === 'mixed') nextMastery('mixed'); else nextMastery(); }
    else if (a === 'again') startProblem(wb.mode, wb.comp, { ch: wb.ch });
    else if (a === 'mastery-next') nextMastery();
    else if (a === 'mixed-next') nextMastery('mixed');
    else if (a === 'mastery-comp') startProblem('mastery', t.dataset.c);
    else if (a === 'exam-min') { store.data.settings.examMinutes = +t.dataset.m; store.save(); render(); }
    else if (a === 'exam-start') {
      if (needPython()) return;
      exam = buildExam(store.data.settings.examMinutes); clearInterval(examTick);
      examTick = setInterval(function () { if (!exam || !exam.running) return; var l = examLeft(), el = document.getElementById('timer'); if (el) { el.textContent = fmtTime(l); el.classList.toggle('low', l < 300); } if (l <= 0) examFinish(true); }, 1000);
      render();
    }
    else if (a === 'exam-q') { examSave(); exam.cur = +t.dataset.i; render(); }
    else if (a === 'exam-run') {
      examSave(); var q = exam.qs[exam.cur]; exam.busy = true; render();
      runner.run(q.code, { inputs: lines(q.input), files: (q.inst.cases[0] || {}).files || {}, argv: (q.inst.cases[0] || {}).argv || [], echo: true }).then(function (r) { exam.busy = false; q.out = r; if (exam.running) render(); });
    }
    else if (a === 'exam-finish') examFinish(false);
    else if (a === 'exam-reset') { exam = null; render(); }
    else if (a === 'export') {
      var blob = new Blob([store.exportJSON()], { type: 'application/json' }), u = URL.createObjectURL(blob), link = document.createElement('a');
      link.href = u; link.download = 'd335-progress-' + dayKey() + '.json'; document.body.appendChild(link); link.click(); link.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 1000);
    }
    else if (a === 'paste-import') {
      var txt = ($('#pastejson') || {}).value || '';
      try { var what2 = store.importJSON(txt.trim()); alert('Imported: ' + what2.join(', ') + '.'); render(); } catch (err) { alert('Import failed: ' + (err instanceof SyntaxError ? 'that text isn’t complete progress data — copy all of it and try again.' : err.message)); }
    }
    else if (a === 'backup') { if (confirm('Restore the automatic backup taken before your last import (or the start of today)?')) { alert(store.restoreBackup() ? 'Restored.' : 'No backup found.'); render(); } }
  });
  document.addEventListener('change', function (e) {
    if (e.target.id === 'importf' && e.target.files[0]) {
      var r = new FileReader();
      r.onload = function () { try { var what = store.importJSON(r.result); alert('Imported: ' + what.join(', ') + '.'); render(); } catch (err) { alert('Import failed: ' + err.message); } };
      r.readAsText(e.target.files[0]);
    }
    if (e.target.id === 'daily') { store.data.settings.dailyMinutes = +e.target.value; store.save(); paintStatus(); }
    if (e.target.id === 'errpick' && wb) wb.code = e.target.value;
  });
  // Editor keys: Tab indents, Enter keeps indentation (adds 4 after a colon), Ctrl/Cmd+Enter submits.
  document.addEventListener('keydown', function (e) {
    var ta = e.target; if (!ta || ta.id !== 'code') return;
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); if (view.name === 'exam') { examSave(); } else doSubmit(); return; }
    var v = ta.value, s = ta.selectionStart, en = ta.selectionEnd;
    if (e.key === 'Tab') {
      e.preventDefault();
      if (e.shiftKey) { var ls = v.lastIndexOf('\n', s - 1) + 1; if (v.substr(ls, 4) === '    ') { ta.value = v.slice(0, ls) + v.slice(ls + 4); ta.selectionStart = ta.selectionEnd = Math.max(ls, s - 4); } }
      else { ta.value = v.slice(0, s) + '    ' + v.slice(en); ta.selectionStart = ta.selectionEnd = s + 4; }
    } else if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      var lineStart = v.lastIndexOf('\n', s - 1) + 1, line = v.slice(lineStart, s), ind = (line.match(/^ */) || [''])[0];
      if (/:\s*$/.test(line)) ind += '    ';
      ta.value = v.slice(0, s) + '\n' + ind + v.slice(en); ta.selectionStart = ta.selectionEnd = s + 1 + ind.length;
    }
  });
  function lessonAction(a, k) {
    var l = D335.LESSONS.filter(function (x) { return x.id === view.lesson; })[0], b = l.body[k];
    if (needPython()) return;
    if (a === 'ex-run') {
      var o = document.getElementById('exo' + k); o.hidden = false; o.textContent = 'Running…';
      runner.run(b.code, { inputs: b.inputs || [], echo: true }).then(function (r) { o.textContent = r.out + (r.err ? '\n' + String(r.err).trim().split('\n').pop() : ''); });
      return;
    }
    var box = document.getElementById('chkr' + k), typed = document.getElementById('chk' + k).value;
    runner.run(b.check, {}).then(function (r) {
      if (a === 'chk-show') { box.innerHTML = '<div class="lbl">Real output</div><pre class="out">' + esc(r.out) + '</pre>'; return; }
      if (normOut(typed) === normOut(r.out)) box.innerHTML = '<div class="okbox"><b>Correct.</b></div>';
      else box.innerHTML = '<div class="badbox"><b>Not quite.</b><ul class="why">' + explainOutput(r.out, typed, []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
    });
  }
  window.addEventListener('beforeunload', function () { if (exam && exam.running) examSave(); if (view.name === 'work') leaveProblem(); });

  // First visit: go straight to the diagnostic prompt on Today.
  render();
  window.__accel = { store: store, runner: runner, go: go, get wb() { return wb; }, get exam() { return exam; } };
})();
