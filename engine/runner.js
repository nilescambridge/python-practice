// PyRunner: runs Python in a web worker with an enforceable timeout.
// A run that goes over the limit kills the worker and starts a fresh one.
(function (global) {
  function PyRunner(opts) {
    opts = opts || {};
    this.base = opts.base || 'engine/';
    this.timeoutMs = opts.timeoutMs || 6000;
    this.onStatus = opts.onStatus || function () {};
    this.ready = false;
    this.queue = Promise.resolve();
    this.seq = 0;
    this.start();
  }
  PyRunner.prototype.start = function () {
    var self = this;
    this.ready = false;
    this.onStatus('loading');
    this.readyPromise = new Promise(function (resolve) {
      try {
        self.worker = new Worker(self.base + 'worker.js');
      } catch (e) { self.onStatus('failed'); resolve(false); return; }
      self.pending = {};
      var t = setTimeout(function () { self.onStatus('failed'); resolve(false); }, 90000);
      self.worker.onmessage = function (e) {
        var d = e.data;
        if (d.type === 'ready') { clearTimeout(t); self.ready = true; self.onStatus('ready'); resolve(true); }
        else if (d.type === 'fail') { clearTimeout(t); self.onStatus('failed'); resolve(false); }
        else if (d.type === 'result' && self.pending[d.id]) { var p = self.pending[d.id]; delete self.pending[d.id]; clearTimeout(p.timer); p.resolve(d); }
      };
      self.worker.onerror = function () { if (!self.ready) { clearTimeout(t); self.onStatus('failed'); resolve(false); } };
    });
  };
  // run(code, {inputs, files, argv, seed, echo, timeoutMs}) -> {out, err, errType, errLine, files, timedOut}
  PyRunner.prototype.run = function (code, o) {
    var self = this;
    o = o || {};
    var job = this.queue.then(function () { return self.readyPromise; }).then(function (ok) {
      if (!ok) return { out: '', err: 'Python could not load. Check your internet connection and refresh.', errType: 'Loading', errLine: null, files: {} };
      return new Promise(function (resolve) {
        var id = ++self.seq;
        var timer = setTimeout(function () {
          if (!self.pending[id]) return;
          delete self.pending[id];
          try { self.worker.terminate(); } catch (e) {}
          resolve({ out: '', err: 'TimeoutError: your program ran longer than ' + Math.round((o.timeoutMs || self.timeoutMs) / 1000) + ' seconds and was stopped.', errType: 'TimeoutError', errLine: null, files: {}, timedOut: true });
          self.start();
        }, o.timeoutMs || self.timeoutMs);
        self.pending[id] = { resolve: resolve, timer: timer };
        self.worker.postMessage({ id: id, code: code, inputs: o.inputs || [], files: o.files || {}, argv: o.argv || [], seed: o.seed == null ? 0 : o.seed, echo: !!o.echo });
      });
    });
    this.queue = job.then(function () {}, function () {});
    return job;
  };
  global.PyRunner = PyRunner;
})(typeof window !== 'undefined' ? window : globalThis);
