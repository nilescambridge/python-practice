// Competency scoring, spaced retention reviews and "what to do next".
// A competency is GREEN (mastered) only when ALL of these are true:
//   - at least 3 different unfamiliar problems (level 2+) solved independently
//     (no hints, no solution, first time seeing that problem, within 2 submissions)
//   - at least one of them is level 3
//   - independent accuracy of 80%+ on the last 10 attempts (min 5 attempts)
//   - a retention check passed independently 3+ days after the first independent solve
// YELLOW = some real progress. RED = not started or struggling.
(function (g) {
  var DAY = 86400000, STEPS = [3, 7, 14, 30];

  function compStats(store, comp) {
    var d = store.data, at = d.attempts.filter(function (a) { return a.comp === comp && a.mode !== 'diag'; });
    var distinct = {}, l3 = false, firstInd = null;
    at.forEach(function (a) {
      if (a.independent && a.fresh && a.level >= 2) { distinct[a.id] = 1; if (a.level >= 3) l3 = true; }
      if (a.independent && firstInd == null) firstInd = a.at;
    });
    var last = at.slice(-10), indAcc = last.length ? last.filter(function (a) { return a.independent; }).length / last.length : 0;
    var retention = firstInd != null && at.some(function (a) { return a.mode === 'review' && a.independent && a.at - firstInd >= 3 * DAY; });
    var reviewAt = at.filter(function (a) { return a.mode === 'review'; });
    var retRate = reviewAt.length ? reviewAt.filter(function (a) { return a.independent; }).length / reviewAt.length : null;
    var nDistinct = Object.keys(distinct).length;
    var diag = d.diag && d.diag.results && d.diag.results[comp];
    var score = Math.round(Math.min(nDistinct / 3, 1) * 35 + (l3 ? 15 : 0) + (last.length >= 5 ? indAcc : indAcc * last.length / 5) * 30 + (retention ? 20 : 0));
    var green = nDistinct >= 3 && l3 && last.length >= 5 && indAcc >= 0.8 && retention;
    var status = green ? 'green' : (nDistinct >= 1 || (diag && diag.right === diag.total && diag.total > 0) || score >= 30) ? 'yellow' : 'red';
    var missing = [];
    if (nDistinct < 3) missing.push('solve ' + (3 - nDistinct) + ' more new level 2–3 problem' + (3 - nDistinct === 1 ? '' : 's') + ' on your own');
    if (!l3) missing.push('solve a level 3 problem on your own');
    if (last.length < 5) missing.push('do ' + (5 - last.length) + ' more attempts');
    else if (indAcc < 0.8) missing.push('get independent accuracy to 80% (now ' + Math.round(indAcc * 100) + '%)');
    if (!retention) missing.push(firstInd == null ? 'pass a retention check (unlocks 3 days after your first independent solve)' : 'pass the retention check (due ' + new Date(Math.max(firstInd + 3 * DAY, Date.now())).toLocaleDateString() + ')');
    return { comp: comp, attempts: at.length, distinct: nDistinct, l3: l3, indAcc: indAcc, recent: last.length, retention: retention, retRate: retRate,
      score: score, status: status, missing: missing, diag: diag || null, started: at.length > 0 };
  }

  // Schedules or advances a retention review after an attempt.
  function afterAttempt(store, a) {
    var r = store.data.reviews, cur = r[a.comp];
    if (a.mode === 'review') {
      if (!cur) return;
      if (a.independent) { cur.step = Math.min(cur.step + 1, STEPS.length - 1); cur.due = Date.now() + STEPS[cur.step] * DAY; }
      else { cur.step = 0; cur.due = Date.now() + DAY; }
    } else if (a.independent && !cur) {
      r[a.comp] = { step: 0, due: Date.now() + STEPS[0] * DAY };
    }
    store.save();
  }
  function dueReviews(store) {
    var now = Date.now(), r = store.data.reviews;
    return Object.keys(r).filter(function (c) { return r[c].due <= now; }).sort(function (a, b) { return r[a].due - r[b].due; });
  }
  function allStats(store) {
    var out = {}; D335.COMPETENCIES.forEach(function (c) { out[c.id] = compStats(store, c.id); }); return out;
  }
  function hasContent(comp) { return D335.CHALLENGES.some(function (c) { return c.comp === comp; }); }

  // The competency to focus on: first non-green one on the learning path (by diagnostic + progress).
  function focusComp(store, stats) {
    stats = stats || allStats(store);
    for (var i = 0; i < D335.PATH.length; i++) {
      var c = D335.PATH[i];
      if (stats[c].status !== 'green') return c;
    }
    return null;
  }

  // Picks an unseen-as-possible challenge for a competency, preferring a level.
  function pickChallenge(store, comp, opts) {
    opts = opts || {};
    var pool = D335.CHALLENGES.filter(function (c) { return c.comp === comp && (!opts.minLevel || c.level >= opts.minLevel) && (!opts.maxLevel || c.level <= opts.maxLevel); });
    if (!pool.length) return null;
    var seen = store.data.seen, exclude = opts.exclude || {};
    var unseen = pool.filter(function (c) { return !seen[c.id] && !exclude[c.id]; });
    var list = unseen.length ? unseen : pool.filter(function (c) { return !exclude[c.id]; });
    if (!list.length) list = pool;
    list.sort(function (a, b) { return (opts.prefer === 'hard' ? b.level - a.level : a.level - b.level) || ((seen[a.id] || 0) - (seen[b.id] || 0)); });
    var top = list.filter(function (c) { return c.level === list[0].level && (seen[c.id] || 0) === (seen[list[0].id] || 0); });
    return top[Math.floor(Math.random() * top.length)];
  }

  // Ordered recommended actions for the dashboard.
  function recommendations(store) {
    var st = allStats(store), d = store.data, recs = [];
    if (!d.diag || !d.diag.done) recs.push({ action: 'diag', text: 'Take the diagnostic (about 30–45 min) so the plan starts where you actually are.' });
    var due = dueReviews(store);
    if (due.length) recs.push({ action: 'mastery', text: 'Do your ' + due.length + ' retention check' + (due.length > 1 ? 's' : '') + ' (' + due.map(function (c) { return D335.compById(c).name; }).join(', ') + ').' });
    var f = focusComp(store, st);
    if (f) {
      var s = st[f], name = D335.compById(f).name;
      if (!hasContent(f)) recs.push({ action: 'none', text: name + ' is next. Its lessons and problems arrive in the next content update; meanwhile use the Lab challenges for it.' });
      else if (!s.started) recs.push({ action: 'learn', comp: f, text: 'Learn ' + name + ': read the lesson, then the guided problems.' });
      else recs.push({ action: 'mastery', comp: f, text: name + ': ' + s.missing[0] + '.' });
    }
    var weak = D335.PATH.filter(function (c) { return st[c].started && st[c].status === 'red'; });
    if (weak.length) recs.push({ action: 'learn', comp: weak[0], text: 'Rebuild ' + D335.compById(weak[0]).name + ' — recent attempts needed help.' });
    var ready = D335.PATH.filter(function (c) { return hasContent(c); }).every(function (c) { return st[c].status !== 'red'; });
    if (ready && d.attempts.length > 40) recs.push({ action: 'exam', text: 'Take a mock exam to test under time pressure.' });
    return recs;
  }

  // Three separate measures. None of them is inflated by topics that have no content yet.
  //  curriculum: how much of the course material you've worked through (lessons read + guided problems solved)
  //  mastery:    how many competencies meet the strict mastery rule (and the average score)
  //  readiness:  an exam-readiness estimate over ALL 13 competencies; uncovered topics count as 0,
  //              and only full-coverage mock exams can feed into it.
  function measures(store) {
    var st = allStats(store), d = store.data, N = D335.COMPETENCIES.length;
    var covered = D335.PATH.filter(hasContent);
    var solved = {}; d.attempts.forEach(function (a) { if (a.ok && a.mode !== 'diag') solved[a.id] = 1; });
    var cur = {};
    D335.PATH.forEach(function (c) {
      var ls = D335.lessonsFor(c), l1 = D335.CHALLENGES.filter(function (x) { return x.comp === c && x.level === 1; });
      var total = ls.length + l1.length, done = ls.filter(function (l) { return d.lessons[l.id]; }).length + l1.filter(function (x) { return solved[x.id]; }).length;
      cur[c] = { done: done, total: total, frac: total ? done / total : 0, available: total > 0 };
    });
    var curAvail = covered.length ? covered.reduce(function (s, c) { return s + cur[c].frac; }, 0) / covered.length : 0;
    var curCourse = D335.PATH.reduce(function (s, c) { return s + cur[c].frac; }, 0) / N;
    var green = D335.PATH.filter(function (c) { return st[c].status === 'green'; }).length;
    var masteryAvg = D335.PATH.reduce(function (s, c) { return s + st[c].score; }, 0) / N;
    var fullMocks = d.exams.filter(function (e) { return e.coverage === N; });
    var mock = fullMocks.length ? fullMocks[fullMocks.length - 1].score / fullMocks[fullMocks.length - 1].total : null;
    var readiness = mock == null ? masteryAvg : 0.6 * masteryAvg + 40 * mock;
    readiness = Math.min(readiness, covered.length / N * 100);
    return { stats: st, covered: covered.length, total: N, curriculum: cur, curAvailable: curAvail, curCourse: curCourse,
      green: green, masteryAvg: masteryAvg, readiness: Math.round(readiness), ceiling: Math.round(covered.length / N * 100), fullMock: mock,
      partialMocks: d.exams.length - fullMocks.length };
  }

  g.Mastery = { measures: measures, compStats: compStats, allStats: allStats, afterAttempt: afterAttempt, dueReviews: dueReviews, focusComp: focusComp,
    pickChallenge: pickChallenge, recommendations: recommendations, hasContent: hasContent, DAY: DAY };
})(typeof window !== 'undefined' ? window : globalThis);
