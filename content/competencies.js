// The 13 modules of WGU D335 (Introduction to Python), mapped to the 3 course competencies.
// Source: WGU D335 course syllabus (module learning objectives). Wording here is our own summary.
var D335 = (typeof globalThis !== 'undefined' ? globalThis : window).D335 = (typeof globalThis !== 'undefined' ? globalThis : window).D335 || {};
D335.COMPETENCIES = [
  { id: 'intro', n: 1, name: 'Intro: input, output & scripts', unit: 'Scripts', skills: 'print(), input(), syntax, indentation, saving and running scripts' },
  { id: 'expr', n: 2, name: 'Variables & expressions', unit: 'Scripts', skills: 'variables, arithmetic, operator order, // and %, the math module' },
  { id: 'types', n: 3, name: 'Data types & conversion', unit: 'Scripts', skills: 'int, float, str, bool, converting types; lists, tuples, sets, dicts; mutable vs immutable' },
  { id: 'branch', n: 4, name: 'Branching', unit: 'Control flow', skills: 'if / elif / else, comparisons, and / or / not, in, complex conditions' },
  { id: 'loops', n: 5, name: 'Loops', unit: 'Control flow', skills: 'for, while, range(), break, continue, accumulators, nested loops' },
  { id: 'func', n: 6, name: 'Functions', unit: 'Control flow', skills: 'def, parameters, return, positional and keyword arguments, default values' },
  { id: 'trouble', n: 7, name: 'Troubleshooting process', unit: 'Control flow', skills: 'reproduce, isolate, form a hypothesis, test the fix' },
  { id: 'debug', n: 8, name: 'Program debugging', unit: 'Control flow', skills: 'reading tracebacks; syntax, runtime and logic errors; tracing code by hand' },
  { id: 'strings', n: 9, name: 'Strings', unit: 'Scripts', skills: 'indexing, slicing, string methods, f-string formatting' },
  { id: 'lists', n: 10, name: 'Lists & dictionaries', unit: 'Scripts', skills: 'list and dict creation, methods, lookups, updating, looping over them' },
  { id: 'except', n: 11, name: 'Exceptions', unit: 'Packages & modules', skills: 'try / except / else / finally, raise, custom exception classes' },
  { id: 'modules', n: 12, name: 'Modules', unit: 'Packages & modules', skills: 'import, from ... import, as, standard library modules, your own modules' },
  { id: 'files', n: 13, name: 'Files & command line', unit: 'Packages & modules', skills: 'open/read/write, with, CSV files, os and shutil, sys.argv' }
];
// Learning order (beginner-friendly), not the syllabus order.
D335.PATH = ['intro', 'expr', 'types', 'strings', 'branch', 'loops', 'func', 'lists', 'debug', 'trouble', 'except', 'modules', 'files'];
D335.compById = function (id) { for (var i = 0; i < D335.COMPETENCIES.length; i++) if (D335.COMPETENCIES[i].id === id) return D335.COMPETENCIES[i]; return null; };
// Verified facts about the real exam (from the public WGU syllabus) vs our simulated settings.
D335.EXAM_FACTS = {
  verified: [
    'One final exam covering the course’s 3 competency units.',
    'You need a ranking of “Competent” to pass.',
    'Two attempts are allowed before additional support is needed.',
    'It’s proctored (external webcam, microphone and the Guardian browser required). A hand-held calculator is allowed.',
    'Your zyBook includes two official practice tests: chapter 29 (19 labs) and chapter 30 (15 labs).',
    'In those practice tests, every question is a zyLab: write a program whose output matches a given format exactly (capitals and spaces included), with sample input and expected output. Hidden tests grade it.'
  ],
  simulated: [
    'Question count (15) and the timer (60, 120 or 240 minutes) are our practice settings. WGU’s public syllabus doesn’t state the exam’s length or time limit.',
    'All questions here are original. They practice the same skills, not the real exam’s questions.'
  ]
};
