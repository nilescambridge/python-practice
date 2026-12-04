// Diagnostic: 2 original items per WGU module (26 total). No hints. "Not learned yet" is a valid answer.
// Uses the same format as challenges. 'append' adds test code after yours (to call your function).
var D335 = globalThis.D335 = globalThis.D335 || {};
D335.DIAGNOSTIC = [];
(function () {
  function D(o) { o.diag = true; D335.DIAGNOSTIC.push(o); }
  function one(p, r, inputs) { return [{ inputs: inputs }]; }
  // intro
  D({ id: 'dg-intro-1', comp: 'intro', level: 1, kind: 'write', title: 'Say hi',
    prompt: function () { return 'Read a name with input(). Print: Hi <name>'; },
    solution: function () { return 'n = input()\nprint("Hi " + n)'; },
    cases: function (p, r) { return [{ inputs: [r.name()] }, { inputs: [r.name()] }]; } });
  D({ id: 'dg-intro-2', comp: 'intro', level: 2, kind: 'fix', title: 'Make it run',
    prompt: function () { return 'Fix this program so it runs and prints the word twice, on two lines.'; },
    starter: function () { return 'word = input()\nprint(word)\n    print(word)'; },
    solution: function () { return 'word = input()\nprint(word)\nprint(word)'; },
    cases: function (p, r) { return [{ inputs: [r.word()] }]; } });
  // expr
  D({ id: 'dg-expr-1', comp: 'expr', level: 2, kind: 'write', title: 'Seconds to minutes',
    prompt: function () { return 'Read a number of seconds (whole number). Print: <m> min <s> sec'; },
    solution: function () { return 't = int(input())\nprint(t // 60, "min", t % 60, "sec")'; },
    cases: function (p, r) { return [{ inputs: [String(r.int(61, 900))] }, { inputs: [String(r.int(1, 59))] }]; } });
  D({ id: 'dg-expr-2', comp: 'expr', level: 2, kind: 'write', title: 'Average of two',
    prompt: function () { return 'Read two decimal numbers. Print their average rounded to 1 decimal place.'; },
    solution: function () { return 'a = float(input())\nb = float(input())\nprint(round((a + b) / 2, 1))'; },
    cases: function (p, r) { return [{ inputs: [String(r.float(1, 40, 2)), String(r.float(1, 40, 2))] }, { inputs: ['3', '4'] }]; } });
  // types
  D({ id: 'dg-types-1', comp: 'types', level: 1, kind: 'write', title: 'Add two inputs',
    prompt: function () { return 'Read two whole numbers. Print their sum.'; },
    solution: function () { return 'a = int(input())\nb = int(input())\nprint(a + b)'; },
    cases: function (p, r) { return [{ inputs: [String(r.int(1, 99)), String(r.int(1, 99))] }, { inputs: ['10', '5'] }]; } });
  D({ id: 'dg-types-2', comp: 'types', level: 2, kind: 'write', title: 'Unique words',
    prompt: function () { return 'Read a line of words separated by spaces. Print how many DIFFERENT words it has (hint: a set keeps one of each).'; },
    solution: function () { return 'words = input().split()\nprint(len(set(words)))'; },
    cases: function (p, r) { var a = r.word(), b = r.word(); return [{ inputs: [a + ' ' + b + ' ' + a] }, { inputs: ['x y z x y'] }]; } });
  // branch
  D({ id: 'dg-branch-1', comp: 'branch', level: 1, kind: 'write', title: 'Sign of a number',
    prompt: function () { return 'Read a whole number. Print positive, negative or zero.'; },
    solution: function () { return 'n = int(input())\nif n > 0:\n    print("positive")\nelif n < 0:\n    print("negative")\nelse:\n    print("zero")'; },
    cases: function (p, r) { return [{ inputs: [String(r.int(1, 50))] }, { inputs: [String(-r.int(1, 50))] }, { inputs: ['0'] }]; } });
  D({ id: 'dg-branch-2', comp: 'branch', level: 2, kind: 'write', title: 'Weekend?',
    prompt: function () { return 'Read a day abbreviation like Mon or Sat. Print Weekend for Sat or Sun, otherwise Weekday.'; },
    solution: function () { return 'd = input()\nif d == "Sat" or d == "Sun":\n    print("Weekend")\nelse:\n    print("Weekday")'; },
    cases: function () { return [{ inputs: ['Sat'] }, { inputs: ['Sun'] }, { inputs: ['Wed'] }]; } });
  // loops
  D({ id: 'dg-loops-1', comp: 'loops', level: 1, kind: 'write', title: 'Count up',
    prompt: function () { return 'Read a whole number n. Print the numbers 1 to n, one per line.'; },
    solution: function () { return 'n = int(input())\nfor i in range(1, n + 1):\n    print(i)'; },
    cases: function (p, r) { return [{ inputs: [String(r.int(3, 7))] }, { inputs: ['1'] }]; } });
  D({ id: 'dg-loops-2', comp: 'loops', level: 2, kind: 'write', title: 'Running total',
    prompt: function () { return 'Read a count n, then read n whole numbers (one per line). Print their total.'; },
    solution: function () { return 'n = int(input())\ntotal = 0\nfor i in range(n):\n    total += int(input())\nprint(total)'; },
    cases: function (p, r) { var k = r.int(2, 5), a = [String(k)]; for (var i = 0; i < k; i++) a.push(String(r.int(1, 40))); return [{ inputs: a }, { inputs: ['0'] }]; } });
  // func
  D({ id: 'dg-func-1', comp: 'func', level: 1, kind: 'write', title: 'Square function',
    prompt: function () { return 'Define a function square(n) that RETURNS n times n. Don\u2019t print inside it, because the test calls your function and prints the result.'; },
    solution: function () { return 'def square(n):\n    return n * n'; },
    cases: function (p, r) { return [{ inputs: [], append: 'print(square(' + r.int(2, 12) + '))' }, { inputs: [], append: 'print(square(0))' }]; } });
  D({ id: 'dg-func-2', comp: 'func', level: 2, kind: 'write', title: 'Default greeting',
    prompt: function () { return 'Define greet(name, greeting="Hello") that RETURNS "<greeting>, <name>!". The tests call it with and without the greeting.'; },
    solution: function () { return 'def greet(name, greeting="Hello"):\n    return f"{greeting}, {name}!"'; },
    cases: function (p, r) { return [{ inputs: [], append: 'print(greet("' + r.name() + '"))' }, { inputs: [], append: 'print(greet("' + r.name() + '", greeting="Welcome"))' }]; } });
  // trouble
  D({ id: 'dg-trouble-1', comp: 'trouble', level: 2, kind: 'fix', title: 'Find the logic bug',
    prompt: function () { return 'This should print the price after a 20% discount, but the answer is wrong (there\u2019s no error message). Fix it.'; },
    starter: function () { return 'price = float(input())\nsale = price - 20\nprint(round(sale, 2))'; },
    solution: function () { return 'price = float(input())\nsale = price * 0.8\nprint(round(sale, 2))'; },
    cases: function (p, r) { return [{ inputs: [String(r.int(30, 200))] }, { inputs: ['50'] }]; } });
  D({ id: 'dg-trouble-2', comp: 'trouble', level: 2, kind: 'errname', title: 'Name that error',
    prompt: function () { return 'What type of error does this code raise? Pick its name from the list.'; },
    starter: function () { return 'items = ["a", "b", "c"]\nprint(items[3])'; },
    solution: function () { return 'items = ["a", "b", "c"]\nprint(items[3])'; },
    cases: function () { return [{ inputs: [] }]; } });
  // debug
  D({ id: 'dg-debug-1', comp: 'debug', level: 1, kind: 'fix', title: 'Fix the crash',
    prompt: function () { return 'This should print: You have <n> messages. Fix the crash.'; },
    starter: function () { return 'n = int(input())\nprint("You have " + n + " messages")'; },
    solution: function () { return 'n = int(input())\nprint("You have " + str(n) + " messages")'; },
    cases: function (p, r) { return [{ inputs: [String(r.int(1, 99))] }]; } });
  D({ id: 'dg-debug-2', comp: 'debug', level: 2, kind: 'fix', title: 'Off by one',
    prompt: function () { return 'This should print 1 to n (inclusive), one per line, but it stops one short. Fix it.'; },
    starter: function () { return 'n = int(input())\nfor i in range(1, n):\n    print(i)'; },
    solution: function () { return 'n = int(input())\nfor i in range(1, n + 1):\n    print(i)'; },
    cases: function (p, r) { return [{ inputs: [String(r.int(3, 6))] }]; } });
  // strings
  D({ id: 'dg-strings-1', comp: 'strings', level: 1, kind: 'write', title: 'Backwards',
    prompt: function () { return 'Read a word. Print it reversed.'; },
    solution: function () { return 'print(input()[::-1])'; },
    cases: function (p, r) { return [{ inputs: [r.word()] }, { inputs: [r.word()] }]; } });
  D({ id: 'dg-strings-2', comp: 'strings', level: 2, kind: 'write', title: 'Tidy title',
    prompt: function () { return 'Read a line with extra spaces at the ends. Print it trimmed and in Title Case, then its length after trimming, on two lines.'; },
    solution: function () { return 's = input().strip()\nprint(s.title())\nprint(len(s))'; },
    cases: function (p, r) { return [{ inputs: ['   ' + r.word() + ' ' + r.word() + '  '] }]; } });
  // lists
  D({ id: 'dg-lists-1', comp: 'lists', level: 1, kind: 'write', title: 'Largest and smallest',
    prompt: function () { return 'Read a line of whole numbers separated by spaces. Print the largest, then the smallest, on two lines.'; },
    solution: function () { return 'nums = [int(x) for x in input().split()]\nprint(max(nums))\nprint(min(nums))'; },
    cases: function (p, r) { return [{ inputs: [[r.int(1, 99), r.int(1, 99), r.int(1, 99), r.int(1, 99)].join(' ')] }]; } });
  D({ id: 'dg-lists-2', comp: 'lists', level: 2, kind: 'write', title: 'Price lookup',
    prompt: function () { return 'Use this dictionary: prices = {"hat": 20, "bag": 35, "mug": 9}. Read an item name. Print its price, or Not found if it isn\u2019t in the dictionary.'; },
    solution: function () { return 'prices = {"hat": 20, "bag": 35, "mug": 9}\nitem = input()\nprint(prices.get(item, "Not found"))'; },
    cases: function () { return [{ inputs: ['bag'] }, { inputs: ['lamp'] }]; } });
  // except
  D({ id: 'dg-except-1', comp: 'except', level: 1, kind: 'write', title: 'Safe number',
    prompt: function () { return 'Read a line. If it\u2019s a whole number, print it doubled. If int() fails, print Invalid number instead of crashing.'; },
    solution: function () { return 'try:\n    n = int(input())\n    print(n * 2)\nexcept ValueError:\n    print("Invalid number")'; },
    cases: function (p, r) { return [{ inputs: [String(r.int(1, 50))] }, { inputs: ['abc'] }]; } });
  D({ id: 'dg-except-2', comp: 'except', level: 2, kind: 'write', title: 'Safe division',
    prompt: function () { return 'Read two whole numbers a and b. Print a / b rounded to 2 places. If b is 0, print Cannot divide by zero (use try/except, not if).'; },
    solution: function () { return 'a = int(input())\nb = int(input())\ntry:\n    print(round(a / b, 2))\nexcept ZeroDivisionError:\n    print("Cannot divide by zero")'; },
    cases: function (p, r) { return [{ inputs: [String(r.int(1, 99)), String(r.int(1, 9))] }, { inputs: ['5', '0'] }]; } });
  // modules
  D({ id: 'dg-modules-1', comp: 'modules', level: 1, kind: 'write', title: 'Round up',
    prompt: function () { return 'Read a decimal number. Print it rounded UP to the next whole number using the math module.'; },
    solution: function () { return 'import math\nprint(math.ceil(float(input())))'; },
    cases: function (p, r) { return [{ inputs: [String(r.int(1, 20)) + '.2'] }, { inputs: ['7.0'] }]; } });
  D({ id: 'dg-modules-2', comp: 'modules', level: 2, kind: 'write', title: 'Import one function',
    prompt: function () { return 'Use from math import factorial. Read a whole number n and print n! (its factorial).'; },
    solution: function () { return 'from math import factorial\nprint(factorial(int(input())))'; },
    cases: function (p, r) { return [{ inputs: [String(r.int(3, 9))] }, { inputs: ['0'] }]; } });
  // files
  D({ id: 'dg-files-1', comp: 'files', level: 1, kind: 'write', title: 'Count lines in a file',
    prompt: function () { return 'A file named notes.txt exists. Open it and print how many lines it has.'; },
    solution: function () { return 'with open("notes.txt") as f:\n    lines = f.readlines()\nprint(len(lines))'; },
    cases: function (p, r) { var k = r.int(2, 6), t = []; for (var i = 0; i < k; i++) t.push(r.word()); return [{ inputs: [], files: { 'notes.txt': t.join('\n') + '\n' } }]; } });
  D({ id: 'dg-files-2', comp: 'files', level: 2, kind: 'write', title: 'Top scorer from CSV',
    prompt: function () { return 'A file scores.csv has a header row name,score and then one row per person. Use the csv module to print the name of the person with the highest score.'; },
    solution: function () { return 'import csv\nbest = None\nwith open("scores.csv", newline="") as f:\n    for row in csv.DictReader(f):\n        if best is None or int(row["score"]) > int(best["score"]):\n            best = row\nprint(best["name"])'; },
    cases: function (p, r) { var names = r.sample(['Ada', 'Bo', 'Cy', 'Dee', 'Eli'], 4), sc = r.sample([55, 61, 72, 88, 93, 47], 4); return [{ inputs: [], files: { 'scores.csv': 'name,score\n' + names.map(function (n, i) { return n + ',' + sc[i]; }).join('\n') + '\n' } }]; } });
})();
