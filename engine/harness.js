// Python harness shared by the browser worker and the Node validator.
// run_user(code, inputs, files, argv, seed, echo) runs one program in a fresh
// sandbox folder with its own stdin, files and sys.argv, then cleans up.
var PY_HARNESS = String.raw`
import sys, io, os, traceback, linecache, shutil, random

_BASE_MODULES = set(sys.modules.keys())
_counter = [0]
os.makedirs('/sandbox', exist_ok=True)

def _line_of(e, tb):
    if isinstance(e, SyntaxError) and e.filename == 'main.py':
        return e.lineno
    frames = [f for f in tb.stack if f.filename == 'main.py']
    return frames[-1].lineno if frames else None

def run_user(code, inputs, files, argv, seed, echo):
    _counter[0] += 1
    base = '/sandbox/run%d' % _counter[0]
    os.makedirs(base, exist_ok=True)
    for name, content in dict(files or {}).items():
        path = os.path.join(base, name)
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, 'w', newline='') as fh:
            fh.write(content)
    old_cwd = os.getcwd()
    os.chdir(base)
    sys.path.insert(0, base)
    out = io.StringIO()
    it = iter(list(inputs or []))
    def _input(prompt=''):
        try:
            v = next(it)
        except StopIteration:
            raise EOFError('EOF when reading a line')
        if echo:
            out.write(str(prompt) + v + '\n')
        return v
    g = {'__name__': '__main__', 'input': _input}
    old_argv, old_stdout, old_stderr = sys.argv, sys.stdout, sys.stderr
    sys.argv = ['main.py'] + [str(a) for a in (argv or [])]
    sys.stdout = out
    sys.stderr = out
    random.seed(seed)
    err = None; err_type = None; err_line = None
    linecache.cache['main.py'] = (len(code), None, code.splitlines(True), 'main.py')
    try:
        exec(compile(code, 'main.py', 'exec'), g)
    except SystemExit as e:
        if e.code not in (None, 0):
            err = 'SystemExit: ' + str(e.code)
            err_type = 'SystemExit'
    except BaseException as e:
        tb = traceback.TracebackException.from_exception(e)
        frames = [f for f in tb.stack if f.filename == 'main.py']
        lines = []
        if frames:
            lines.append('Traceback (most recent call last):\n')
            lines.extend(traceback.StackSummary.from_list(frames).format())
        lines.extend(tb.format_exception_only())
        err = ''.join(lines)
        err_type = type(e).__name__
        err_line = _line_of(e, tb)
    finally:
        sys.stdout, sys.stderr, sys.argv = old_stdout, old_stderr, old_argv
    produced = {}
    for root, dirs, names in os.walk(base):
        for n in names:
            p = os.path.join(root, n)
            rel = os.path.relpath(p, base)
            try:
                with open(p, 'r', errors='replace') as fh:
                    produced[rel] = fh.read(200000)
            except Exception:
                produced[rel] = '<unreadable>'
    os.chdir(old_cwd)
    if base in sys.path:
        sys.path.remove(base)
    for m in list(sys.modules.keys()):
        if m not in _BASE_MODULES:
            mod = sys.modules.get(m)
            f = getattr(mod, '__file__', '') or ''
            if f.startswith('/sandbox') or f == '':
                if f.startswith('/sandbox'):
                    del sys.modules[m]
    shutil.rmtree(base, ignore_errors=True)
    return [out.getvalue(), err, err_type, err_line, produced]
`;
if (typeof module !== 'undefined') module.exports = { PY_HARNESS: PY_HARNESS };
