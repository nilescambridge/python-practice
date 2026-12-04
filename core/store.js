// Progress store for the D335 Accelerator (localStorage key py-accel-v1).
// The classic Practice (py-practice-v2) and Lab (py-lab-v1) keys are never changed or
// deleted here; they are only read for a summary and included in exports.
(function (g) {
  var KEY = 'py-accel-v1', BACKUP = 'py-accel-backup', LEGACY = ['py-practice-v2', 'py-lab-v1'];
  var MAX_ATTEMPTS = 4000;
  function ls() { try { return g.localStorage; } catch (e) { return null; } }
  function blank() {
    return { v: SCHEMA, created: Date.now(), diag: null, attempts: [], seen: {}, reviews: {}, time: {}, exams: [],
      lessons: {}, settings: { examMinutes: 120, dailyMinutes: 180 }, current: null };
  }
  // Schema upgrades run here, in order, so saved progress keeps working after every update.
  // Rule: only ever ADD fields or convert old ones; never drop saved data.
  var SCHEMA = 2;
  function migrate(d) {
    if (!d.v || d.v < 2) {             // v2: attempts may carry errs/why/abandoned; exams carry coverage
      (d.exams || []).forEach(function (e) { if (e.coverage == null) e.coverage = 5; });
      d.v = 2;
    }
    return d;
  }
  function dayKey(t) { var d = new Date(t || Date.now()); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }

  function Store() {
    var s = ls(), data = null, raw = null;
    try { raw = s && s.getItem(KEY); data = raw ? JSON.parse(raw) : null; }
    catch (e) {
      // Never overwrite unreadable progress: park it under its own key first, then fall back to the daily backup.
      data = null;
      try { s.setItem(KEY + '-unreadable-' + Date.now(), raw); var b = JSON.parse(s.getItem(BACKUP) || 'null'); if (b && b.data) data = b.data; } catch (e2) {}
    }
    this.data = migrate(Object.assign(blank(), data || {}));
    this.data.settings = Object.assign(blank().settings, this.data.settings || {});
    this.isNew = !data;
    this.lastBackupDay = null;
  }
  Store.prototype.save = function () {
    var s = ls(); if (!s) return;
    try {
      s.setItem(KEY, JSON.stringify(this.data));
      var today = dayKey();
      if (this.lastBackupDay !== today) { s.setItem(BACKUP, JSON.stringify({ at: Date.now(), data: this.data })); this.lastBackupDay = today; }
    } catch (e) {}
  };
  // attempt: {id, comp, level, mode, ok, hints, solution, tries, seed}
  Store.prototype.record = function (a) {
    var d = this.data, firstTime = !d.seen[a.id];
    a.at = Date.now();
    a.fresh = firstTime;                       // first time ever seeing this problem
    a.independent = !!a.ok && !a.hints && !a.solution && (a.tries || 1) <= 2;
    d.attempts.push(a);
    if (d.attempts.length > MAX_ATTEMPTS) d.attempts.splice(0, d.attempts.length - MAX_ATTEMPTS);
    d.seen[a.id] = (d.seen[a.id] || 0) + 1;
    this.save();
    return a;
  };
  Store.prototype.addTime = function (sec) {
    var k = dayKey(); this.data.time[k] = (this.data.time[k] || 0) + sec; this.save();
  };
  Store.prototype.todaySeconds = function () { return this.data.time[dayKey()] || 0; };
  Store.prototype.totalSeconds = function () { var t = 0, m = this.data.time; for (var k in m) t += m[k]; return t; };

  // ---------- legacy (classic Practice + Lab) ----------
  Store.prototype.legacy = function () {
    var s = ls(), out = {};
    LEGACY.forEach(function (k) { try { out[k] = s ? JSON.parse(s.getItem(k) || 'null') : null; } catch (e) { out[k] = null; } });
    return out;
  };
  Store.prototype.legacySummary = function () {
    var L = this.legacy(), p = L['py-practice-v2'], lab = L['py-lab-v1'], sum = { practice: null, lab: null };
    if (p) {
      var cards = p.cards ? Object.keys(p.cards).length : 0;
      var weak = p.weak ? Object.keys(p.weak).filter(function (k) { return p.weak[k] > 0; }) : [];
      sum.practice = { cards: cards, weak: weak, streak: p.streak || 0, day: p.day || null };
    }
    if (lab) sum.lab = { passed: lab.passed ? Object.keys(lab.passed).filter(function (k) { return lab.passed[k]; }).length : 0 };
    return sum;
  };

  // ---------- export / import ----------
  Store.prototype.exportJSON = function () {
    return JSON.stringify({ app: 'd335-accelerator', version: 1, exportedAt: new Date().toISOString(), accel: this.data, legacy: this.legacy() }, null, 1);
  };
  // Accepts an Accelerator export, or a classic Practice export (from GitHub or the Claude canvas).
  // Returns a short description of what was restored.
  Store.prototype.importJSON = function (text) {
    var obj = JSON.parse(text), s = ls(), done = [];
    if (!s) throw new Error('Browser storage is unavailable.');
    s.setItem(BACKUP, JSON.stringify({ at: Date.now(), data: this.data, beforeImport: true }));
    var prev = {}; LEGACY.forEach(function (k) { prev[k] = s.getItem(k); });
    s.setItem('py-legacy-backup', JSON.stringify({ at: Date.now(), keys: prev }));   // earlier classic/Lab data, in case an import replaces it
    if (obj && obj.app === 'd335-accelerator') {
      if (obj.accel) { this.data = migrate(Object.assign(blank(), obj.accel)); this.save(); done.push('Accelerator progress'); }
      if (obj.legacy) LEGACY.forEach(function (k) { if (obj.legacy[k]) { s.setItem(k, JSON.stringify(obj.legacy[k])); done.push(k === 'py-lab-v1' ? 'Lab progress' : 'classic Practice progress'); } });
    } else if (obj && (obj.app === 'python-practice' || obj.prog || obj.cards)) {
      var p = obj.app === 'python-practice' ? obj.data : obj;
      s.setItem('py-practice-v2', JSON.stringify(p)); done.push('classic Practice progress');
    } else if (obj && obj.passed && obj.code) {
      s.setItem('py-lab-v1', JSON.stringify(obj)); done.push('Lab progress');
    } else throw new Error('That file isn’t a progress export from this site.');
    return done;
  };
  Store.prototype.restoreBackup = function () {
    var s = ls(), b = s && JSON.parse(s.getItem(BACKUP) || 'null');
    if (!b) return false; this.data = migrate(Object.assign(blank(), b.data)); this.save(); return true;
  };
  Store.prototype.reset = function () { var s = ls(); if (s) s.setItem(BACKUP, JSON.stringify({ at: Date.now(), data: this.data, beforeReset: true })); this.data = blank(); this.save(); };

  g.AccelStore = Store; g.dayKey = dayKey;
})(typeof window !== 'undefined' ? window : globalThis);
