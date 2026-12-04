// Grading: runs the reference solution and the learner's code on the same
// test cases, compares exact output (and files), and explains failures in plain English.
(function (g) {
  function norm(t) {
    var a = String(t == null ? '' : t).replace(/\r/g, '').split('\n').map(function (l) { return l.replace(/[ \t]+$/, ''); });
    while (a.length && a[a.length - 1] === '') a.pop();
    return a.join('\n');
  }
  function sameFiles(exp, got, names) {
    for (var i = 0; i < names.length; i++) { if (norm(exp[names[i]]) !== norm(got[names[i]])) return names[i]; }
    return null;
  }

  var ERR = {
    SyntaxError: 'Python couldn’t read one of your lines, so nothing ran. Look for a missing quote, bracket or colon, or = where you meant ==.',
    IndentationError: 'The spaces at the start of a line are off. Lines inside an if, loop or function need 4 more spaces than the line above, and lines in the same block must line up exactly.',
    TabError: 'You mixed tabs and spaces for indentation. Use 4 spaces everywhere.',
    NameError: 'You used a name Python doesn’t know yet. It’s usually a typo, a capital letter, text missing its quotes, or a variable used before the line that creates it.',
    TypeError: 'You combined values whose types don’t fit together, like text + a number. input() always gives you text, so convert it with int() or float() before doing math, and use str() or an f-string when joining text and numbers.',
    ValueError: 'A conversion got a value it can’t handle, like int("3.5") or int("hello"). Use float() for decimals, and check what the input looks like.',
    IndexError: 'You asked for a position that doesn’t exist. Positions start at 0, and the last one is len(x) - 1.',
    KeyError: 'You looked up a dictionary key that isn’t there. Check the spelling and quotes, or use .get() with a default.',
    ZeroDivisionError: 'Something was divided by 0.',
    AttributeError: 'You called a method that doesn’t exist on that kind of value. Check spelling and capitals, and that the value is the type you think it is.',
    ModuleNotFoundError: 'Python can’t find what you imported. Check the spelling after import. Module names are lowercase.',
    EOFError: 'Your program asked for more input() than the test provides. You may have an extra input() call, or one inside a loop that never stops.',
    FileNotFoundError: 'The program tried to open a file that isn’t there. Check the exact filename, including capitals and the extension.',
    TimeoutError: 'Your program ran too long and was stopped. That usually means a loop that never ends: check that the loop’s condition eventually becomes False.',
    UnboundLocalError: 'Inside a function you used a variable before giving it a value in that function.',
    RecursionError: 'A function kept calling itself without stopping.'
  };

  function explainError(r) {
    var t = r.errType || 'Error', msg = String(r.err || '').trim().split('\n').pop(), out = [];
    out.push(t + (r.errLine ? ' on line ' + r.errLine : '') + ': ' + (ERR[t] || 'Your program stopped with an error. Read the last line of the error message first.'));
    var m;
    if ((m = /name '([^']+)' is not defined/.exec(msg))) out.push('Python doesn’t know “' + m[1] + '”. Check that you spelled it exactly the same where you created it, or put quotes around it if it’s meant to be text.');
    if (/can only concatenate str \(not "(int|float)"\) to str/.test(msg)) out.push('You used + to join text with a number. Wrap the number in str(), or use an f-string like f"Total: {total}".');
    if ((m = /unsupported operand type\(s\) for ([^:]+): '(\w+)' and '(\w+)'/.exec(msg))) out.push('You tried ' + m[1].trim() + ' with a ' + m[2] + ' and a ' + m[3] + '. If one of them came from input(), it’s text: convert it with int() or float() first.');
    if ((m = /invalid literal for int\(\) with base 10: '([^']*)'/.exec(msg))) out.push('int() can’t turn “' + m[1] + '” into a whole number.' + (/\./.test(m[1]) ? ' It has a decimal point, so use float().' : ''));
    if (/could not convert string to float/.test(msg)) out.push('float() was given text that isn’t a number.');
    if (/expected ':'/.test(msg)) out.push('A line that starts a block (if, elif, else, for, while, def, try, except) must end with a colon.');
    if (/unterminated string literal|EOL while scanning/.test(msg)) out.push('A quote opens but never closes on that line.');
    if (/was never closed/.test(msg)) out.push('A bracket or parenthesis opens but never closes.');
    if (/unexpected indent/.test(msg)) out.push('That line is indented but shouldn’t be. Remove the spaces at its start.');
    if (/expected an indented block/.test(msg)) out.push('The line after a colon must be indented 4 spaces.');
    if (/'str' object is not callable/.test(msg)) out.push('You may have used a built-in name like str or input as a variable name. Rename that variable.');
    if (/takes \d+ positional argument/.test(msg) || /missing \d+ required positional argument/.test(msg)) out.push('A function was called with the wrong number of arguments. Compare the def line with how it’s called.');
    return out;
  }

  function numish(s) { return /^-?\d+(\.\d+)?$/.test(s.trim()); }
  function explainOutput(expected, got, stdin) {
    var e = norm(expected).split('\n'), o = norm(got).split('\n'), out = [];
    if (norm(got) === '') { out.push('Your program didn’t print anything. Make sure the result is inside print().'); return out; }
    var i = 0; while (i < e.length && i < o.length && e[i] === o[i]) i++;
    if (i < e.length && i < o.length) {
      var a = e[i], b = o[i];
      out.push('Line ' + (i + 1) + ' of the output is different. Expected “' + a + '” but you printed “' + b + '”.');
      if (a.toLowerCase() === b.toLowerCase()) out.push('Only the capital letters differ. Output has to match exactly, including capitals.');
      else if (a.replace(/\s+/g, '') === b.replace(/\s+/g, '')) out.push('Only the spaces differ. Check spaces around punctuation. print(a, b) adds a space between items, and + doesn’t.');
      else if (numish(a) && numish(b) && Number(a) === Number(b)) out.push('Same number, different format (like 7 vs 7.0, or 3.5 vs 3.50). Check int() vs float(), round(), or :.2f formatting.');
      else if (numish(a) && numish(b)) out.push('The number is wrong, so check the math. Remember multiply/divide happen before add/subtract, and / always gives a decimal.');
      else if (b.indexOf(a) >= 0) out.push('Your line has extra text around the expected answer.');
      else if (a.indexOf(b) >= 0) out.push('Your line is missing part of the expected text.');
      else if (stdin && stdin.some(function (s) { return b.indexOf(s) === 0 && s; }) && b !== a) out.push('It looks like you printed the input as-is. Check the calculation or formatting step.');
    } else if (o.length > e.length) {
      out.push('You printed ' + (o.length - e.length) + ' extra line' + (o.length - e.length > 1 ? 's' : '') + ' (starting with “' + o[e.length] + '”). Remove extra print() calls. In these tests the question text inside input("...") is not shown, so don’t print questions with print().');
    } else {
      out.push('Your output stops early. The next expected line is “' + e[o.length] + '”.');
    }
    return out;
  }

  function Grader(runner) { this.runner = runner; this.cache = {}; }
  // cases: [{inputs, files, argv, seed, append, checkFiles}]
  Grader.prototype.expected = function (key, code, c) {
    var k = key + '|' + JSON.stringify(c), self = this;
    if (this.cache[k]) return Promise.resolve(this.cache[k]);
    return this.runner.run(code + (c.append ? '\n' + c.append + '\n' : ''), c).then(function (r) { self.cache[k] = r; return r; });
  };
  // Grades a challenge instance. kind: write | fix | predict | errname
  Grader.prototype.grade = function (inst, answer) {
    var self = this, results = [];
    var chain = Promise.resolve();
    inst.cases.forEach(function (c, idx) {
      chain = chain.then(function () { return self.expected(inst.key, inst.solution, c); }).then(function (exp) {
        if (inst.kind === 'predict') {
          var okp = norm(answer) === norm(exp.out);
          results.push({ idx: idx, ok: okp, expected: exp.out, got: answer, why: okp ? [] : explainOutput(exp.out, answer, []) });
          return;
        }
        if (inst.kind === 'errname') {
          var okn = String(answer).trim() === String(exp.errType || 'No error');
          results.push({ idx: idx, ok: okn, expected: exp.errType || 'No error', got: answer, why: okn ? [] : ['This code raises ' + (exp.errType || 'no error') + '. ' + (ERR[exp.errType] || '')] });
          return;
        }
        return self.runner.run(answer + (c.append ? '\n' + c.append + '\n' : ''), c).then(function (got) {
          var ok = !got.err && norm(got.out) === norm(exp.out), why = [];
          var badFile = null;
          if (ok && c.checkFiles && c.checkFiles.length) { badFile = sameFiles(exp.files, got.files, c.checkFiles); if (badFile) ok = false; }
          if (!ok) {
            if (got.err) why = explainError(got);
            else if (badFile) why = ['Your printed output matched, but the file “' + badFile + '” doesn’t contain what it should. Check what you write to it, including newlines (\\n).'];
            else why = explainOutput(exp.out, got.out, c.inputs || []);
          }
          results.push({ idx: idx, ok: ok, expected: exp.out, got: got.err ? String(got.err).trim().split('\n').pop() : got.out, err: !!got.err, why: why, inputs: c.inputs || [], files: c.files || {}, argv: c.argv || [] });
        });
      });
    });
    return chain.then(function () { return { passed: results.every(function (r) { return r.ok; }), results: results }; });
  };
  g.Grader = Grader; g.normOut = norm; g.explainError = explainError; g.explainOutput = explainOutput; g.ERROR_PLAIN = ERR;
})(typeof window !== 'undefined' ? window : globalThis);
