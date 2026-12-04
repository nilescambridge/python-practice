// Functions: lessons + challenges. Level 1 = guided, 2 = independent, 3 = exam-style.
// Function problems are tested by calling your function with test values (see `append`).
(function () {
  var J = JSON.stringify;
  function C(o) { o.comp = o.comp || 'func'; D335.CHALLENGES.push(o); }
  function many(r, n, fn) { var a = []; for (var i = 0; i < n; i++) a.push(fn(i)); return a; }
  function S(n) { return String(n); }
  var NOTE = '\nThe tests call your function themselves, so you don’t need to call it.';

  D335.LESSONS.push(
    { id: 'L-func-1', comp: 'func', title: 'Defining and calling functions', body: [
      { p: 'A function is a named block of code you can run whenever you want. def creates it; writing its name with () runs (“calls”) it. Functions let you write something once and reuse it.' },
      { code: 'def say_hi():\n    print("Hi!")\n    print("Welcome.")\n\nsay_hi()\nsay_hi()', note: 'Defining a function doesn’t run it. Each call runs the whole indented block.' },
      { p: 'Parameters are the names in the parentheses. When you call the function, the values you pass in (arguments) are stored in those names.' },
      { code: 'def greet(name):\n    print("Hello, " + name + "!")\n\ngreet("Ada")\ngreet("Bo")', note: 'name is "Ada" during the first call and "Bo" during the second.' },
      { wrong: 'def greet(name)\n    print(name)', right: 'def greet(name):\n    print(name)', why: 'The def line ends with a colon and the body is indented.' },
      { wrong: 'greet("Ada")\ndef greet(name):\n    print(name)', right: 'def greet(name):\n    print(name)\ngreet("Ada")', why: 'Python reads top to bottom. Calling before the def gives a NameError.' },
      { check: 'def show(x):\n    print(x * 2)\n\nshow(4)\nshow("ab")' }
    ] },
    { id: 'L-func-2', comp: 'func', title: 'return: giving a value back', body: [
      { p: 'return sends a value back to whoever called the function. The call then “becomes” that value, so you can store it, print it or use it in math. return also ends the function right away.' },
      { code: 'def square(n):\n    return n * n\n\nresult = square(5)\nprint(result)\nprint(square(3) + 1)' },
      { p: 'print shows something on the screen. return hands a value back to the program. A function without return gives back None.' },
      { code: 'def add_print(a, b):\n    print(a + b)\n\ndef add_return(a, b):\n    return a + b\n\nx = add_print(2, 3)\ny = add_return(2, 3)\nprint(x, y)', note: 'add_print shows 5 but gives back None. add_return gives back 5.' },
      { wrong: 'def double(n):\n    print(n * 2)\n\ntotal = double(4) + 1', right: 'def double(n):\n    return n * 2\n\ntotal = double(4) + 1', why: 'double(4) returned None, and None + 1 is a TypeError. Use return when the caller needs the value.' },
      { p: 'A function can return early, for example inside an if.' },
      { code: 'def sign(n):\n    if n > 0:\n        return "positive"\n    if n < 0:\n        return "negative"\n    return "zero"\n\nprint(sign(-4))\nprint(sign(0))' },
      { check: 'def f(x):\n    return x + 10\n\nprint(f(1))\nprint(f(f(1)))' }
    ] },
    { id: 'L-func-3', comp: 'func', title: 'Default values and keyword arguments', body: [
      { p: 'A parameter can have a default value. If the caller leaves that argument out, the default is used. Parameters with defaults go after the ones without.' },
      { code: 'def greet(name, greeting="Hello"):\n    return greeting + ", " + name\n\nprint(greet("Ada"))\nprint(greet("Bo", "Hey"))' },
      { p: 'Positional arguments are matched by order. Keyword arguments are matched by name (name=value), so their order doesn’t matter.' },
      { code: 'def describe(item, price, qty=1):\n    return str(qty) + " x " + item + " @ $" + str(price)\n\nprint(describe("pen", 2))\nprint(describe(price=5, item="mug"))\nprint(describe("hat", 12, qty=3))' },
      { wrong: 'def f(a=1, b):\n    return a + b', right: 'def f(b, a=1):\n    return a + b', why: 'Parameters with defaults must come after parameters without them (SyntaxError otherwise).' },
      { wrong: 'describe(item="pen", 2)', right: 'describe("pen", 2) or describe(item="pen", price=2)', why: 'Once you use a keyword argument, everything after it in that call must also be a keyword argument.' },
      { code: 'def shout(text, loud=False):\n    if loud:\n        return text.upper() + "!"\n    return text\n\nprint(shout("hi"))\nprint(shout("hi", loud=True))', note: 'A True/False default is a common way to switch an option on.' },
      { check: 'def tag(text, mark="*"):\n    return mark + text + mark\n\nprint(tag("hi"))\nprint(tag("hi", mark="!"))' }
    ] },
    { id: 'L-func-4', comp: 'func', title: 'Scope and functions working together', body: [
      { p: 'Variables created inside a function are local: they exist only while the function runs. Code outside can’t see them. To get a value out, return it.' },
      { code: 'def make_total(prices):\n    total = 0\n    for p in prices:\n        total += p\n    return total\n\nanswer = make_total([3, 4, 5])\nprint(answer)', note: 'total lives inside make_total. The caller gets its value through return.' },
      { p: 'Functions can call other functions. Small functions that each do one job are easier to test and fix.' },
      { code: 'def tax(amount, rate=0.08):\n    return amount * rate\n\ndef total_with_tax(amount):\n    return round(amount + tax(amount), 2)\n\nprint(total_with_tax(50))' },
      { p: 'A function can return several values as a tuple, and the caller can unpack them.' },
      { code: 'def low_high(nums):\n    return min(nums), max(nums)\n\nlo, hi = low_high([7, 2, 9])\nprint(lo, hi)' },
      { check: 'def f(n):\n    n = n + 1\n    return n\n\nx = 5\ny = f(x)\nprint(x, y)' }
    ] }
  );

  // ---------- Level 1: guided ----------
  C({ id: 'func-square', level: 1, kind: 'write', title: 'Return a square', lesson: 'L-func-2',
    gen: function (r) { return { name: r.pick(['square', 'sq', 'squared']) }; },
    prompt: function (p) { return 'Write a function ' + p.name + '(n) that RETURNS n times n (don’t print inside it).' + NOTE; },
    starter: function (p) { return 'def ' + p.name + '(n):\n    '; },
    solution: function (p) { return 'def ' + p.name + '(n):\n    return n * n'; },
    cases: function (p, r) { return many(r, 3, function () { return { append: 'print(' + p.name + '(' + r.int(-9, 15) + '))' }; }).concat([{ append: 'print(' + p.name + '(3) + 1)' }]); },
    hints: ['The body needs a return line.', 'return sends the value back: return <expression>.', 'return n * n'] });
  C({ id: 'func-greet', level: 1, kind: 'write', title: 'A printing function', lesson: 'L-func-1',
    gen: function (r) { return { g: r.pick(['Hello', 'Welcome', 'Good morning']) }; },
    prompt: function (p) { return 'Write a function greet(name) that PRINTS: ' + p.g + ', <name>!' + NOTE; },
    starter: function () { return 'def greet(name):\n    '; },
    solution: function (p) { return 'def greet(name):\n    print(' + J(p.g + ', ') + ' + name + "!")'; },
    cases: function (p, r) { return many(r, 3, function () { return { append: 'greet(' + J(r.name()) + ')' }; }); },
    hints: ['This one prints instead of returning.', 'Join the greeting, the name and "!" with +.', 'print("GREETING, " + name + "!")'] });
  C({ id: 'func-area', level: 1, kind: 'write', title: 'Two parameters', lesson: 'L-func-2',
    gen: function () { return {}; },
    prompt: function () { return 'Write a function rect_area(width, height) that returns the area of a rectangle.' + NOTE; },
    starter: function () { return 'def rect_area(width, height):\n    '; },
    solution: function () { return 'def rect_area(width, height):\n    return width * height'; },
    cases: function (p, r) { return many(r, 3, function () { return { append: 'print(rect_area(' + r.int(1, 30) + ', ' + r.int(1, 30) + '))' }; }); },
    hints: ['Area is width times height.', 'Use return, not print.', 'return width * height'] });
  C({ id: 'func-fix-call', level: 1, kind: 'fix', title: 'Fix the order', lesson: 'L-func-1',
    gen: function (r) { return { w: r.word() }; },
    prompt: function (p) { return 'This program should print "' + p.w + '!" twice using the shout function, but it crashes with a NameError. Fix it.'; },
    starter: function (p) { return 'shout(' + J(p.w) + ')\nshout(' + J(p.w) + ')\n\ndef shout(word):\n    print(word + "!")'; },
    solution: function (p) { return 'def shout(word):\n    print(word + "!")\n\nshout(' + J(p.w) + ')\nshout(' + J(p.w) + ')'; },
    cases: function () { return [{ inputs: [] }]; },
    hints: ['Python reads from top to bottom.', 'The function is called before it exists.', 'Move the def block above the two calls.'] });

  // ---------- Level 2: independent ----------
  C({ id: 'func-bigger', level: 2, kind: 'write', title: 'The bigger one', lesson: 'L-func-2',
    gen: function () { return {}; },
    prompt: function () { return 'Write a function bigger(a, b) that returns the larger of two numbers, using if (not max()). If they’re equal, return either.' + NOTE; },
    starter: function () { return ''; },
    solution: function () { return 'def bigger(a, b):\n    if a > b:\n        return a\n    return b'; },
    cases: function (p, r) { return many(r, 3, function () { return { append: 'print(bigger(' + r.int(-20, 50) + ', ' + r.int(-20, 50) + '))' }; }).concat([{ append: 'print(bigger(7, 7))' }]); },
    hints: ['Compare a and b with an if.', 'You can return from inside the if; the line after it runs only if the if was False.', 'if a > b:\n    return a\nreturn b'] });
  C({ id: 'func-default', level: 2, kind: 'write', title: 'Default value', lesson: 'L-func-3',
    gen: function (r) { return { d: r.pick(['Hello', 'Hi', 'Welcome']) }; },
    prompt: function (p) { return 'Write make_greeting(name, greeting="' + p.d + '") that returns "<greeting>, <name>!".\nmake_greeting("Ada") → "' + p.d + ', Ada!"\nmake_greeting("Bo", "Hey") → "Hey, Bo!"' + NOTE; },
    starter: function () { return ''; },
    solution: function (p) { return 'def make_greeting(name, greeting=' + J(p.d) + '):\n    return greeting + ", " + name + "!"'; },
    cases: function (p, r) { return [{ append: 'print(make_greeting(' + J(r.name()) + '))' }, { append: 'print(make_greeting(' + J(r.name()) + ', "Yo"))' }, { append: 'print(make_greeting(greeting="Howdy", name=' + J(r.name()) + '))' }]; },
    hints: ['A default goes right in the def line: greeting="…".', 'Return the pieces joined with +.', 'def make_greeting(name, greeting="DEFAULT"):\n    return greeting + ", " + name + "!"'] });
  C({ id: 'func-vowels', level: 2, kind: 'write', title: 'Count inside a function', lesson: 'L-func-4',
    gen: function (r) { return { ch: r.pick(['a', 'e', 'o', 's', 't']) }; },
    prompt: function (p) { return 'Write count_letter(text, letter) that returns how many times letter appears in text, ignoring upper/lower case. Use a loop.' + NOTE; },
    starter: function () { return ''; },
    solution: function () { return 'def count_letter(text, letter):\n    count = 0\n    for ch in text.lower():\n        if ch == letter.lower():\n            count += 1\n    return count'; },
    cases: function (p, r) { return many(r, 3, function () { return { append: 'print(count_letter(' + J(r.word() + ' ' + r.word().toUpperCase()) + ', ' + J(r.pick(['a', 'E', 'o', 'T', 'r'])) + '))' }; }); },
    hints: ['Counter pattern: start at 0, add 1 on a match, return at the end.', 'Lower-case both the text and the letter before comparing.', 'for ch in text.lower():\n    if ch == letter.lower():\n        count += 1'] });
  C({ id: 'func-is-even', level: 2, kind: 'write', title: 'Return True or False', lesson: 'L-func-2',
    gen: function (r) { return { d: r.pick([2, 3, 5]) }; },
    prompt: function (p) { return 'Write divisible(n) that returns True if n is divisible by ' + p.d + ', otherwise False.' + NOTE; },
    starter: function () { return ''; },
    solution: function (p) { return 'def divisible(n):\n    return n % ' + p.d + ' == 0'; },
    cases: function (p, r) { return many(r, 4, function (i) { return { append: 'print(divisible(' + (i === 0 ? p.d * r.int(1, 9) : r.int(1, 99)) + '))' }; }); },
    hints: ['n % d == 0 is already True or False.', 'You can return a comparison directly.', 'return n % D == 0'] });
  C({ id: 'func-fix-return', level: 2, kind: 'fix', title: 'Print vs return', lesson: 'L-func-2',
    gen: function (r) { return { rate: r.pick([0.1, 0.15, 0.2]) }; },
    prompt: function (p) { return 'tip(bill) should give back the tip (bill × ' + p.rate + ', rounded to 2 decimals) so the program can add it to the bill. The program crashes with a TypeError. Fix the function.'; },
    starter: function (p) { return 'def tip(bill):\n    print(round(bill * ' + p.rate + ', 2))\n\nbill = float(input())\ntotal = bill + tip(bill)\nprint("Total:", round(total, 2))'; },
    solution: function (p) { return 'def tip(bill):\n    return round(bill * ' + p.rate + ', 2)\n\nbill = float(input())\ntotal = bill + tip(bill)\nprint("Total:", round(total, 2))'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: [S(r.float(5, 120, 2))] }; }); },
    hints: ['What does tip(bill) give back right now?', 'A function with no return gives back None, and float + None crashes.', 'Change print(...) to return ...'] });
  C({ id: 'func-convert', level: 2, kind: 'write', title: 'Converter', lesson: 'L-func-2',
    gen: function (r) { return r.pick([{ fn: 'c_to_f', d: 'Celsius to Fahrenheit (F = C × 9 / 5 + 32)', e: 'c * 9 / 5 + 32' }, { fn: 'km_to_miles', d: 'kilometers to miles (miles = km × 0.621371)', e: 'km * 0.621371', arg: 'km' }, { fn: 'kg_to_lb', d: 'kilograms to pounds (lb = kg × 2.20462)', e: 'kg * 2.20462', arg: 'kg' }]); },
    prompt: function (p) { return 'Write ' + p.fn + '(' + (p.arg || 'c') + ') that converts ' + p.d + ' and returns the result rounded to 1 decimal place.' + NOTE; },
    starter: function () { return ''; },
    solution: function (p) { return 'def ' + p.fn + '(' + (p.arg || 'c') + '):\n    return round(' + p.e + ', 1)'; },
    cases: function (p, r) { return many(r, 3, function () { return { append: 'print(' + p.fn + '(' + r.int(-10, 100) + '))' }; }); },
    hints: ['Write the formula with the parameter name.', 'Wrap it in round(…, 1) and return it.', 'return round(FORMULA, 1)'] });
  C({ id: 'func-fix-args', level: 2, kind: 'fix', title: 'Arguments in the wrong order', lesson: 'L-func-3',
    gen: function () { return {}; },
    prompt: function () { return 'The program reads a name and an age and should print "<name> is <age> years old." twice: once with positional arguments and once with keyword arguments. Both calls are wrong. Fix the calls (not the function).'; },
    starter: function () { return 'def describe(name, age):\n    return name + " is " + str(age) + " years old."\n\nn = input()\na = int(input())\nprint(describe(a, n))\nprint(describe(name=a, age=n))'; },
    solution: function () { return 'def describe(name, age):\n    return name + " is " + str(age) + " years old."\n\nn = input()\na = int(input())\nprint(describe(n, a))\nprint(describe(name=n, age=a))'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: [r.name(), S(r.int(5, 90))] }; }); },
    hints: ['Positional arguments match the parameters in order: name first, then age.', 'With keywords, name= must get the name variable.', 'describe(n, a) and describe(name=n, age=a)'] });

  // ---------- Level 3: exam-style ----------
  C({ id: 'func-grades', level: 3, kind: 'write', title: 'Grade report', lesson: 'L-func-4',
    gen: function (r) { return { a: r.pick([90, 93]), b: r.pick([80, 83]), c: r.pick([70, 73]) }; },
    prompt: function (p) { return 'Write letter_grade(score) that returns "A" for ' + p.a + '+, "B" for ' + p.b + '+, "C" for ' + p.c + '+, otherwise "F".\nThen write the main program: read how many students, then for each read a name and a score (whole number) and print:\n<name>: <score> (<letter>)'; },
    starter: function () { return ''; },
    solution: function (p) { return 'def letter_grade(score):\n    if score >= ' + p.a + ':\n        return "A"\n    elif score >= ' + p.b + ':\n        return "B"\n    elif score >= ' + p.c + ':\n        return "C"\n    return "F"\n\nn = int(input())\nfor i in range(n):\n    name = input()\n    score = int(input())\n    print(name + ": " + str(score) + " (" + letter_grade(score) + ")")'; },
    cases: function (p, r) { return many(r, 3, function () { var n = r.int(1, 4), a = [S(n)]; for (var i = 0; i < n; i++) a.push(r.name(), S(r.pick([p.a, p.b, p.c, p.a - 1, r.int(40, 100)]))); return { inputs: a }; }); },
    hints: ['Two parts: the function (if/elif chain with returns) and a loop that uses it.', 'Check the highest cutoff first. In the loop, read the name, then int(input()) for the score.', 'print(name + ": " + str(score) + " (" + letter_grade(score) + ")")'] });
  C({ id: 'func-stats', comp: 'lists', level: 3, kind: 'write', title: 'Return several values', lesson: 'L-func-4',
    gen: function () { return {}; },
    prompt: function () { return 'Write summarize(numbers) that takes a list of numbers and returns three values: the lowest, the highest and the average rounded to 1 decimal.\nThen the main program reads whole numbers separated by spaces on one line, calls summarize, and prints:\nLow: <low>, High: <high>, Avg: <avg>'; },
    starter: function () { return ''; },
    solution: function () { return 'def summarize(numbers):\n    return min(numbers), max(numbers), round(sum(numbers) / len(numbers), 1)\n\nnums = [int(x) for x in input().split()]\nlow, high, avg = summarize(nums)\nprint("Low: " + str(low) + ", High: " + str(high) + ", Avg: " + str(avg))'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: [many(r, r.int(1, 6), function () { return S(r.int(-10, 99)); }).join(' ')] }; }); },
    hints: ['return a, b, c sends back a tuple; low, high, avg = summarize(...) unpacks it.', 'input().split() gives a list of strings; convert each with int() (a loop or a list comprehension).', 'nums = []\nfor x in input().split():\n    nums.append(int(x))'] });
  C({ id: 'func-receipt', level: 3, kind: 'write', title: 'Checkout with a default rate', lesson: 'L-func-3',
    gen: function (r) { return { rate: r.pick([0.06, 0.07, 0.0825]) }; },
    prompt: function (p) { return 'Write calc_total(subtotal, tax_rate=' + p.rate + ') that returns subtotal plus tax, rounded to 2 decimals.\nMain program: read prices (decimals) until the user types done, keeping a running total and a count. Print:\nItems: <count>\nTotal: <calc_total(running total)>\nTotal (no tax): <calc_total(running total, tax_rate=0)>'; },
    starter: function () { return ''; },
    solution: function (p) { return 'def calc_total(subtotal, tax_rate=' + p.rate + '):\n    return round(subtotal + subtotal * tax_rate, 2)\n\nsub = 0\ncount = 0\nline = input()\nwhile line != "done":\n    sub += float(line)\n    count += 1\n    line = input()\nprint("Items:", count)\nprint("Total:", calc_total(sub))\nprint("Total (no tax):", calc_total(sub, tax_rate=0))'; },
    cases: function (p, r) { return many(r, 3, function (i) { return { inputs: many(r, i === 0 ? 1 : r.int(2, 5), function () { return S(r.float(1, 60, 2)); }).concat(['done']) }; }); },
    hints: ['Sentinel loop for reading, function with a default for the math.', 'Keep a running total and a count. Call calc_total twice: once normally and once with tax_rate=0.', 'def calc_total(subtotal, tax_rate=RATE):\n    return round(subtotal + subtotal * tax_rate, 2)'] });
  C({ id: 'func-format-name', level: 3, kind: 'write', title: 'Keyword arguments', lesson: 'L-func-3',
    gen: function () { return {}; },
    prompt: function () { return 'Write format_name(first, last, middle="", upper=False).\n- It returns "<Last>, <First>" or, with a middle name, "<Last>, <First> <M>." (only the middle initial)\n- Each name is capitalized (first letter upper, rest lower).\n- If upper is True, the whole result is in capitals.\nExamples: format_name("ada", "LOVELACE") → "Lovelace, Ada"; format_name("john", "smith", middle="paul") → "Smith, John P."' + NOTE; },
    starter: function () { return ''; },
    solution: function () { return 'def format_name(first, last, middle="", upper=False):\n    result = last.capitalize() + ", " + first.capitalize()\n    if middle:\n        result += " " + middle[0].upper() + "."\n    if upper:\n        result = result.upper()\n    return result'; },
    cases: function (p, r) { var a = function () { return J(r.name().toLowerCase()); }; return [{ append: 'print(format_name(' + a() + ', ' + J(r.word().toUpperCase()) + '))' }, { append: 'print(format_name(' + a() + ', ' + J(r.word()) + ', middle=' + a() + '))' }, { append: 'print(format_name(' + a() + ', ' + J(r.word()) + ', upper=True))' }, { append: 'print(format_name(last=' + J(r.word()) + ', first=' + a() + ', middle="x", upper=True))' }]; },
    hints: ['Build the result step by step: the basic part first, then add the middle initial if there is one, then upper-case if asked.', '.capitalize() fixes the case of a name; middle[0] is its first letter. An empty string counts as False in an if.', 'result = last.capitalize() + ", " + first.capitalize()\nif middle:\n    result += " " + middle[0].upper() + "."'] });
  C({ id: 'func-discount', comp: 'lists', level: 3, kind: 'write', title: 'Functions with lists', lesson: 'L-func-4',
    gen: function (r) { return { pct: r.pick([10, 15, 20, 25]) }; },
    prompt: function (p) { return 'Write apply_discount(prices, percent=' + p.pct + ') that returns a NEW list where each price is reduced by percent % and rounded to 2 decimals. The original list must not change.\nMain program: read prices separated by spaces on one line, then print the discounted list, then the original list (both with print(list)).'; },
    starter: function () { return ''; },
    solution: function (p) { return 'def apply_discount(prices, percent=' + p.pct + '):\n    result = []\n    for price in prices:\n        result.append(round(price * (100 - percent) / 100, 2))\n    return result\n\nprices = [float(x) for x in input().split()]\nprint(apply_discount(prices))\nprint(prices)'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: [many(r, r.int(1, 5), function () { return S(r.int(5, 200)); }).join(' ')] }; }); },
    hints: ['Make an empty list inside the function, append each new price, return it.', 'Price after a discount: price × (100 − percent) / 100. Convert the inputs with float().', 'result = []\nfor price in prices:\n    result.append(round(price * (100 - percent) / 100, 2))\nreturn result'] });
})();
