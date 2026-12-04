// Web worker: loads Pyodide once and runs one program per message.
// The page kills and restarts this worker if a run takes too long.
var PYODIDE_URL = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
importScripts(PYODIDE_URL + 'pyodide.js', 'harness.js');
var py = null;
loadPyodide({ indexURL: PYODIDE_URL }).then(function (p) {
  py = p;
  py.runPython(PY_HARNESS);
  postMessage({ type: 'ready' });
}).catch(function (e) { postMessage({ type: 'fail', msg: String(e) }); });

onmessage = function (e) {
  var d = e.data;
  if (!py) { postMessage({ type: 'result', id: d.id, out: '', err: 'Python is still loading.', errType: 'Loading', errLine: null, files: {} }); return; }
  try {
    var fn = py.globals.get('run_user');
    var r = fn(d.code, py.toPy(d.inputs || []), py.toPy(d.files || {}), py.toPy(d.argv || []), d.seed == null ? 0 : d.seed, !!d.echo);
    var a = r.toJs({ dict_converter: Object.fromEntries });
    r.destroy();
    postMessage({ type: 'result', id: d.id, out: a[0], err: a[1] == null ? null : a[1], errType: a[2] == null ? null : a[2], errLine: a[3] == null ? null : a[3], files: a[4] || {} });
  } catch (x) {
    postMessage({ type: 'result', id: d.id, out: '', err: String(x), errType: 'InternalError', errLine: null, files: {} });
  }
};
