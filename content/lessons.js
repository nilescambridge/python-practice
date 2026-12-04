// Plain-English lessons. Block types:
//  {p}            a paragraph
//  {code, note}   an example you can run (output comes from real Python)
//  {wrong, right, why}  a common mistake
//  {check}        a quick check: predict what the code prints (graded by running it)
var D335 = globalThis.D335 = globalThis.D335 || {};
D335.LESSONS = [
  // ---------------- Intro
  { id: 'L-intro-1', comp: 'intro', title: 'print() and input()', body: [
    { p: 'A program is a list of instructions Python follows from top to bottom. print() shows something on the screen. input() waits for the user to type something and hands it back to your program.' },
    { code: 'print("Hello!")\nprint("Python", "is", "fun")', note: 'Commas inside print() put one space between each item.' },
    { code: 'name = input("What is your name? ")\nprint("Nice to meet you,", name)', inputs: ['Ada'], note: 'input() shows the question, waits, then the answer is stored in name. Here the answer is Ada.' },
    { p: 'input() ALWAYS gives you text (a string), even if the user types a number. You’ll convert it when you need math.' },
    { wrong: 'Print("hi")', right: 'print("hi")', why: 'Python is case-sensitive. print is lowercase.' },
    { wrong: 'print(Hello)', right: 'print("Hello")', why: 'Text needs quotes. Without them, Python looks for a variable called Hello.' },
    { p: 'print() has two optional settings. sep= is what goes BETWEEN the items (normally one space). end= is what goes after the last item (normally a new line). Write them inside the parentheses, after your items.' },
    { code: 'print("a", "b", "c")\nprint("a", "b", "c", sep=", ")\nprint("a", "b", "c", sep="-")\nprint("Loading", end="...")\nprint("done")', note: 'sep=", " puts a comma and a space between items. end="..." finishes the line with ... instead of a new line, so the next print continues on the same line.' },
    { code: 'first = input()\nsecond = input()\nprint(first, second, sep=" | ", end=" !\\n")', inputs: ['up', 'down'], note: 'The words come from input(), so the same code works for ANY words. You never type the actual test words into your code. The \\n at the end of end= starts a new line after the !.' },
    { wrong: 'print("up | down !")', right: 'print(first, second, sep=" | ", end=" !\\n")', why: 'Typing the example words only works for that one example. The tests use different words each time, so your code must print the variables.' },
    { check: 'print("A", "B")\nprint("C" + "D")' }
  ] },
  { id: 'L-intro-2', comp: 'intro', title: 'Scripts, syntax and indentation', body: [
    { p: 'A script is a .py file holding your program. Saving code in a script means you can run it again and again, and reuse it, instead of retyping it. You run a script with: python my_script.py' },
    { p: 'Syntax is Python’s grammar. Python won’t run a file with a syntax error anywhere in it. Missing quotes, brackets and colons are the usual suspects.' },
    { p: 'Indentation (spaces at the start of a line) is part of Python’s grammar. Normal lines start at the left edge. Lines inside an if, loop or function are indented 4 spaces. A stray space at the start of a normal line causes an IndentationError.' },
    { code: 'x = 5\nif x > 3:\n    print("big")\nprint("done")', note: 'The indented line belongs to the if. The last line isn’t indented, so it always runs.' },
    { wrong: 'name = "Ada"\n print(name)', right: 'name = "Ada"\nprint(name)', why: 'The second line has a stray space at the start, which causes an IndentationError (unexpected indent).' },
    { check: 'print("one")\nprint("two")\nprint("three")' }
  ] },
  // ---------------- Variables & expressions
  { id: 'L-expr-1', comp: 'expr', title: 'Variables and assignment', body: [
    { p: 'A variable is a named box that holds a value. The = sign means “put the value on the right into the box on the left.” It does not mean “equals” the way it does in math.' },
    { code: 'score = 10\nscore = score + 5\nprint(score)', note: 'Python works out the right side first (10 + 5 = 15), then stores 15 back in score.' },
    { p: 'Names can use letters, digits and _, can’t start with a digit, and are case-sensitive: total and Total are different boxes.' },
    { p: 'Numbers from the user: input() always gives text. Wrap it in int() for a whole number or float() for a decimal, so you can do math with it. (The Data types topic explains this in more depth.)' },
    { code: 'apples = int(input())\nprice = float(input())\nprint(apples * price)', inputs: ['3', '0.5'], note: 'int(input()) reads 3 as the number 3. float(input()) reads 0.5 as a decimal.' },
    { wrong: '10 = score', right: 'score = 10', why: 'The box goes on the left of =.' },
    { check: 'a = 4\nb = a\na = 9\nprint(b)' }
  ] },
  { id: 'L-expr-2', comp: 'expr', title: 'Arithmetic and operator order', body: [
    { p: '+ add, - subtract, * multiply, / divide (always gives a decimal), // whole-number division (drops the remainder), % remainder, ** power.' },
    { code: 'print(7 / 2)\nprint(7 // 2)\nprint(7 % 2)\nprint(2 ** 3)', note: '7 / 2 is 3.5. 7 // 2 is 3 (how many whole 2s fit in 7). 7 % 2 is 1 (what’s left over).' },
    { p: 'Order of operations: parentheses first, then **, then * / // %, then + and -. When in doubt, add parentheses.' },
    { code: 'print(2 + 3 * 4)\nprint((2 + 3) * 4)', note: 'Multiplication happens before addition unless parentheses say otherwise.' },
    { p: '// and % together split things into units: 135 minutes is 135 // 60 = 2 hours and 135 % 60 = 15 minutes.' },
    { wrong: 'average = a + b / 2', right: 'average = (a + b) / 2', why: 'Without parentheses, only b gets divided by 2.' },
    { check: 'print(17 // 5)\nprint(17 % 5)' }
  ] },
  { id: 'L-expr-3', comp: 'expr', title: 'The math module', body: [
    { p: 'A module is a toolbox of extra functions. import math at the top of your script gives you math.sqrt(), math.pi, math.ceil() (round up), math.floor() (round down) and more.' },
    { code: 'import math\nprint(math.sqrt(49))\nprint(math.ceil(4.1))\nprint(math.floor(4.9))\nprint(round(math.pi, 2))' },
    { p: 'round(x, 2) rounds to 2 decimal places, and round(x) rounds to a whole number. To always SHOW 2 decimals (like money: 5.50), use an f-string: f"{x:.2f}".' },
    { wrong: 'sqrt(16)', right: 'math.sqrt(16)', why: 'After import math, write math. before the function name.' },
    { p: 'To show EXACTLY 2 decimals (like money), use an f-string: put f before the quote and the value in { } with :.2f after it. round(x, 2) drops trailing zeros (4.5 stays 4.5), but :.2f always shows two (4.50). f-strings are covered fully in the Strings topic.' },
    { code: 'import math\nr = 2.0\narea = math.pi * r ** 2\nprint(f"Area: {area:.2f}")\nprint(f"Price: ${4.5:.2f}")' },
    { check: 'import math\nprint(math.ceil(2.01))\nprint(math.floor(2.99))' }
  ] },
  // ---------------- Types
  { id: 'L-types-1', comp: 'types', title: 'Data types', body: [
    { p: 'Every value has a type. str is text in quotes. int is a whole number. float is a number with a decimal point. bool is True or False. type() tells you which one you have.' },
    { code: 'print(type("7"))\nprint(type(7))\nprint(type(7.0))\nprint(type(7 > 3))' },
    { p: 'Types change what operators do. + adds numbers but glues strings together. * repeats a string.' },
    { code: 'print(3 + 4)\nprint("3" + "4")\nprint("ab" * 3)' },
    { check: 'print("5" * 2)\nprint(5 * 2)' }
  ] },
  { id: 'L-types-2', comp: 'types', title: 'Converting types', body: [
    { p: 'int("12") turns text into a whole number, float("2.5") into a decimal, and str(12) turns a number into text. Since input() always gives text, convert right away when you need numbers.' },
    { code: 'age = int(input("Age? "))\nprint(age + 1)', inputs: ['36'], note: 'Without int(), age would be the text "36", and age + 1 would crash.' },
    { code: 'price = float(input())\nprint(price * 2)', inputs: ['4.25'] },
    { p: 'int() on a float chops the decimal off (int(7.9) is 7). round() rounds (round(7.9) is 8). int("3.5") is an error, because the text has a decimal point. Use float() for that.' },
    { wrong: 'print("Age: " + age)', right: 'print("Age: " + str(age))  or  print(f"Age: {age}")', why: 'You can’t + text and a number. Convert first, or use an f-string.' },
    { check: 'x = "8"\nprint(int(x) + 2)\nprint(x + "2")' }
  ] },
  // ---------------- Strings
  { id: 'L-str-1', comp: 'strings', title: 'Indexing and length', body: [
    { p: 'A string is a row of characters. Each one has a position number (an index) starting at 0. word[0] is the first character, and word[-1] is the last. len(word) counts the characters, spaces included.' },
    { code: 'word = "python"\nprint(word[0])\nprint(word[2])\nprint(word[-1])\nprint(len(word))' },
    { wrong: 'word[6] for "python"', right: 'word[5] or word[-1]', why: '"python" has positions 0 to 5. Position 6 gives an IndexError.' },
    { check: 'city = "Austin"\nprint(city[1])\nprint(len(city))' }
  ] },
  { id: 'L-str-2', comp: 'strings', title: 'Slicing', body: [
    { p: 'A slice takes a piece of a string: s[start:stop] goes from start up to, but NOT including, stop. Leave start out to begin at 0, and leave stop out to go to the end. s[::-1] reverses the string.' },
    { code: 's = "summer"\nprint(s[0:3])\nprint(s[3:])\nprint(s[:2])\nprint(s[::-1])', note: 's[0:3] is positions 0, 1 and 2, so "sum".' },
    { p: 'A handy pattern: the last 3 characters are s[-3:].' },
    { check: 'w = "garden"\nprint(w[1:4])\nprint(w[-2:])' }
  ] },
  { id: 'L-str-3', comp: 'strings', title: 'String methods', body: [
    { p: 'Methods are tools attached to a value, used with a dot. They give you a NEW string; the original doesn’t change (strings are immutable).' },
    { code: 's = "  Hello World  "\nprint(s.strip())\nprint(s.upper())\nprint(s.lower())\nprint(s.strip().replace("World", "Ada"))\nprint("a,b,c".split(","))\nprint("-".join(["x", "y", "z"]))\nprint("banana".count("a"))\nprint("banana".find("n"))\nprint("hELLO".capitalize())' },
    { p: 'strip() removes spaces at both ends. upper() and lower() change case. title() capitalizes each word. replace(old, new) swaps text. split() breaks a string into a list of words. join() glues a list back together. count() counts, and find() gives the first position (or -1). capitalize() makes the first letter upper case and the rest lower case.' },
    { wrong: 's.upper  (no parentheses)', right: 's.upper()', why: 'Methods need () to actually run.' },
    { check: 'print("hello there".title())\nprint("a b c".split())' }
  ] },
  { id: 'L-str-4', comp: 'strings', title: 'Formatting with f-strings', body: [
    { p: 'Put f before the opening quote and you can drop values into { } slots. No str() needed. Inside the braces, :.2f shows exactly 2 decimals.' },
    { code: 'name = "Ada"\ntotal = 7.5\nprint(f"{name} owes ${total:.2f}")\nprint(f"{name} has {len(name)} letters")' },
    { wrong: 'print("Hi {name}")', right: 'print(f"Hi {name}")', why: 'Without the f, Python prints {name} literally.' },
    { check: 'x = 3\nprint(f"{x} squared is {x ** 2}")\nprint(f"{2/3:.2f}")' }
  ] },
  // ---------------- Branching
  { id: 'L-br-1', comp: 'branch', title: 'if / elif / else', body: [
    { p: 'if runs a block only when its condition is True. elif checks another condition if everything above was False. else catches everything left over. Python checks top to bottom and runs ONLY the first True block.' },
    { code: 'score = 85\nif score >= 90:\n    print("A")\nelif score >= 80:\n    print("B")\nelse:\n    print("C or lower")', note: '85 >= 90 is False, and 85 >= 80 is True, so it prints B and skips the rest.' },
    { p: 'Every if, elif and else line ends with a colon, and the lines inside are indented 4 spaces.' },
    { wrong: 'if score >= 60:\n    print("D")\nelif score >= 90:\n    print("A")', right: 'Check the strictest condition first (>= 90 before >= 60)', why: 'A 95 would match >= 60 first and wrongly print D. Order matters.' },
    { check: 'n = 7\nif n > 10:\n    print("big")\nelif n > 5:\n    print("medium")\nelse:\n    print("small")' }
  ] },
  { id: 'L-br-2', comp: 'branch', title: 'Comparisons and logic', body: [
    { p: 'Comparisons: == equal, != not equal, <, >, <=, >=. Each gives True or False. Combine them: and means BOTH must be True, or means AT LEAST ONE is True, and not flips True and False. in checks whether something is inside a string or list.' },
    { code: 'age = 20\nprint(age >= 18 and age < 65)\nprint(age < 13 or age > 64)\nprint(not age > 18)\nprint("a" in "cat")\nprint("Sat" in ["Sat", "Sun"])' },
    { wrong: 'if day == "Sat" or "Sun":', right: 'if day == "Sat" or day == "Sun":  or  if day in ["Sat", "Sun"]:', why: 'Each side of or must be a full comparison. A bare "Sun" always counts as True.' },
    { wrong: 'if x = 5:', right: 'if x == 5:', why: '= stores a value, and == compares.' },
    { check: 'x = 12\nprint(x > 10 and x % 2 == 0)\nprint(x < 5 or x == 12)' }
  ] }
];
D335.lessonsFor = function (comp) { return D335.LESSONS.filter(function (l) { return l.comp === comp; }); };
