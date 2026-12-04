// Loops: lessons + challenges. Level 1 = guided, 2 = independent, 3 = exam-style.
(function () {
  var J = JSON.stringify;
  function C(o) { o.comp = 'loops'; D335.CHALLENGES.push(o); }
  function many(r, n, fn) { var a = []; for (var i = 0; i < n; i++) a.push(fn(i)); return a; }
  function S(n) { return String(n); }

  D335.LESSONS.push(
    { id: 'L-loop-1', comp: 'loops', title: 'for loops and range()', body: [
      { p: 'A loop repeats a block of code. A for loop runs its block once for each item in a sequence. The variable after for takes the next item each time around.' },
      { code: 'for name in ["Ada", "Bo", "Cy"]:\n    print("Hi", name)', note: 'The block runs 3 times. name is "Ada", then "Bo", then "Cy".' },
      { p: 'range() makes a sequence of numbers. range(5) is 0, 1, 2, 3, 4 — it starts at 0 and STOPS BEFORE 5. range(1, 6) is 1 to 5. range(0, 10, 2) counts by 2.' },
      { code: 'for i in range(1, 6):\n    print(i)', note: 'The end number (6) is never included. To count 1 to n, use range(1, n + 1).' },
      { code: 'for i in range(10, 0, -3):\n    print(i)', note: 'A negative step counts down: 10, 7, 4, 1.' },
      { p: 'A for loop can also walk through a string, one character at a time.' },
      { code: 'for ch in "cat":\n    print(ch.upper())' },
      { wrong: 'for i in range(1, 5):\n    print(i)   # wanted 1 to 5', right: 'for i in range(1, 6):\n    print(i)', why: 'range stops before the end number. This is the #1 loop mistake (an "off-by-one" error).' },
      { wrong: 'for i in range(3)\n    print(i)', right: 'for i in range(3):\n    print(i)', why: 'The for line needs a colon, and the body must be indented.' },
      { check: 'for i in range(2, 9, 3):\n    print(i)' }
    ] },
    { id: 'L-loop-2', comp: 'loops', title: 'while loops', body: [
      { p: 'A while loop repeats as long as its condition is True. Use it when you don’t know in advance how many times to repeat — for example, “keep asking until the user types 0”.' },
      { code: 'n = 3\nwhile n > 0:\n    print(n)\n    n = n - 1\nprint("Liftoff!")', note: 'Each pass checks n > 0 first. Something inside the loop must change n, or it would loop forever.' },
      { code: 'total = 0\nnum = int(input())\nwhile num != 0:\n    total += num\n    num = int(input())\nprint("Total:", total)', inputs: ['4', '6', '0'], note: 'This is a “sentinel” loop: 0 means stop. It reads once before the loop and again at the END of the loop body.' },
      { p: 'total += num is short for total = total + num. There’s also -=, *= and /=.' },
      { wrong: 'n = 3\nwhile n > 0:\n    print(n)', right: 'n = 3\nwhile n > 0:\n    print(n)\n    n -= 1', why: 'Nothing changes n, so n > 0 stays True forever (an infinite loop). Here the page would stop it after a few seconds.' },
      { check: 'x = 1\nwhile x < 20:\n    x = x * 3\nprint(x)' }
    ] },
    { id: 'L-loop-3', comp: 'loops', title: 'Counters and accumulators', body: [
      { p: 'Most loop problems follow one pattern: set something up BEFORE the loop, update it INSIDE the loop, use it AFTER the loop.' },
      { code: 'total = 0\nfor n in [4, 8, 15]:\n    total += n\nprint(total)', note: 'An accumulator starts at 0 and adds each value.' },
      { code: 'count = 0\nfor ch in "banana":\n    if ch == "a":\n        count += 1\nprint(count)', note: 'A counter adds 1 only when a condition is True.' },
      { code: 'biggest = None\nfor n in [7, 3, 12, 5]:\n    if biggest is None or n > biggest:\n        biggest = n\nprint(biggest)', note: 'Tracking the biggest so far. Start with None (or the first item) — not 0, which breaks for negative numbers.' },
      { code: 'word = "stop"\nrev = ""\nfor ch in word:\n    rev = ch + rev\nprint(rev)', note: 'Strings can be built up in a loop too.' },
      { code: 'product = 1\nfor n in [2, 3, 4]:\n    product *= n\nprint(product)', note: 'For multiplying, start at 1 (not 0) and use *=.' },
      { code: 'line = ""\nfor n in range(1, 4):\n    if line != "":\n        line += ", "\n    line += str(n)\nprint(line)', note: 'Building a line of text with separators BETWEEN items: add the separator only when the line isn’t empty.' },
      { wrong: 'for n in [1, 2, 3]:\n    total = 0\n    total += n\nprint(total)', right: 'total = 0\nfor n in [1, 2, 3]:\n    total += n\nprint(total)', why: 'Setting total = 0 INSIDE the loop resets it every pass, so it only remembers the last number.' },
      { check: 'total = 0\nfor i in range(1, 5):\n    total += i\nprint(total)' }
    ] },
    { id: 'L-loop-4', comp: 'loops', title: 'break, continue and nested loops', body: [
      { p: 'break stops the loop right away. continue skips the rest of this pass and jumps to the next one.' },
      { code: 'for n in [3, 8, -1, 5]:\n    if n < 0:\n        break\n    print(n)', note: 'Stops at -1; 5 is never reached.' },
      { code: 'for n in range(1, 7):\n    if n % 2 == 0:\n        continue\n    print(n)', note: 'Even numbers are skipped.' },
      { p: 'A flag is a True/False variable that remembers whether something happened inside a loop.' },
      { code: 'found = False\nfor n in [4, 9, 12]:\n    if n > 10:\n        found = True\n        break\nif found:\n    print("Found a big one")\nelse:\n    print("None over 10")' },
      { p: 'A loop inside a loop is a nested loop. The inner loop runs completely for EACH pass of the outer loop. This is how you print grids and tables.' },
      { code: 'for row in range(1, 4):\n    line = ""\n    for col in range(row):\n        line += "*"\n    print(line)', note: 'Row 1 gets 1 star, row 2 gets 2, row 3 gets 3.' },
      { p: 'print(x, end="") prints without moving to a new line — handy inside nested loops.' },
      { code: 'for r in range(1, 4):\n    for c in range(1, 4):\n        print(r * c, end=" ")\n    print()' },
      { check: 'for a in range(2):\n    for b in range(3):\n        print(a, b)' }
    ] }
  );

  // ---------- Level 1: guided ----------
  C({ id: 'loop-count', level: 1, kind: 'write', title: 'Count up', lesson: 'L-loop-1',
    gen: function () { return {}; },
    prompt: function () { return 'Read a whole number n. Print the numbers 1 to n, one per line. Use a for loop with range().'; },
    starter: function () { return 'n = int(input())\n'; },
    solution: function () { return 'n = int(input())\nfor i in range(1, n + 1):\n    print(i)'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: [S(r.int(1, 9))] }; }); },
    hints: ['A for loop with range() gives you the numbers.', 'range stops BEFORE its end number, so the end must be n + 1.', 'for i in range(1, n + 1):\n    print(i)'] });
  C({ id: 'loop-repeat', level: 1, kind: 'write', title: 'Repeat a word', lesson: 'L-loop-1',
    gen: function (r) { return { pre: r.pick(['>> ', '* ', '- ']) }; },
    prompt: function (p) { return 'Read a word, then a whole number n. Print the word n times, one per line, each starting with "' + p.pre + '".'; },
    starter: function () { return ''; },
    solution: function (p) { return 'word = input()\nn = int(input())\nfor i in range(n):\n    print(' + J(p.pre) + ' + word)'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: [r.word(), S(r.int(1, 5))] }; }); },
    hints: ['range(n) repeats something n times.', 'Inside the loop, print the prefix joined to the word with +.', 'for i in range(n):\n    print("PREFIX" + word)'] });
  C({ id: 'loop-sum', level: 1, kind: 'write', title: 'Sum 1 to n', lesson: 'L-loop-3',
    gen: function () { return {}; },
    prompt: function () { return 'Read a whole number n. Use a loop to add up 1 + 2 + … + n and print the total. (Don’t use sum() or a formula.)'; },
    starter: function () { return 'n = int(input())\ntotal = 0\n'; },
    solution: function () { return 'n = int(input())\ntotal = 0\nfor i in range(1, n + 1):\n    total += i\nprint(total)'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: [S(r.int(1, 40))] }; }); },
    hints: ['Set up total before the loop (done), add inside, print after.', 'Loop over range(1, n + 1) and do total += i.', 'for i in range(1, n + 1):\n    total += i\nprint(total)'] });
  C({ id: 'loop-countdown', level: 1, kind: 'write', title: 'Countdown with while', lesson: 'L-loop-2',
    gen: function (r) { return { end: r.pick(['Go!', 'Liftoff!', 'Done!']) }; },
    prompt: function (p) { return 'Read a whole number n. Using a while loop, print n down to 1 (one per line), then print ' + p.end; },
    starter: function () { return 'n = int(input())\n'; },
    solution: function (p) { return 'n = int(input())\nwhile n > 0:\n    print(n)\n    n -= 1\nprint(' + J(p.end) + ')'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: [S(r.int(1, 8))] }; }); },
    hints: ['The loop should keep going while n is above 0.', 'Inside: print n, then make it 1 smaller (n -= 1). The final print goes AFTER the loop (not indented).', 'while n > 0:\n    print(n)\n    n -= 1'] });
  C({ id: 'loop-fix-range', level: 1, kind: 'fix', title: 'Fix the off-by-one', lesson: 'L-loop-1',
    gen: function (r) { return { step: r.pick([2, 3, 5]) }; },
    prompt: function (p) { return 'This should read n and print every multiple of ' + p.step + ' from ' + p.step + ' up to and INCLUDING n×' + p.step + '. It stops one short. Fix it.'; },
    starter: function (p) { return 'n = int(input())\nfor i in range(1, n):\n    print(i * ' + p.step + ')'; },
    solution: function (p) { return 'n = int(input())\nfor i in range(1, n + 1):\n    print(i * ' + p.step + ')'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: [S(r.int(2, 7))] }; }); },
    hints: ['Run it with input 3 and count the lines.', 'range(1, n) stops at n - 1.', 'range(1, n + 1)'] });

  // ---------- Level 2: independent ----------
  C({ id: 'loop-table', level: 2, kind: 'write', title: 'Times table', lesson: 'L-loop-1',
    gen: function (r) { return { upto: r.pick([5, 6, 10]) }; },
    prompt: function (p) { return 'Read a whole number n. Print its times table from 1 to ' + p.upto + ' in this exact format:\nn x 1 = <answer>\nExample for 3: 3 x 1 = 3'; },
    starter: function () { return ''; },
    solution: function (p) { return 'n = int(input())\nfor i in range(1, ' + (p.upto + 1) + '):\n    print(n, "x", i, "=", n * i)'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: [S(r.int(2, 12))] }; }); },
    hints: ['Loop i from 1 to ' + 'the last number, inclusive.', 'print() with commas adds the spaces for you.', 'print(n, "x", i, "=", n * i)'] });
  C({ id: 'loop-sentinel', level: 2, kind: 'write', title: 'Add until zero', lesson: 'L-loop-2',
    gen: function (r) { return { label: r.pick(['Total', 'Sum', 'Grand total']) }; },
    prompt: function (p) { return 'Keep reading whole numbers until the user types 0. Then print:\n' + p.label + ': <sum>\nCount: <how many numbers were added (not counting the 0)>'; },
    starter: function () { return ''; },
    solution: function (p) { return 'total = 0\ncount = 0\nnum = int(input())\nwhile num != 0:\n    total += num\n    count += 1\n    num = int(input())\nprint(' + J(p.label + ':') + ', total)\nprint("Count:", count)'; },
    cases: function (p, r) { return many(r, 3, function (i) { var a = many(r, i === 0 ? 0 : r.int(1, 5), function () { return S(r.int(-5, 30)); }).filter(function (x) { return x !== '0'; }); return { inputs: a.concat(['0']) }; }); },
    hints: ['You don’t know how many numbers are coming, so use while.', 'Read one number before the loop and another at the end of the loop body. Keep a total and a count.', 'num = int(input())\nwhile num != 0:\n    total += num\n    count += 1\n    num = int(input())'] });
  C({ id: 'loop-vowels', level: 2, kind: 'write', title: 'Count the vowels', lesson: 'L-loop-3',
    gen: function () { return {}; },
    prompt: function () { return 'Read a line of text. Loop over its characters and count the vowels (a, e, i, o, u — upper or lower case). Print the count.'; },
    starter: function () { return ''; },
    solution: function () { return 'text = input()\ncount = 0\nfor ch in text:\n    if ch.lower() in "aeiou":\n        count += 1\nprint(count)'; },
    cases: function (p, r) { return many(r, 4, function (i) { return { inputs: [i === 0 ? 'Rhythm' : r.name() + ' ' + r.word().toUpperCase() + ' ' + r.word()] }; }); },
    hints: ['Start a counter at 0 before the loop.', 'For each character, check ch.lower() in "aeiou".', 'for ch in text:\n    if ch.lower() in "aeiou":\n        count += 1'] });
  C({ id: 'loop-evens', level: 2, kind: 'write', title: 'Numbers that fit a rule', lesson: 'L-loop-4',
    gen: function (r) { return { d: r.pick([3, 4, 7]) }; },
    prompt: function (p) { return 'Read two whole numbers, start and end. Print every number from start to end (inclusive) that is divisible by ' + p.d + ', all on ONE line separated by spaces.'; },
    starter: function () { return ''; },
    solution: function (p) { return 'start = int(input())\nend = int(input())\nline = ""\nfor n in range(start, end + 1):\n    if n % ' + p.d + ' == 0:\n        if line != "":\n            line += " "\n        line += str(n)\nprint(line)'; },
    cases: function (p, r) { return many(r, 3, function () { var a = r.int(1, 20); return { inputs: [S(a), S(a + r.int(10, 30))] }; }); },
    hints: ['n % d == 0 means n is divisible by d.', 'Build the line as a string: add a space before each number except the first.', 'for n in range(start, end + 1):\n    if n % D == 0:\n        ...'] });
  C({ id: 'loop-factorial', level: 2, kind: 'write', title: 'Factorial', lesson: 'L-loop-3',
    gen: function () { return {}; },
    prompt: function () { return 'Read a whole number n (0 or more). Print n! (n factorial = 1 × 2 × … × n; 0! is 1). Use a loop, not math.factorial.'; },
    starter: function () { return ''; },
    solution: function () { return 'n = int(input())\nresult = 1\nfor i in range(2, n + 1):\n    result *= i\nprint(result)'; },
    cases: function (p, r) { return [{ inputs: ['0'] }].concat(many(r, 3, function () { return { inputs: [S(r.int(1, 12))] }; })); },
    hints: ['Multiplying, so start the accumulator at 1, not 0.', 'Loop i from 1 (or 2) to n inclusive and do result *= i.', 'result = 1\nfor i in range(1, n + 1):\n    result *= i'] });
  C({ id: 'loop-fix-reset', level: 2, kind: 'fix', title: 'Fix the average', lesson: 'L-loop-3',
    gen: function () { return {}; },
    prompt: function () { return 'This reads how many scores, then the scores, and should print their average rounded to 1 decimal. It gives the wrong answer. Fix it.'; },
    starter: function () { return 'n = int(input())\nfor i in range(n):\n    total = 0\n    total += float(input())\nprint(round(total / n, 1))'; },
    solution: function () { return 'n = int(input())\ntotal = 0\nfor i in range(n):\n    total += float(input())\nprint(round(total / n, 1))'; },
    cases: function (p, r) { return many(r, 3, function () { var n = r.int(2, 5); return { inputs: [S(n)].concat(many(r, n, function () { return S(r.int(50, 100)); })) }; }); },
    hints: ['Trace it by hand with 2 scores. What is total after each pass?', 'total is reset to 0 on every pass because it’s inside the loop.', 'Move total = 0 above the for line.'] });
  C({ id: 'loop-digits', level: 2, kind: 'write', title: 'Digit sum with while', lesson: 'L-loop-2',
    gen: function () { return {}; },
    prompt: function () { return 'Read a positive whole number. Using a while loop with % 10 and // 10, add up its digits and print the sum. (Don’t convert it to a string.)'; },
    starter: function () { return 'n = int(input())\n'; },
    solution: function () { return 'n = int(input())\ntotal = 0\nwhile n > 0:\n    total += n % 10\n    n //= 10\nprint(total)'; },
    cases: function (p, r) { return many(r, 4, function () { return { inputs: [S(r.int(1, 999999))] }; }); },
    hints: ['n % 10 is the last digit; n // 10 removes it.', 'Loop while n > 0: add the last digit, then chop it off.', 'while n > 0:\n    total += n % 10\n    n //= 10'] });

  // ---------- Level 3: exam-style ----------
  C({ id: 'loop-triangle', level: 3, kind: 'write', title: 'Number triangle', lesson: 'L-loop-4',
    gen: function (r) { return { sep: r.pick([' ', '-', ',']) }; },
    prompt: function (p) { return 'Read a whole number n. Print a triangle of n rows. Row k contains the numbers 1 to k joined by "' + p.sep + '".\nExample for 3:\n1\n1' + p.sep + '2\n1' + p.sep + '2' + p.sep + '3'; },
    starter: function () { return ''; },
    solution: function (p) { return 'n = int(input())\nfor row in range(1, n + 1):\n    line = ""\n    for k in range(1, row + 1):\n        if k > 1:\n            line += ' + J(p.sep) + '\n        line += str(k)\n    print(line)'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: [S(r.int(1, 7))] }; }); },
    hints: ['Outer loop: one pass per row. Inner loop: the numbers in that row.', 'Build each row as a string, adding the separator before every number except the first.', 'for row in range(1, n + 1):\n    line = ""\n    for k in range(1, row + 1):\n        if k > 1:\n            line += SEP\n        line += str(k)\n    print(line)'] });
  C({ id: 'loop-password', level: 3, kind: 'write', title: 'Three tries', lesson: 'L-loop-4',
    gen: function (r) { return { pw: r.word() + r.int(1, 99) }; },
    prompt: function (p) { return 'The secret password is ' + p.pw + '. Give the user at most 3 tries (read each with input()).\n- On a wrong guess print: Wrong (<tries left> left)\n- On the right guess print: Welcome! and stop asking.\n- If all 3 are wrong, after the third “Wrong (0 left)” print: Locked out'; },
    starter: function () { return ''; },
    solution: function (p) { return 'secret = ' + J(p.pw) + '\nok = False\nfor attempt in range(1, 4):\n    guess = input()\n    if guess == secret:\n        print("Welcome!")\n        ok = True\n        break\n    print("Wrong (" + str(3 - attempt) + " left)")\nif not ok:\n    print("Locked out")'; },
    cases: function (p, r) { return [{ inputs: [p.pw] }, { inputs: ['nope', p.pw] }, { inputs: ['a', 'b', p.pw] }, { inputs: ['a', 'b', 'c'] }]; },
    hints: ['A for loop of 3 passes, with break when the guess is right.', 'Keep a True/False flag so after the loop you know whether to print Locked out.', 'for attempt in range(1, 4):\n    guess = input()\n    if guess == secret:\n        ...\n        break'] });
  C({ id: 'loop-fizz', level: 3, kind: 'write', title: 'Word game', lesson: 'L-loop-4',
    gen: function (r) { var w = r.sample(['Fizz', 'Buzz', 'Pop', 'Zap', 'Boom'], 2); var a = r.pick([2, 3]), b = r.pick([5, 7]); return { a: a, b: b, wa: w[0], wb: w[1] }; },
    prompt: function (p) { return 'Read a whole number n. For each number from 1 to n print one line:\n- ' + p.wa + p.wb + ' if it’s divisible by both ' + p.a + ' and ' + p.b + '\n- ' + p.wa + ' if divisible by ' + p.a + ' only\n- ' + p.wb + ' if divisible by ' + p.b + ' only\n- otherwise the number itself'; },
    starter: function () { return ''; },
    solution: function (p) { return 'n = int(input())\nfor i in range(1, n + 1):\n    if i % ' + p.a + ' == 0 and i % ' + p.b + ' == 0:\n        print(' + J(p.wa + p.wb) + ')\n    elif i % ' + p.a + ' == 0:\n        print(' + J(p.wa) + ')\n    elif i % ' + p.b + ' == 0:\n        print(' + J(p.wb) + ')\n    else:\n        print(i)'; },
    cases: function (p, r) { return [{ inputs: [S(p.a * p.b + 1)] }, { inputs: [S(r.int(5, 12))] }]; },
    hints: ['Loop 1 to n inclusive, with an if / elif / else inside.', 'Check the “both” case FIRST, or it will never be reached.', 'if i % A == 0 and i % B == 0:\n    ...\nelif i % A == 0:'] });
  C({ id: 'loop-stats', level: 3, kind: 'write', title: 'Running statistics', lesson: 'L-loop-3',
    gen: function () { return {}; },
    prompt: function () { return 'Read how many numbers are coming (at least 1), then read that many whole numbers. Without using min(), max() or sum(), print:\nLowest: <lowest>\nHighest: <highest>\nAverage: <average rounded to 2 decimals>'; },
    starter: function () { return ''; },
    solution: function () { return 'n = int(input())\nlow = None\nhigh = None\ntotal = 0\nfor i in range(n):\n    x = int(input())\n    total += x\n    if low is None or x < low:\n        low = x\n    if high is None or x > high:\n        high = x\nprint("Lowest:", low)\nprint("Highest:", high)\nprint("Average:", round(total / n, 2))'; },
    cases: function (p, r) { return many(r, 3, function (i) { var n = i === 0 ? 1 : r.int(2, 6); return { inputs: [S(n)].concat(many(r, n, function () { return S(r.int(-20, 99)); })) }; }); },
    hints: ['Three trackers: lowest so far, highest so far, running total.', 'Start lowest/highest at None (or the first number), not 0 — numbers can be negative.', 'if low is None or x < low:\n    low = x'] });
  C({ id: 'loop-primes', level: 3, kind: 'write', title: 'Primes up to n', lesson: 'L-loop-4',
    gen: function () { return {}; },
    prompt: function () { return 'Read a whole number n. Print every prime number from 2 to n, one per line. (A prime has no divisors except 1 and itself.) Use nested loops.'; },
    starter: function () { return ''; },
    solution: function () { return 'n = int(input())\nfor num in range(2, n + 1):\n    prime = True\n    for d in range(2, num):\n        if num % d == 0:\n            prime = False\n            break\n    if prime:\n        print(num)'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: [S(r.int(2, 40))] }; }); },
    hints: ['For each number, assume it’s prime, then try to disprove it.', 'Inner loop: try every d from 2 to num - 1. If num % d == 0 it isn’t prime — break.', 'prime = True\nfor d in range(2, num):\n    if num % d == 0:\n        prime = False\n        break'] });
  C({ id: 'loop-fix-while', level: 3, kind: 'fix', title: 'Fix the menu loop', lesson: 'L-loop-2',
    gen: function (r) { return { cmd: r.pick(['quit', 'exit', 'stop']) }; },
    prompt: function (p) { return 'This reads commands until the user types ' + p.cmd + ', printing "Running <command>" for each one, then "Bye". It has two bugs: it prints the stop word as a command and it misses the first command. Fix it.'; },
    starter: function (p) { return 'cmd = input()\nwhile cmd != ' + J(p.cmd) + ':\n    cmd = input()\n    print("Running " + cmd)\nprint("Bye")'; },
    solution: function (p) { return 'cmd = input()\nwhile cmd != ' + J(p.cmd) + ':\n    print("Running " + cmd)\n    cmd = input()\nprint("Bye")'; },
    cases: function (p, r) { return [{ inputs: [p.cmd] }].concat(many(r, 2, function () { return { inputs: r.sample(['open', 'save', 'print', 'load', 'help'], r.int(1, 4)).concat([p.cmd]) }; })); },
    hints: ['Trace it with inputs: open, quit. What gets printed?', 'Inside the loop, the order matters: use the current command first, THEN read the next one.', 'while cmd != STOP:\n    print("Running " + cmd)\n    cmd = input()'] });
})();
