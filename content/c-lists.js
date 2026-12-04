// Lists, dictionaries, tuples and sets: lessons + challenges.
// Level 1 = guided, 2 = independent, 3 = exam-style.
(function () {
  var J = JSON.stringify;
  function C(o) { o.comp = 'lists'; D335.CHALLENGES.push(o); }
  function many(r, n, fn) { var a = []; for (var i = 0; i < n; i++) a.push(fn(i)); return a; }
  function S(n) { return String(n); }

  D335.LESSONS.push(
    { id: 'L-list-1', comp: 'lists', title: 'Lists: making, reading, changing', body: [
      { p: 'A list holds several values in order, inside square brackets. Each item has an index starting at 0, just like characters in a string. len() tells you how many items there are.' },
      { code: 'colors = ["red", "green", "blue"]\nprint(colors[0])\nprint(colors[-1])\nprint(len(colors))' },
      { p: 'Lists are mutable: you can change them after making them. append() adds to the end, insert() adds at a position, remove() deletes the first matching value, pop() removes by index (the last item if you give none).' },
      { code: 'nums = [5, 3]\nnums.append(9)\nnums.insert(0, 1)\nprint(nums)\nnums.remove(3)\nlast = nums.pop()\nprint(nums, last)\nnums[0] = 100\nprint(nums)' },
      { p: 'Useful tools: sort() sorts the list itself, sorted() gives a new sorted list, in checks membership, sum/min/max work on numbers, and slicing works like strings.' },
      { code: 'scores = [70, 95, 82]\nprint(sorted(scores))\nprint(82 in scores)\nprint(sum(scores), max(scores))\nprint(scores[:2])' },
      { wrong: 'items = ["a", "b", "c"]\nprint(items[3])', right: 'print(items[2])  # or items[-1]', why: 'A list of 3 items has indexes 0, 1 and 2. Index 3 is an IndexError.' },
      { wrong: 'nums = [3, 1, 2]\nnums = nums.sort()\nprint(nums)', right: 'nums.sort()\nprint(nums)', why: 'sort() changes the list and returns None, so assigning its result wipes your list.' },
      { check: 'a = [1, 2, 3]\na.append(4)\na[1] = 20\nprint(a)\nprint(len(a))' }
    ] },
    { id: 'L-list-2', comp: 'lists', title: 'Looping over lists and building them', body: [
      { p: 'for item in my_list visits each item. When you also need the position, use enumerate().' },
      { code: 'fruits = ["apple", "kiwi", "plum"]\nfor i, f in enumerate(fruits):\n    print(i + 1, f)' },
      { p: 'A common pattern is building a new list: start empty, append in a loop.' },
      { code: 'words = ["sun", "moon", "sky"]\nlong_words = []\nfor w in words:\n    if len(w) > 3:\n        long_words.append(w.upper())\nprint(long_words)' },
      { p: 'split() turns a line of text into a list of strings. join() glues a list of strings back together.' },
      { code: 'line = "4 8 15"\nparts = line.split()\nnums = []\nfor p in parts:\n    nums.append(int(p))\nprint(nums, sum(nums))\nprint("-".join(parts))' },
      { p: 'A list comprehension builds a list in one line: [expression for item in list if condition]. It does the same as the loop above.' },
      { code: 'nums = [int(p) for p in "4 8 15".split()]\nsquares = [n * n for n in nums if n > 5]\nprint(squares)' },
      { check: 'vals = [3, 6, 9]\nout = []\nfor v in vals:\n    out.append(v // 3)\nprint(out)' }
    ] },
    { id: 'L-list-3', comp: 'lists', title: 'Dictionaries', body: [
      { p: 'A dictionary stores key → value pairs inside curly braces. You look things up by key instead of by position. Keys are usually strings or numbers and must be unique.' },
      { code: 'ages = {"Ada": 36, "Bo": 41}\nprint(ages["Ada"])\nages["Cy"] = 29\nages["Bo"] = 42\nprint(ages)\nprint(len(ages))' },
      { p: 'Looking up a missing key with [ ] is a KeyError. get() returns a default instead. in checks whether a key exists.' },
      { code: 'stock = {"pen": 4}\nprint(stock.get("cup", 0))\nprint("pen" in stock)\ndel stock["pen"]\nprint(stock)' },
      { p: 'Loop over keys and values together with items(). keys() and values() give just one side.' },
      { code: 'prices = {"tea": 3.5, "cake": 4.25}\nfor item, price in prices.items():\n    print(item, "costs", price)\nprint(sum(prices.values()))' },
      { p: 'Counting with a dictionary is one of the most useful patterns in Python.' },
      { code: 'counts = {}\nfor word in "a b a c b a".split():\n    counts[word] = counts.get(word, 0) + 1\nprint(counts)' },
      { wrong: 'd = {"x": 1}\nprint(d["y"])', right: 'print(d.get("y", 0))', why: '"y" isn’t a key, so d["y"] raises KeyError. get() lets you pick a default.' },
      { check: 'd = {"a": 1, "b": 2}\nd["a"] = d["a"] + 10\nd["c"] = 3\nprint(d)' }
    ] },
    { id: 'L-list-4', comp: 'lists', title: 'Tuples, sets and mutability', body: [
      { p: 'A tuple is like a list but immutable (it can’t be changed after it’s made). It uses parentheses. Tuples are good for fixed groups of values, like a point (x, y), and for returning several values from a function.' },
      { code: 'point = (3, 4)\nx, y = point\nprint(x, y)\nprint(point[0], len(point))' },
      { wrong: 'point = (3, 4)\npoint[0] = 5', right: 'point = (5, point[1])', why: 'Tuples are immutable: changing an item is a TypeError. Make a new tuple instead.' },
      { p: 'A set holds unique values with no order. Adding a duplicate does nothing. Sets are great for removing duplicates and for fast “is it in there?” checks.' },
      { code: 'tags = {"red", "blue"}\ntags.add("red")\ntags.add("green")\nprint(len(tags))\nprint(sorted(tags))\nprint(sorted(set([3, 1, 3, 2, 1])))', note: 'Sets have no fixed order, so sort them before printing when the order matters.' },
      { p: 'Mutable types (list, dict, set) can be changed in place. Immutable types (int, float, str, tuple) can’t — operations on them make new values. When two names point at the same list, changing it through one name changes what the other sees.' },
      { code: 'a = [1, 2]\nb = a\nb.append(3)\nprint(a)\nc = a.copy()\nc.append(4)\nprint(a, c)' },
      { check: 's = set("banana")\nprint(len(s))\nt = (1, 2, 3)\nprint(t[1:])' }
    ] }
  );

  // ---------- Level 1: guided ----------
  C({ id: 'list-shop', level: 1, kind: 'write', title: 'Build a list', lesson: 'L-list-1',
    gen: function () { return {}; },
    prompt: function () { return 'Read three items (one per line) into a list using append(). Then print the list, then print how many items it has.'; },
    starter: function () { return 'items = []\n'; },
    solution: function () { return 'items = []\nfor i in range(3):\n    items.append(input())\nprint(items)\nprint(len(items))'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: [r.item(), r.item(), r.word()] }; }); },
    hints: ['Call input() three times (a loop is tidy) and append each answer.', 'print(items) shows the list with brackets and quotes; len(items) counts it.', 'items.append(input())'] });
  C({ id: 'list-index', level: 1, kind: 'write', title: 'First, last, middle', lesson: 'L-list-1',
    gen: function () { return {}; },
    prompt: function () { return 'Read a line of words separated by spaces (at least 3). Using split(), print the first word, the last word and the number of words, each on its own line.'; },
    starter: function () { return 'words = input().split()\n'; },
    solution: function () { return 'words = input().split()\nprint(words[0])\nprint(words[-1])\nprint(len(words))'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: [many(r, r.int(3, 6), function () { return r.word(); }).join(' ')] }; }); },
    hints: ['split() already made the list for you.', 'Index 0 is the first item, -1 the last.', 'print(words[0])\nprint(words[-1])\nprint(len(words))'] });
  C({ id: 'dict-lookup', level: 1, kind: 'write', title: 'Look it up', lesson: 'L-list-3',
    gen: function (r) { var it = r.sample(['tea', 'cake', 'soup', 'pie', 'juice', 'toast'], 3); return { menu: [[it[0], r.int(2, 6)], [it[1], r.int(3, 9)], [it[2], r.int(4, 12)]] }; },
    prompt: function (p) { return 'This menu is already in your code as a dictionary. Read an item name. If it’s on the menu print "<item>: $<price>", otherwise print "Not on the menu".'; },
    starter: function (p) { return 'menu = {' + p.menu.map(function (m) { return J(m[0]) + ': ' + m[1]; }).join(', ') + '}\n'; },
    solution: function (p) { return 'menu = {' + p.menu.map(function (m) { return J(m[0]) + ': ' + m[1]; }).join(', ') + '}\nitem = input()\nif item in menu:\n    print(item + ": $" + str(menu[item]))\nelse:\n    print("Not on the menu")'; },
    cases: function (p) { return [{ inputs: [p.menu[0][0]] }, { inputs: [p.menu[2][0]] }, { inputs: ['pizza'] }]; },
    hints: ['Check the key exists first with in.', 'menu[item] gives the price; convert it with str() to join it to text.', 'if item in menu:\n    print(item + ": $" + str(menu[item]))'] });
  C({ id: 'list-fix-sort', level: 1, kind: 'fix', title: 'Fix the sort', lesson: 'L-list-1',
    gen: function () { return {}; },
    prompt: function () { return 'This reads numbers on one line and should print them sorted smallest to largest. It prints None. Fix it.'; },
    starter: function () { return 'nums = [int(x) for x in input().split()]\nnums = nums.sort()\nprint(nums)'; },
    solution: function () { return 'nums = [int(x) for x in input().split()]\nnums.sort()\nprint(nums)'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: [many(r, r.int(2, 6), function () { return S(r.int(-9, 50)); }).join(' ')] }; }); },
    hints: ['What does nums.sort() return?', 'sort() changes the list itself and returns None.', 'Just call nums.sort() without assigning, or use nums = sorted(nums).'] });

  // ---------- Level 2: independent ----------
  C({ id: 'list-filter', level: 2, kind: 'write', title: 'Keep some, drop some', lesson: 'L-list-2',
    gen: function (r) { return { lim: r.int(40, 70) }; },
    prompt: function (p) { return 'Read whole numbers separated by spaces. Build a new list of only the numbers that are ' + p.lim + ' or more, keeping their order. Print that list, then print how many were dropped.'; },
    starter: function () { return ''; },
    solution: function (p) { return 'nums = [int(x) for x in input().split()]\nkeep = []\nfor n in nums:\n    if n >= ' + p.lim + ':\n        keep.append(n)\nprint(keep)\nprint(len(nums) - len(keep))'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: [many(r, r.int(3, 8), function () { return S(r.int(10, 100)); }).join(' ')] }; }); },
    hints: ['Split and convert the input, then loop and append the ones that pass.', 'Dropped = total count − kept count.', 'if n >= LIMIT:\n    keep.append(n)'] });
  C({ id: 'dict-count', level: 2, kind: 'write', title: 'Count the words', lesson: 'L-list-3',
    gen: function () { return {}; },
    prompt: function () { return 'Read a line of words. Count how many times each word appears, ignoring case. Print one line per word, in alphabetical order:\n<word>: <count>'; },
    starter: function () { return ''; },
    solution: function () { return 'counts = {}\nfor w in input().lower().split():\n    counts[w] = counts.get(w, 0) + 1\nfor w in sorted(counts):\n    print(w + ": " + str(counts[w]))'; },
    cases: function (p, r) { return many(r, 3, function () { var ws = r.sample(['red', 'Blue', 'green', 'RED', 'blue', 'tan'], 4); return { inputs: [many(r, r.int(4, 9), function () { return r.pick(ws); }).join(' ')] }; }); },
    hints: ['Dictionary counting pattern: counts[w] = counts.get(w, 0) + 1.', 'Lower-case the line first. sorted(counts) gives the keys in alphabetical order.', 'for w in sorted(counts):\n    print(w + ": " + str(counts[w]))'] });
  C({ id: 'dict-update', level: 2, kind: 'write', title: 'Update the inventory', lesson: 'L-list-3',
    gen: function (r) { return { start: r.sample(['apples', 'bread', 'eggs', 'milk', 'rice'], 3).map(function (k) { return [k, r.int(0, 12)]; }) }; },
    prompt: function (p) { return 'The inventory dictionary is in your code. Read lines like "eggs 5" (item and amount to ADD) until the user types done. New items are added to the dictionary. Then print every item and amount in alphabetical order as "<item> <amount>".'; },
    starter: function (p) { return 'inventory = {' + p.start.map(function (m) { return J(m[0]) + ': ' + m[1]; }).join(', ') + '}\n'; },
    solution: function (p) { return 'inventory = {' + p.start.map(function (m) { return J(m[0]) + ': ' + m[1]; }).join(', ') + '}\nline = input()\nwhile line != "done":\n    item, amount = line.split()\n    inventory[item] = inventory.get(item, 0) + int(amount)\n    line = input()\nfor item in sorted(inventory):\n    print(item, inventory[item])'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: many(r, r.int(0, 4), function () { return r.pick(['apples', 'eggs', 'jam', 'tea', 'rice']) + ' ' + r.int(1, 9); }).concat(['done']) }; }); },
    hints: ['Sentinel loop; split each line into the item and the amount.', 'get(item, 0) handles items that aren’t there yet. Remember int() for the amount.', 'item, amount = line.split()\ninventory[item] = inventory.get(item, 0) + int(amount)'] });
  C({ id: 'set-unique', level: 2, kind: 'write', title: 'Unique visitors', lesson: 'L-list-4',
    gen: function () { return {}; },
    prompt: function () { return 'Read a line of visitor names separated by spaces (names can repeat). Print the number of different visitors, then the different names in alphabetical order separated by ", ".'; },
    starter: function () { return ''; },
    solution: function () { return 'names = set(input().split())\nprint(len(names))\nprint(", ".join(sorted(names)))'; },
    cases: function (p, r) { return many(r, 3, function () { var pool = r.sample(['Ada', 'Bo', 'Cy', 'Dee', 'Eli', 'Fay'], 4); return { inputs: [many(r, r.int(2, 8), function () { return r.pick(pool); }).join(' ')] }; }); },
    hints: ['A set throws away duplicates for you.', 'len() counts the set; sorted() turns it into an ordered list.', '", ".join(sorted(names))'] });
  C({ id: 'list-fix-alias', level: 2, kind: 'fix', title: 'Fix the shared list', lesson: 'L-list-4',
    gen: function (r) { return { bonus: r.int(2, 10) }; },
    prompt: function (p) { return 'This reads scores, then prints the original scores and the curved scores (+' + p.bonus + ' each). But the original list changes too. Fix it so the first line shows the scores as typed.'; },
    starter: function (p) { return 'scores = [int(x) for x in input().split()]\ncurved = scores\nfor i in range(len(curved)):\n    curved[i] += ' + p.bonus + '\nprint("Original:", scores)\nprint("Curved:", curved)'; },
    solution: function (p) { return 'scores = [int(x) for x in input().split()]\ncurved = scores.copy()\nfor i in range(len(curved)):\n    curved[i] += ' + p.bonus + '\nprint("Original:", scores)\nprint("Curved:", curved)'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: [many(r, r.int(2, 5), function () { return S(r.int(50, 95)); }).join(' ')] }; }); },
    hints: ['After curved = scores, how many lists exist?', 'Both names point to the SAME list. Changing one changes “both”.', 'curved = scores.copy()  (or list(scores), or scores[:])'] });
  C({ id: 'tuple-points', level: 2, kind: 'write', title: 'Tuples of points', lesson: 'L-list-4',
    gen: function () { return {}; },
    prompt: function () { return 'Read how many points, then each point as "x y" on its own line. Store each as a tuple (x, y) of ints in a list. Print the list of tuples, then the point furthest to the right (largest x; if tied, the first one).'; },
    starter: function () { return ''; },
    solution: function () { return 'n = int(input())\npoints = []\nfor i in range(n):\n    x, y = input().split()\n    points.append((int(x), int(y)))\nprint(points)\nbest = points[0]\nfor pt in points:\n    if pt[0] > best[0]:\n        best = pt\nprint(best)'; },
    cases: function (p, r) { return many(r, 3, function () { var n = r.int(1, 4); return { inputs: [S(n)].concat(many(r, n, function () { return r.int(-9, 9) + ' ' + r.int(-9, 9); })) }; }); },
    hints: ['(int(x), int(y)) makes a tuple.', 'Track the best point so far and compare pt[0] (its x).', 'points.append((int(x), int(y)))'] });
  C({ id: 'list-second', level: 2, kind: 'write', title: 'Second highest', lesson: 'L-list-1',
    gen: function () { return {}; },
    prompt: function () { return 'Read whole numbers separated by spaces (at least two different values). Print the second-highest DIFFERENT value. Example: 5 9 9 2 → 5'; },
    starter: function () { return ''; },
    solution: function () { return 'nums = sorted(set(int(x) for x in input().split()))\nprint(nums[-2])'; },
    cases: function (p, r) { return many(r, 4, function (i) { var a = many(r, r.int(2, 6), function () { return S(r.int(1, 20)); }); if (i === 0) a = ['7', '7', '3']; if (new Set(a).size < 2) a.push('99'); return { inputs: [a.join(' ')] }; }); },
    hints: ['Duplicates matter here — a set removes them.', 'Sort the unique values; the second-highest is near the end.', 'nums = sorted(set(...))\nprint(nums[-2])'] });

  // ---------- Level 3: exam-style ----------
  C({ id: 'dict-gradebook', level: 3, kind: 'write', title: 'Gradebook', lesson: 'L-list-3',
    gen: function () { return {}; },
    prompt: function () { return 'Read lines like "Ada 88" (name and score) until the user types end. A student can appear more than once. Store all scores per student in a dictionary of lists. Then print, in alphabetical order by name:\n<name>: <number of scores> scores, average <average rounded to 1 decimal>\nFinally print: Top: <name with the highest average> (first in alphabetical order if tied)'; },
    starter: function () { return ''; },
    solution: function () { return 'book = {}\nline = input()\nwhile line != "end":\n    name, score = line.split()\n    if name not in book:\n        book[name] = []\n    book[name].append(int(score))\n    line = input()\nbest = None\nbest_avg = -1\nfor name in sorted(book):\n    avg = round(sum(book[name]) / len(book[name]), 1)\n    print(name + ": " + str(len(book[name])) + " scores, average " + str(avg))\n    if avg > best_avg:\n        best_avg = avg\n        best = name\nprint("Top: " + best)'; },
    cases: function (p, r) { return many(r, 3, function () { var pool = r.sample(['Ada', 'Bo', 'Cy', 'Dee', 'Eli'], 3); return { inputs: many(r, r.int(1, 7), function () { return r.pick(pool) + ' ' + r.int(55, 100); }).concat(['end']) }; }); },
    hints: ['Dictionary whose values are lists: create an empty list the first time you see a name, then append.', 'Loop over sorted(book) to print; track the best average as you go (use > so the first alphabetical name wins ties).', 'if name not in book:\n    book[name] = []\nbook[name].append(int(score))'] });
  C({ id: 'list-matrix', level: 3, kind: 'write', title: 'Rows and columns', lesson: 'L-list-2',
    gen: function () { return {}; },
    prompt: function () { return 'Read the number of rows, then each row as whole numbers separated by spaces (all rows the same length). Store it as a list of lists. Print each row total as "Row <n>: <total>" (rows numbered from 1), then all column totals on one line separated by spaces.'; },
    starter: function () { return ''; },
    solution: function () { return 'n = int(input())\ngrid = []\nfor i in range(n):\n    grid.append([int(x) for x in input().split()])\nfor i, row in enumerate(grid):\n    print("Row " + str(i + 1) + ": " + str(sum(row)))\ncols = []\nfor c in range(len(grid[0])):\n    total = 0\n    for row in grid:\n        total += row[c]\n    cols.append(str(total))\nprint(" ".join(cols))'; },
    cases: function (p, r) { return many(r, 3, function () { var n = r.int(1, 4), w = r.int(1, 4); return { inputs: [S(n)].concat(many(r, n, function () { return many(r, w, function () { return S(r.int(0, 20)); }).join(' '); })) }; }); },
    hints: ['A list of lists: grid[row][col].', 'Row totals: sum(row). Column totals: for each column index c, add row[c] across every row (nested loop).', 'for c in range(len(grid[0])):\n    total = 0\n    for row in grid:\n        total += row[c]'] });
  C({ id: 'dict-invert', level: 3, kind: 'write', title: 'Group by category', lesson: 'L-list-3',
    gen: function () { return {}; },
    prompt: function () { return 'Read lines like "apple fruit" (an item and its category) until the user types stop. Print each category in alphabetical order with its items in alphabetical order, as:\n<category>: <item>, <item>, ...\nIgnore duplicate items within a category.'; },
    starter: function () { return ''; },
    solution: function () { return 'groups = {}\nline = input()\nwhile line != "stop":\n    item, cat = line.split()\n    if cat not in groups:\n        groups[cat] = set()\n    groups[cat].add(item)\n    line = input()\nfor cat in sorted(groups):\n    print(cat + ": " + ", ".join(sorted(groups[cat])))'; },
    cases: function (p, r) { var data = [['apple', 'fruit'], ['kiwi', 'fruit'], ['kale', 'veg'], ['leek', 'veg'], ['oat', 'grain'], ['rice', 'grain'], ['plum', 'fruit']]; return many(r, 3, function () { return { inputs: many(r, r.int(1, 7), function () { return r.pick(data).join(' '); }).concat(['stop']) }; }); },
    hints: ['Map each category to a collection of its items. A set ignores duplicates.', 'Create the set the first time you see a category (if cat not in groups: groups[cat] = set()).', 'for cat in sorted(groups):\n    print(cat + ": " + ", ".join(sorted(groups[cat])))'] });
  C({ id: 'list-cart', level: 3, kind: 'write', title: 'Shopping cart', lesson: 'L-list-2',
    gen: function (r) { return { cur: r.pick(['$', '€', '£']) }; },
    prompt: function (p) { return 'Prices are in your code as a dictionary. Read commands until "checkout":\n- "add <item>" adds the item to the cart list (print "Unknown item" if it isn’t in prices)\n- "remove <item>" removes ONE of that item (print "Not in cart" if it isn’t there)\nAt checkout print each different item in the cart in alphabetical order as "<item> x<count>", then "Total: ' + p.cur + '<total with 2 decimals>".'; },
    starter: function () { return 'prices = {"pen": 1.5, "pad": 3.25, "ink": 4.0, "tape": 2.75}\ncart = []\n'; },
    solution: function (p) { return 'prices = {"pen": 1.5, "pad": 3.25, "ink": 4.0, "tape": 2.75}\ncart = []\ncmd = input()\nwhile cmd != "checkout":\n    action, item = cmd.split()\n    if action == "add":\n        if item in prices:\n            cart.append(item)\n        else:\n            print("Unknown item")\n    elif action == "remove":\n        if item in cart:\n            cart.remove(item)\n        else:\n            print("Not in cart")\n    cmd = input()\ntotal = 0\nfor item in sorted(set(cart)):\n    print(item + " x" + str(cart.count(item)))\n    total += prices[item] * cart.count(item)\nprint(f"Total: ' + p.cur + '{total:.2f}")'; },
    cases: function (p, r) { return many(r, 3, function () { return { inputs: many(r, r.int(2, 8), function () { return r.pick(['add', 'add', 'add', 'remove']) + ' ' + r.pick(['pen', 'pad', 'ink', 'tape', 'cup']); }).concat(['checkout']) }; }); },
    hints: ['Split each command into the action and the item, then branch on the action.', 'cart.count(item) counts copies; loop over sorted(set(cart)) for the summary. Two decimals: an f-string with {total:.2f}.', 'action, item = cmd.split()\nif action == "add":\n    ...\nelif action == "remove":\n    ...'] });
  C({ id: 'list-fix-loop-remove', level: 3, kind: 'fix', title: 'Fix the cleanup', lesson: 'L-list-2',
    gen: function () { return {}; },
    prompt: function () { return 'This should read whole numbers and remove every negative number, then print the list. It misses some negatives when two are next to each other. Fix it (hint: don’t remove items from a list while looping over it).'; },
    starter: function () { return 'nums = [int(x) for x in input().split()]\nfor n in nums:\n    if n < 0:\n        nums.remove(n)\nprint(nums)'; },
    solution: function () { return 'nums = [int(x) for x in input().split()]\nnums = [n for n in nums if n >= 0]\nprint(nums)'; },
    cases: function (p, r) { return [{ inputs: ['3 -1 -2 5'] }].concat(many(r, 2, function () { return { inputs: ['-' + r.int(1, 9) + ' -' + r.int(1, 9) + ' ' + many(r, r.int(1, 4), function () { return S(r.int(-9, 9)); }).join(' ')] }; })); },
    hints: ['Trace it with 3 -1 -2 5. After removing -1, which item does the loop look at next?', 'Removing shifts everything left, so the loop skips the next item.', 'Build a new list of the ones to keep instead: [n for n in nums if n >= 0]'] });
})();
