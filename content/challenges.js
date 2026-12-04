// Original practice challenges. Each one randomizes its wording and test data from a seed.
// Fields: id, comp, level (1 guided, 2 independent, 3 exam-style), kind (write | fix),
// title, gen(r) -> params, prompt(p), starter(p), solution(p), cases(p, r) -> test cases,
// hints: 3 progressive hints (nudge -> where -> near-code).
// Expected output is never stored: it's produced by running solution(p) on the same case.
var D335 = globalThis.D335 = globalThis.D335 || {};
D335.CHALLENGES = [];
(function () {
  function C(o) { D335.CHALLENGES.push(o); }
  function many(r, n, fn) { var a = []; for (var i = 0; i < n; i++) a.push(fn(i)); return a; }

  // ================= Intro =================
  C({ id: 'intro-greet', comp: 'intro', level: 1, kind: 'write', title: 'Greet the user', lesson: 'L-intro-1',
    gen: function (r) { return { g: r.pick(['Hello', 'Welcome', 'Hi there']) }; },
    prompt: function (p) { return 'Read a name with input(). Print: ' + p.g + ', <name>!'; },
    starter: function () { return ''; },
    solution: function (p) { return 'name = input()\nprint("' + p.g + ', " + name + "!")'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: [r.name()] }; }); },
    hints: ['Two steps: read the name, then print one line.', 'Store input() in a variable, then join the pieces with + inside print().', 'name = input()\nprint("' + 'GREETING, " + name + "!")'] });
  C({ id: 'intro-lines', comp: 'intro', level: 1, kind: 'write', title: 'Two exact lines', lesson: 'L-intro-1',
    gen: function (r) { return { a: r.city(), b: r.word() }; },
    prompt: function (p) { return 'Print exactly these two lines:\nWelcome to ' + p.a + '\nToday\u2019s word is ' + p.b; },
    starter: function () { return ''; },
    solution: function (p) { return 'print("Welcome to ' + p.a + '")\nprint("Today\'s word is ' + p.b + '")'; },
    cases: function () { return [{ inputs: [] }]; },
    hints: ['Use one print() per line.', 'Text goes inside quotes. If the text has an apostrophe, wrap it in double quotes.', 'print("Welcome to ...")'] });
  C({ id: 'intro-echo-fix', comp: 'intro', level: 1, kind: 'fix', title: 'Fix the echo', lesson: 'L-intro-1',
    gen: function () { return {}; },
    prompt: function () { return 'This program should read a line and print: You said: <line>. It crashes. Fix it.'; },
    starter: function () { return 'msg = Input()\nprint("You said: " + msg)'; },
    solution: function () { return 'msg = input()\nprint("You said: " + msg)'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: [r.word() + ' ' + r.word()] }; }); },
    hints: ['Read the error\u2019s last line: which name doesn\u2019t Python know?', 'Python is case-sensitive.', 'Input \u2192 input'] });
  C({ id: 'intro-indent-fix', comp: 'intro', level: 2, kind: 'fix', title: 'Fix the indentation', lesson: 'L-intro-2',
    gen: function () { return {}; },
    prompt: function () { return 'This should read a city and print two lines: City: <city> and then Done. It won\u2019t run. Fix it.'; },
    starter: function () { return 'city = input()\n  print("City: " + city)\nprint("Done")'; },
    solution: function () { return 'city = input()\nprint("City: " + city)\nprint("Done")'; },
    cases: function (p, r) { return many(r, 2, function () { return { inputs: [r.city()] }; }); },
    hints: ['The error is about indentation.', 'A normal line must start at the left edge.', 'Remove the spaces before print on line 2.'] });
  C({ id: 'intro-lastfirst', comp: 'intro', level: 2, kind: 'write', title: 'Last name first', lesson: 'L-intro-1',
    gen: function (r) { return { sep: r.pick([', ', ' - ']) }; },
    prompt: function (p) { return 'Read a first name, then a last name (two input() calls). Print them as: <last>' + p.sep + '<first>'; },
    starter: function () { return ''; },
    solution: function (p) { return 'first = input()\nlast = input()\nprint(last + "' + p.sep + '" + first)'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: [r.name(), r.pick(['Lee', 'Diaz', 'Khan', 'Moore', 'Ng', 'Ortiz'])] }; }); },
    hints: ['Read both names first, each into its own variable.', 'Then print them in the other order, with the separator in between.', 'print(last + "' + p_sep_placeholder() + '" + first)'] });
  function p_sep_placeholder() { return '<separator>'; }
  C({ id: 'intro-receipt', comp: 'intro', level: 2, kind: 'write', title: 'Mini receipt', lesson: 'L-intro-1',
    gen: function (r) { return { thanks: r.pick(['Thank you!', 'Come again!', 'Have a nice day!']) }; },
    prompt: function (p) { return 'Read an item name, then a price (keep it as text). Print two lines:\n<item>: $<price>\n' + p.thanks; },
    starter: function () { return ''; },
    solution: function (p) { return 'item = input()\nprice = input()\nprint(item + ": $" + price)\nprint("' + p.thanks + '")'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: [r.item(), String(r.float(1, 90, 2))] }; }); },
    hints: ['No math is needed, so you can keep the price as text.', 'Glue the pieces with +, and mind the ": $" between them.', 'print(item + ": $" + price)'] });
  C({ id: 'intro-sep-end', comp: 'intro', level: 3, kind: 'write', title: 'Separators and endings', lesson: 'L-intro-1',
    gen: function (r) { return { sep: r.pick([' | ', ' - ', ', ', ' / ']), tail: r.pick([' <done>', ' !!', ' (end)']) }; },
    prompt: function (p) { return 'Read three words with input(), one per line. Print them on ONE line separated by "' + p.sep + '" and finish that same line with "' + p.tail + '".\nExample: if the three inputs are a, b and c, print:\na' + p.sep + 'b' + p.sep + 'c' + p.tail + '\nUse print()\'s sep= and end= settings (taught at the end of the print() and input() lesson).'; },
    starter: function () { return ''; },
    solution: function (p) { return 'a = input()\nb = input()\nc = input()\nprint(a, b, c, sep=' + JSON.stringify(p.sep) + ', end=' + JSON.stringify(p.tail + '\n') + ')'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: [r.word(), r.word(), r.word()] }; }); },
    hints: ['print() can take several values separated by commas.', 'sep= sets what goes BETWEEN the values; end= sets what goes at the very end (normally a newline).', 'print(a, b, c, sep="...", end="...\\n")'] });

  // ================= Variables & expressions =================
  C({ id: 'expr-area', comp: 'expr', level: 1, kind: 'write', title: 'Rectangle area', lesson: 'L-expr-2',
    gen: function () { return {}; },
    prompt: function () { return 'Read a width and a height (whole numbers, one per line). Print the area (width \u00d7 height).'; },
    starter: function () { return 'width = int(input())\nheight = int(input())\n'; },
    solution: function () { return 'width = int(input())\nheight = int(input())\nprint(width * height)'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: [String(r.int(2, 40)), String(r.int(2, 40))] }; }); },
    hints: ['The inputs are already converted to numbers for you.', 'Area is width * height.', 'print(width * height)'] });
  C({ id: 'expr-power', comp: 'expr', level: 1, kind: 'write', title: 'Powers', lesson: 'L-expr-2',
    gen: function () { return {}; },
    prompt: function () { return 'Read two whole numbers: first a base, then an exponent. Print the base raised to the power of the exponent. (Base 2 with exponent 3 means 2 \u00d7 2 \u00d7 2, which is 8.)'; },
    starter: function () { return ''; },
    solution: function () { return 'base = int(input())\nexp = int(input())\nprint(base ** exp)'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: [String(r.int(2, 9)), String(r.int(0, 6))] }; }); },
    hints: ['Convert both inputs with int().', 'The power operator is **.', 'print(base ** exp)'] });
  C({ id: 'expr-average', comp: 'expr', level: 2, kind: 'write', title: 'Average of three', lesson: 'L-expr-2',
    gen: function () { return {}; },
    prompt: function () { return 'Read three whole numbers. Print their average, rounded to 2 decimal places with round().'; },
    starter: function () { return ''; },
    solution: function () { return 'a = int(input())\nb = int(input())\nc = int(input())\nprint(round((a + b + c) / 3, 2))'; },
    cases: function (p, r) { return many(r, 4, function () { return { inputs: [String(r.int(1, 99)), String(r.int(1, 99)), String(r.int(1, 99))] }; }); },
    hints: ['Add all three, then divide by 3.', 'Use parentheses so the whole sum is divided.', 'print(round((a + b + c) / 3, 2))'] });
  C({ id: 'expr-time', comp: 'expr', level: 2, kind: 'write', title: 'Minutes to hours', lesson: 'L-expr-2',
    gen: function (r) { return { unit: r.pick(['minutes', 'mins']) }; },
    prompt: function (p) { return 'Read a number of minutes (whole number). Print: <h> hours and <m> ' + p.unit; },
    starter: function () { return ''; },
    solution: function (p) { return 'total = int(input())\nprint(total // 60, "hours and", total % 60, "' + p.unit + '")'; },
    cases: function (p, r) { return [{ inputs: [String(r.int(61, 500))] }, { inputs: [String(r.int(1, 59))] }, { inputs: [String(60 * r.int(1, 5))] }]; },
    hints: ['Whole hours = how many 60s fit. Leftover minutes = the remainder.', 'Use // for the hours and % for the leftover minutes.', 'print(total // 60, "hours and", total % 60, "minutes")'] });
  C({ id: 'expr-change', comp: 'expr', level: 3, kind: 'write', title: 'Make change', lesson: 'L-expr-2',
    gen: function () { return {}; },
    prompt: function () { return 'Read an amount in cents (whole number). Using the fewest coins, print four lines:\nQuarters: <n>\nDimes: <n>\nNickels: <n>\nPennies: <n>'; },
    starter: function () { return ''; },
    solution: function () { return 'cents = int(input())\nq = cents // 25\ncents = cents % 25\nd = cents // 10\ncents = cents % 10\nn = cents // 5\np = cents % 5\nprint("Quarters:", q)\nprint("Dimes:", d)\nprint("Nickels:", n)\nprint("Pennies:", p)'; },
    cases: function (p, r) { return [{ inputs: [String(r.int(1, 99))] }, { inputs: [String(r.int(100, 300))] }, { inputs: ['0'] }]; },
    hints: ['Start with the biggest coin. Count how many fit, then keep the leftover.', 'q = cents // 25, then cents = cents % 25. Repeat for 10 and 5.', 'Whatever is left after nickels is the pennies.'] });
  C({ id: 'expr-temp', comp: 'expr', level: 2, kind: 'write', title: 'Fahrenheit to Celsius', lesson: 'L-expr-2',
    gen: function () { return {}; },
    prompt: function () { return 'Read a temperature in Fahrenheit (it may have decimals). Print it in Celsius, rounded to 1 decimal place. Formula: (F - 32) \u00d7 5 \u00f7 9'; },
    starter: function () { return ''; },
    solution: function () { return 'f = float(input())\nprint(round((f - 32) * 5 / 9, 1))'; },
    cases: function (p, r) { return [{ inputs: [String(r.float(-20, 110, 1))] }, { inputs: ['32'] }, { inputs: [String(r.int(50, 100))] }]; },
    hints: ['Use float() because the input may have decimals.', 'Put f - 32 in parentheses.', 'print(round((f - 32) * 5 / 9, 1))'] });
  C({ id: 'expr-hyp', comp: 'expr', level: 2, kind: 'write', title: 'Hypotenuse', lesson: 'L-expr-3',
    gen: function () { return {}; },
    prompt: function () { return 'Read the two short sides of a right triangle (decimals allowed). Print the long side, rounded to 2 decimals. Long side = square root of (a\u00b2 + b\u00b2). Use the math module.'; },
    starter: function () { return 'import math\n'; },
    solution: function () { return 'import math\na = float(input())\nb = float(input())\nprint(round(math.sqrt(a ** 2 + b ** 2), 2))'; },
    cases: function (p, r) { return [{ inputs: ['3', '4'] }, { inputs: [String(r.float(1, 20, 1)), String(r.float(1, 20, 1))] }, { inputs: [String(r.int(5, 30)), String(r.int(5, 30))] }]; },
    hints: ['Square each side with ** 2 and add them.', 'math.sqrt() takes the square root.', 'print(round(math.sqrt(a ** 2 + b ** 2), 2))'] });
  C({ id: 'expr-circle', comp: 'expr', level: 2, kind: 'write', title: 'Circle area', lesson: 'L-expr-3',
    gen: function (r) { return { label: r.pick(['Area', 'Circle area']) }; },
    prompt: function (p) { return 'Read a radius (decimal). Print: ' + p.label + ': <area> with exactly 2 decimals. Area = \u03c0 \u00d7 radius\u00b2 (use math.pi).'; },
    starter: function () { return ''; },
    solution: function (p) { return 'import math\nr = float(input())\nprint(f"' + p.label + ': {math.pi * r ** 2:.2f}")'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: [String(r.float(0.5, 15, 1))] }; }); },
    hints: ['import math, then use math.pi.', 'An f-string with :.2f always shows 2 decimals.', 'print(f"Area: {math.pi * r ** 2:.2f}")'] });
  C({ id: 'expr-avg-fix', comp: 'expr', level: 2, kind: 'fix', title: 'Fix the average', lesson: 'L-expr-2',
    gen: function () { return {}; },
    prompt: function () { return 'This should print the average of two whole numbers, but the answer is wrong. There\u2019s no error message. Find and fix the logic bug.'; },
    starter: function () { return 'a = int(input())\nb = int(input())\navg = a + b / 2\nprint(avg)'; },
    solution: function () { return 'a = int(input())\nb = int(input())\navg = (a + b) / 2\nprint(avg)'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: [String(r.int(1, 50)), String(r.int(2, 50) * 2)] }; }); },
    hints: ['Work out by hand what a + b / 2 does with 4 and 6.', 'Division happens before addition.', 'avg = (a + b) / 2'] });
  C({ id: 'expr-bill', comp: 'expr', level: 3, kind: 'write', title: 'Bill with tax', lesson: 'L-expr-3',
    gen: function (r) { return { tax: r.pick([6, 7.5, 8, 8.25, 9]) }; },
    prompt: function (p) { return 'Read a price (decimal) and a quantity (whole number). Sales tax is ' + p.tax + '%. Print three lines, each with exactly 2 decimals:\nSubtotal: $<price \u00d7 qty>\nTax: $<subtotal \u00d7 ' + p.tax + '%>\nTotal: $<subtotal + tax>'; },
    starter: function () { return ''; },
    solution: function (p) { return 'price = float(input())\nqty = int(input())\nsub = price * qty\ntax = sub * ' + p.tax + ' / 100\nprint(f"Subtotal: ${sub:.2f}")\nprint(f"Tax: ${tax:.2f}")\nprint(f"Total: ${sub + tax:.2f}")'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: [String(r.float(1, 60, 2)), String(r.int(1, 9))] }; }); },
    hints: ['Work out subtotal first, then tax from the subtotal.', 'A percent becomes a decimal when divided by 100.', 'print(f"Tax: ${tax:.2f}")'] });

  // ================= Types & conversion =================
  C({ id: 'types-times', comp: 'types', level: 1, kind: 'write', title: 'Multiply the input', lesson: 'L-types-2',
    gen: function (r) { return { k: r.int(2, 9) }; },
    prompt: function (p) { return 'Read a whole number and print it multiplied by ' + p.k + '.'; },
    starter: function () { return 'n = input()\n'; },
    solution: function (p) { return 'n = int(input())\nprint(n * ' + p.k + ')'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: [String(r.int(1, 500))] }; }); },
    hints: ['input() gives text. What does "4" * 3 do?', 'Convert with int() before multiplying.', 'n = int(input())'] });
  C({ id: 'types-concat-fix', comp: 'types', level: 1, kind: 'fix', title: 'Fix next year\u2019s age', lesson: 'L-types-2',
    gen: function () { return {}; },
    prompt: function () { return 'This should read an age and print: Next year: <age + 1>. It crashes. Fix it.'; },
    starter: function () { return 'age = int(input())\nprint("Next year: " + age + 1)'; },
    solution: function () { return 'age = int(input())\nprint("Next year: " + str(age + 1))'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: [String(r.int(5, 90))] }; }); },
    hints: ['Read the TypeError: you\u2019re joining text and a number.', 'Do the math first, then turn the result into text.', 'print("Next year: " + str(age + 1))'] });
  C({ id: 'types-repeat-fix', comp: 'types', level: 2, kind: 'fix', title: 'Fix the total (logic bug)', lesson: 'L-types-1',
    gen: function (r) { return { k: r.int(2, 4) }; },
    prompt: function (p) { return 'This should print the cost of ' + p.k + ' tickets at the price typed in (a decimal). There\u2019s no error, but the output is wrong. Fix it.'; },
    starter: function (p) { return 'price = input()\ntotal = price * ' + p.k + '\nprint(total)'; },
    solution: function (p) { return 'price = float(input())\ntotal = price * ' + p.k + '\nprint(total)'; },
    cases: function (p, r) { return [{ inputs: [String(r.int(5, 40)) + '.5'] }, { inputs: [String(r.int(2, 30)) + '.25'] }]; },
    hints: ['Run it and look at the output. What does text * a number do?', 'price is still text, so * repeats it.', 'price = float(input())'] });
  C({ id: 'types-bool', comp: 'types', level: 2, kind: 'write', title: 'True or False', lesson: 'L-types-1',
    gen: function (r) { return { lim: r.int(10, 50) }; },
    prompt: function (p) { return 'Read a whole number. Print True if it\u2019s greater than ' + p.lim + ', otherwise False. Print the comparison itself, with no if needed.'; },
    starter: function () { return ''; },
    solution: function (p) { return 'n = int(input())\nprint(n > ' + p.lim + ')'; },
    cases: function (p, r) { return [{ inputs: [String(p.lim + r.int(1, 20))] }, { inputs: [String(p.lim)] }, { inputs: [String(p.lim - r.int(1, 9))] }]; },
    hints: ['A comparison like n > 5 IS a True/False value.', 'You can print a comparison directly.', 'print(n > LIMIT)'] });
  C({ id: 'types-trunc', comp: 'types', level: 2, kind: 'write', title: 'Chop vs round', lesson: 'L-types-2',
    gen: function () { return {}; },
    prompt: function () { return 'Read a decimal number. Print two lines: first the number with its decimal part chopped off (int), then the number rounded to the nearest whole number.'; },
    starter: function () { return ''; },
    solution: function () { return 'x = float(input())\nprint(int(x))\nprint(round(x))'; },
    cases: function (p, r) { return [{ inputs: [String(r.int(1, 50)) + '.7'] }, { inputs: [String(r.int(1, 50)) + '.2'] }, { inputs: [String(r.int(1, 50)) + '.9'] }]; },
    hints: ['Read it with float().', 'int() chops, and round() rounds.', 'print(int(x))\nprint(round(x))'] });
  C({ id: 'types-digitsum', comp: 'types', level: 3, kind: 'write', title: 'Sum of digits', lesson: 'L-expr-2',
    gen: function () { return {}; },
    prompt: function () { return 'Read a 3-digit whole number. Print the sum of its three digits (for 472 that\u2019s 4 + 7 + 2 = 13). Use // and % to pull the digits apart.'; },
    starter: function () { return ''; },
    solution: function () { return 'n = int(input())\nprint(n // 100 + n // 10 % 10 + n % 10)'; },
    cases: function (p, r) { return many(r, 4, function () { return { inputs: [String(r.int(100, 999))] }; }); },
    hints: ['n % 10 gives the last digit, and n // 10 chops the last digit off.', 'Hundreds: n // 100. Tens: n // 10 % 10. Ones: n % 10.', 'print(n // 100 + n // 10 % 10 + n % 10)'] });
  C({ id: 'types-days', comp: 'types', level: 2, kind: 'write', title: 'Days alive', lesson: 'L-types-2',
    gen: function () { return {}; },
    prompt: function () { return 'Read a name, then an age in years. Print: <name> is about <age \u00d7 365> days old'; },
    starter: function () { return ''; },
    solution: function () { return 'name = input()\nage = int(input())\nprint(name, "is about", age * 365, "days old")'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: [r.name(), String(r.int(3, 90))] }; }); },
    hints: ['Convert only the age to int.', 'print() with commas puts spaces between the pieces, and can print a number directly.', 'print(name, "is about", age * 365, "days old")'] });
  C({ id: 'types-float-sum', comp: 'types', level: 2, kind: 'write', title: 'Add two decimals', lesson: 'L-types-2',
    gen: function () { return {}; },
    prompt: function () { return 'Read two decimal numbers. Print their sum rounded to 2 decimal places with round().'; },
    starter: function () { return ''; },
    solution: function () { return 'a = float(input())\nb = float(input())\nprint(round(a + b, 2))'; },
    cases: function (p, r) { return [{ inputs: ['0.1', '0.2'] }, { inputs: [String(r.float(1, 50, 2)), String(r.float(1, 50, 2))] }, { inputs: [String(r.float(1, 9, 1)), String(r.int(1, 9))] }]; },
    hints: ['Use float() on both.', 'round(value, 2) rounds to 2 places.', 'print(round(a + b, 2))'] });

  // ================= Strings =================
  C({ id: 'str-ends', comp: 'strings', level: 1, kind: 'write', title: 'First and last letter', lesson: 'L-str-1',
    gen: function () { return {}; },
    prompt: function () { return 'Read a word. Print its first letter on one line and its last letter on the next.'; },
    starter: function () { return 'word = input()\n'; },
    solution: function () { return 'word = input()\nprint(word[0])\nprint(word[-1])'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: [r.word()] }; }); },
    hints: ['Positions start at 0.', '-1 means the last position.', 'print(word[0])\nprint(word[-1])'] });
  C({ id: 'str-len', comp: 'strings', level: 1, kind: 'write', title: 'Count characters', lesson: 'L-str-1',
    gen: function (r) { return { label: r.pick(['Length', 'Characters']) }; },
    prompt: function (p) { return 'Read a line of text. Print: ' + p.label + ': <number of characters> (spaces count).'; },
    starter: function () { return ''; },
    solution: function (p) { return 's = input()\nprint("' + p.label + ':", len(s))'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: [r.word() + ' ' + r.word()] }; }); },
    hints: ['len() counts characters.', 'print("Length:", len(s)) puts a space after the colon for you.', 'print("' + 'Length' + ':", len(s))'] });
  C({ id: 'str-firstn', comp: 'strings', level: 2, kind: 'write', title: 'First letters', lesson: 'L-str-2',
    gen: function (r) { return { n: r.int(2, 4) }; },
    prompt: function (p) { return 'Read a word. Print its first ' + p.n + ' letters.'; },
    starter: function () { return ''; },
    solution: function (p) { return 'w = input()\nprint(w[:' + p.n + '])'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: [r.word()] }; }); },
    hints: ['A slice takes a piece: s[start:stop].', 'Leave start out to begin at position 0. stop is NOT included.', 'print(w[:N])'] });
  C({ id: 'str-reverse', comp: 'strings', level: 2, kind: 'write', title: 'Reverse it', lesson: 'L-str-2',
    gen: function () { return {}; },
    prompt: function () { return 'Read a word. Print it backwards.'; },
    starter: function () { return ''; },
    solution: function () { return 'w = input()\nprint(w[::-1])'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: [r.word()] }; }); },
    hints: ['Slices can take a third number: the step.', 'A step of -1 walks backwards.', 'print(w[::-1])'] });
  C({ id: 'str-middle', comp: 'strings', level: 3, kind: 'write', title: 'Middle and ends', lesson: 'L-str-2',
    gen: function () { return {}; },
    prompt: function () { return 'Read a word with at least 4 letters. Print three lines: the last 2 letters, the word without its first and last letter, then the word in all capitals.'; },
    starter: function () { return ''; },
    solution: function () { return 'w = input()\nprint(w[-2:])\nprint(w[1:-1])\nprint(w.upper())'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: [r.word()] }; }); },
    hints: ['Negative positions count from the end.', 'w[1:-1] skips the first and the last.', 'print(w[-2:])\nprint(w[1:-1])\nprint(w.upper())'] });
  C({ id: 'str-case', comp: 'strings', level: 1, kind: 'write', title: 'Shout and whisper', lesson: 'L-str-3',
    gen: function () { return {}; },
    prompt: function () { return 'Read a name. Print it in ALL CAPS on one line, then in all lowercase on the next.'; },
    starter: function () { return ''; },
    solution: function () { return 'n = input()\nprint(n.upper())\nprint(n.lower())'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: [r.name() + r.pick(['', 'ra', 'NE'])] }; }); },
    hints: ['String methods use a dot.', 'upper() and lower() need the ().', 'print(n.upper())'] });
  C({ id: 'str-clean', comp: 'strings', level: 2, kind: 'write', title: 'Clean up a name', lesson: 'L-str-3',
    gen: function () { return {}; },
    prompt: function () { return 'Read a name that may have extra spaces and messy capitals, like "   aDA lOVELACE  ". Print it with the outer spaces removed and each word capitalized: Ada Lovelace'; },
    starter: function () { return ''; },
    solution: function () { return 's = input()\nprint(s.strip().title())'; },
    cases: function (p, r) { return many(r, 3, function () { var n = r.name() + ' ' + r.pick(['lee', 'DIAZ', 'kHaN', 'moore']); return { inputs: ['  ' + n.split('').map(function (c, i) { return i % 2 ? c.toUpperCase() : c.toLowerCase(); }).join('') + '   '] }; }); },
    hints: ['Two steps: remove the spaces, then fix the capitals.', 'strip() removes outer spaces, and title() capitalizes each word.', 'print(s.strip().title())'] });
  C({ id: 'str-replace', comp: 'strings', level: 2, kind: 'write', title: 'Swap a word', lesson: 'L-str-3',
    gen: function (r) { var w = r.sample(['cats', 'dogs', 'tea', 'coffee', 'rain', 'snow'], 2); return { old: w[0], nw: w[1] }; },
    prompt: function (p) { return 'Read a sentence. Print it with every "' + p.old + '" replaced by "' + p.nw + '".'; },
    starter: function () { return ''; },
    solution: function (p) { return 's = input()\nprint(s.replace("' + p.old + '", "' + p.nw + '"))'; },
    cases: function (p) { return [{ inputs: ['I like ' + p.old] }, { inputs: [p.old + ' and more ' + p.old] }, { inputs: ['nothing to change'] }]; },
    hints: ['There\u2019s a method that swaps text.', 's.replace(old, new) returns the new string.', 'print(s.replace("OLD", "NEW"))'] });
  C({ id: 'str-count', comp: 'strings', level: 2, kind: 'write', title: 'Count a letter', lesson: 'L-str-3',
    gen: function () { return {}; },
    prompt: function () { return 'Read a line of text, then a single letter. Print how many times that letter appears in the text.'; },
    starter: function () { return ''; },
    solution: function () { return 'text = input()\nch = input()\nprint(text.count(ch))'; },
    cases: function (p, r) { return many(r, 3, function () { var t = r.word() + ' ' + r.word(); return { inputs: [t, r.pick(t.replace(' ', '').split(''))] }; }); },
    hints: ['Read both inputs first.', 'Strings have a .count() method.', 'print(text.count(ch))'] });
  C({ id: 'str-initials', comp: 'strings', level: 3, kind: 'write', title: 'Initials', lesson: 'L-str-3',
    gen: function () { return {}; },
    prompt: function () { return 'Read a first and last name on one line, like "ada lovelace". Print the initials in capitals with dots: A.L.'; },
    starter: function () { return ''; },
    solution: function () { return 'parts = input().split()\nprint(parts[0][0].upper() + "." + parts[1][0].upper() + ".")'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: [r.name().toLowerCase() + ' ' + r.pick(['lee', 'diaz', 'khan', 'moore', 'ng'])] }; }); },
    hints: ['split() breaks the line into a list of words.', 'parts[0][0] is the first letter of the first word.', 'parts[0][0].upper() + "." + parts[1][0].upper() + "."'] });
  C({ id: 'str-email', comp: 'strings', level: 3, kind: 'write', title: 'Split an email', lesson: 'L-str-3',
    gen: function () { return {}; },
    prompt: function () { return 'Read an email address. Print two lines:\nUser: <part before @>\nDomain: <part after @>'; },
    starter: function () { return ''; },
    solution: function () { return 'email = input()\nparts = email.split("@")\nprint("User:", parts[0])\nprint("Domain:", parts[1])'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: [r.name().toLowerCase() + r.int(1, 99) + '@' + r.pick(['mail.com', 'wgu.edu', 'site.org'])] }; }); },
    hints: ['Split the text at the @ symbol.', 'email.split("@") gives a list of 2 parts.', 'user, domain = email.split("@")'] });
  C({ id: 'str-fstring-fix', comp: 'strings', level: 2, kind: 'fix', title: 'Fix the f-string', lesson: 'L-str-4',
    gen: function () { return {}; },
    prompt: function () { return 'This should print: <name> scored <score> points. Instead it prints the braces literally. Fix it.'; },
    starter: function () { return 'name = input()\nscore = int(input())\nprint("{name} scored {score} points")'; },
    solution: function () { return 'name = input()\nscore = int(input())\nprint(f"{name} scored {score} points")'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: [r.name(), String(r.int(0, 100))] }; }); },
    hints: ['Run it and compare the output with what\u2019s expected.', 'Something is missing right before the opening quote.', 'print(f"{name} scored {score} points")'] });
  C({ id: 'str-money', comp: 'strings', level: 2, kind: 'write', title: 'Price tag', lesson: 'L-str-4',
    gen: function () { return {}; },
    prompt: function () { return 'Read an item name and a price (decimal). Print: <item> costs $<price with exactly 2 decimals>'; },
    starter: function () { return ''; },
    solution: function () { return 'item = input()\nprice = float(input())\nprint(f"{item} costs ${price:.2f}")'; },
    cases: function (p, r) { return [{ inputs: [r.item(), String(r.int(1, 50))] }, { inputs: [r.item(), String(r.int(1, 50)) + '.5'] }, { inputs: [r.item(), String(r.float(1, 99, 2))] }]; },
    hints: ['Convert the price with float().', 'Inside an f-string, {price:.2f} always shows 2 decimals.', 'print(f"{item} costs ${price:.2f}")'] });

  // ================= Branching =================
  C({ id: 'br-evenodd', comp: 'branch', level: 1, kind: 'write', title: 'Even or odd', lesson: 'L-br-1',
    gen: function (r) { return { e: r.pick(['even', 'Even']), o: null }; },
    prompt: function (p) { return 'Read a whole number. Print ' + p.e + ' if it\u2019s even, otherwise ' + (p.e === 'even' ? 'odd' : 'Odd') + '.'; },
    starter: function () { return 'n = int(input())\n'; },
    solution: function (p) { return 'n = int(input())\nif n % 2 == 0:\n    print("' + p.e + '")\nelse:\n    print("' + (p.e === 'even' ? 'odd' : 'Odd') + '")'; },
    cases: function (p, r) { return [{ inputs: [String(r.int(1, 99) * 2)] }, { inputs: [String(r.int(1, 99) * 2 + 1)] }, { inputs: ['0'] }]; },
    hints: ['Even numbers have no remainder when divided by 2.', 'Check n % 2 == 0 in an if, and use else for the rest.', 'if n % 2 == 0:\n    print("even")\nelse:\n    print("odd")'] });
  C({ id: 'br-pass', comp: 'branch', level: 1, kind: 'write', title: 'Pass or fail', lesson: 'L-br-1',
    gen: function (r) { return { cut: r.pick([60, 65, 70, 75]) }; },
    prompt: function (p) { return 'Read a score (whole number). Print Pass if it\u2019s ' + p.cut + ' or more, otherwise Fail.'; },
    starter: function () { return ''; },
    solution: function (p) { return 's = int(input())\nif s >= ' + p.cut + ':\n    print("Pass")\nelse:\n    print("Fail")'; },
    cases: function (p, r) { return [{ inputs: [String(p.cut)] }, { inputs: [String(p.cut - 1)] }, { inputs: [String(r.int(p.cut + 1, 100))] }]; },
    hints: ['"Or more" means >=.', 'One if and one else.', 'if s >= CUT:\n    print("Pass")\nelse:\n    print("Fail")'] });
  C({ id: 'br-grade', comp: 'branch', level: 2, kind: 'write', title: 'Letter grade', lesson: 'L-br-1',
    gen: function () { return {}; },
    prompt: function () { return 'Read a score (0\u2013100). Print the letter grade: A for 90+, B for 80\u201389, C for 70\u201379, D for 60\u201369, F below 60.'; },
    starter: function () { return ''; },
    solution: function () { return 's = int(input())\nif s >= 90:\n    print("A")\nelif s >= 80:\n    print("B")\nelif s >= 70:\n    print("C")\nelif s >= 60:\n    print("D")\nelse:\n    print("F")'; },
    cases: function (p, r) { return [{ inputs: ['90'] }, { inputs: [String(r.int(80, 89))] }, { inputs: ['70'] }, { inputs: [String(r.int(60, 69))] }, { inputs: [String(r.int(0, 59))] }]; },
    hints: ['Check from the top grade down.', 'Use if, then elif for each lower grade, then else for F.', 'if s >= 90:\n    print("A")\nelif s >= 80:\n    print("B")\n...'] });
  C({ id: 'br-max3', comp: 'branch', level: 2, kind: 'write', title: 'Biggest of three', lesson: 'L-br-2',
    gen: function () { return {}; },
    prompt: function () { return 'Read three whole numbers. Print the largest one, using if/elif/else (don\u2019t use max()).'; },
    starter: function () { return ''; },
    solution: function () { return 'a = int(input())\nb = int(input())\nc = int(input())\nif a >= b and a >= c:\n    print(a)\nelif b >= c:\n    print(b)\nelse:\n    print(c)'; },
    cases: function (p, r) { var x = r.int(50, 99), y = r.int(1, 49), z = r.int(1, 49); return [{ inputs: [String(x), String(y), String(z)] }, { inputs: [String(y), String(x), String(z)] }, { inputs: [String(y), String(z), String(x)] }, { inputs: ['5', '5', '5'] }]; },
    hints: ['a is the biggest if it\u2019s at least as big as both others.', 'Use and to check two comparisons at once.', 'if a >= b and a >= c:\n    print(a)\nelif b >= c:\n    print(b)\nelse:\n    print(c)'] });
  C({ id: 'br-leap', comp: 'branch', level: 3, kind: 'write', title: 'Leap year', lesson: 'L-br-2',
    gen: function () { return {}; },
    prompt: function () { return 'Read a year. A year is a leap year if it divides evenly by 4, EXCEPT years that divide by 100 aren\u2019t, UNLESS they also divide by 400. Print Leap year or Not a leap year.'; },
    starter: function () { return ''; },
    solution: function () { return 'y = int(input())\nif y % 400 == 0:\n    print("Leap year")\nelif y % 100 == 0:\n    print("Not a leap year")\nelif y % 4 == 0:\n    print("Leap year")\nelse:\n    print("Not a leap year")'; },
    cases: function (p, r) { return [{ inputs: ['2000'] }, { inputs: ['1900'] }, { inputs: [String(r.int(500, 506) * 4)] }, { inputs: [String(r.int(500, 506) * 4 + 1)] }]; },
    hints: ['Check the most specific rule first.', 'Order: % 400, then % 100, then % 4.', 'if y % 400 == 0: leap\nelif y % 100 == 0: not\nelif y % 4 == 0: leap\nelse: not'] });
  C({ id: 'br-ticket', comp: 'branch', level: 3, kind: 'write', title: 'Ticket price', lesson: 'L-br-2',
    gen: function (r) { return { base: r.pick([12, 14, 15]) }; },
    prompt: function (p) { return 'Read an age (whole number), then whether the person is a student (y or n). Children under 12 and seniors 65+ pay $5. Students aged 12\u201364 pay $8. Everyone else pays $' + p.base + '. Print: Price: $<amount>'; },
    starter: function () { return ''; },
    solution: function (p) { return 'age = int(input())\nstudent = input()\nif age < 12 or age >= 65:\n    price = 5\nelif student == "y":\n    price = 8\nelse:\n    price = ' + p.base + '\nprint(f"Price: ${price}")'; },
    cases: function (p, r) { return [{ inputs: [String(r.int(3, 11)), 'n'] }, { inputs: [String(r.int(65, 90)), 'y'] }, { inputs: [String(r.int(12, 64)), 'y'] }, { inputs: [String(r.int(12, 64)), 'n'] }]; },
    hints: ['Handle the $5 group first: young OR old.', 'Then check the student answer with == "y".', 'if age < 12 or age >= 65:\n    price = 5\nelif student == "y":\n    price = 8\nelse:\n    ...'] });
  C({ id: 'br-vowel', comp: 'branch', level: 2, kind: 'write', title: 'Vowel check', lesson: 'L-br-2',
    gen: function () { return {}; },
    prompt: function () { return 'Read a single letter (it could be uppercase). Print vowel if it\u2019s a, e, i, o or u, otherwise consonant.'; },
    starter: function () { return ''; },
    solution: function () { return 'ch = input()\nif ch.lower() in "aeiou":\n    print("vowel")\nelse:\n    print("consonant")'; },
    cases: function (p, r) { return [{ inputs: [r.pick(['a', 'e', 'i', 'o', 'u'])] }, { inputs: [r.pick(['A', 'E', 'O'])] }, { inputs: [r.pick(['b', 't', 'z'])] }, { inputs: [r.pick(['K', 'M'])] }]; },
    hints: ['in checks whether something is inside a string.', 'Lowercase the letter first so "A" counts.', 'if ch.lower() in "aeiou":'] });
  C({ id: 'br-temp', comp: 'branch', level: 2, kind: 'write', title: 'Weather words', lesson: 'L-br-1',
    gen: function (r) { return { lo: r.pick([50, 55, 60]), hi: r.pick([75, 80, 85]) }; },
    prompt: function (p) { return 'Read a temperature (whole number). Print cold if it\u2019s below ' + p.lo + ', hot if it\u2019s above ' + p.hi + ', otherwise mild.'; },
    starter: function () { return ''; },
    solution: function (p) { return 't = int(input())\nif t < ' + p.lo + ':\n    print("cold")\nelif t > ' + p.hi + ':\n    print("hot")\nelse:\n    print("mild")'; },
    cases: function (p, r) { return [{ inputs: [String(p.lo - 1)] }, { inputs: [String(p.lo)] }, { inputs: [String(p.hi)] }, { inputs: [String(p.hi + 1)] }]; },
    hints: ['Three outcomes means if, elif and else.', 'Be careful at the edges: "below" is <, and "above" is >.', 'if t < LO: cold\nelif t > HI: hot\nelse: mild'] });
  C({ id: 'br-order-fix', comp: 'branch', level: 2, kind: 'fix', title: 'Fix the grade order', lesson: 'L-br-1',
    gen: function () { return {}; },
    prompt: function () { return 'This should print A for 90+, B for 80\u201389, and C below 80. It runs, but a 95 gets the wrong grade. Fix the logic.'; },
    starter: function () { return 's = int(input())\nif s >= 80:\n    print("B")\nelif s >= 90:\n    print("A")\nelse:\n    print("C")'; },
    solution: function () { return 's = int(input())\nif s >= 90:\n    print("A")\nelif s >= 80:\n    print("B")\nelse:\n    print("C")'; },
    cases: function (p, r) { return [{ inputs: [String(r.int(90, 100))] }, { inputs: [String(r.int(80, 89))] }, { inputs: [String(r.int(0, 79))] }]; },
    hints: ['Trace it with 95: which condition is True first?', 'Only the first True block runs.', 'Check >= 90 before >= 80.'] });
  C({ id: 'br-login', comp: 'branch', level: 2, kind: 'write', title: 'Login check', lesson: 'L-br-2',
    gen: function (r) { return { user: r.name().toLowerCase(), pw: r.word() + r.int(10, 99) }; },
    prompt: function (p) { return 'Read a username, then a password. If both are right (username ' + p.user + ', password ' + p.pw + '), print Access granted. If only the username is right, print Wrong password. Otherwise print Unknown user.'; },
    starter: function () { return ''; },
    solution: function (p) { return 'u = input()\npw = input()\nif u == "' + p.user + '" and pw == "' + p.pw + '":\n    print("Access granted")\nelif u == "' + p.user + '":\n    print("Wrong password")\nelse:\n    print("Unknown user")'; },
    cases: function (p) { return [{ inputs: [p.user, p.pw] }, { inputs: [p.user, 'nope'] }, { inputs: ['guest', p.pw] }]; },
    hints: ['Check the "both right" case first.', 'Use and to require both.', 'if u == USER and pw == PW:\n    ...\nelif u == USER:\n    ...\nelse:\n    ...'] });
})();
D335.challengeById = function (id) { var all = D335.CHALLENGES.concat(D335.DIAGNOSTIC || []); for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i]; return null; };
// Build one concrete, randomized instance of a challenge.
D335.makeInstance = function (ch, seed) {
  var r = new Rng(seed), p = ch.gen ? ch.gen(r) : {};
  var cases = ch.cases(p, r).map(function (c, i) { return Object.assign({ seed: seed * 31 + i }, c); });
  return { key: ch.id + ':' + seed, id: ch.id, seed: seed, kind: ch.kind, comp: ch.comp, level: ch.level, title: ch.title,
    prompt: ch.prompt(p), starter: ch.starter ? ch.starter(p) : '', solution: ch.solution(p), cases: cases,
    hints: (ch.hintsFor ? ch.hintsFor(p) : ch.hints) || [], lesson: ch.lesson || null };
};
