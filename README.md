# D335 Python Accelerator

A study system for WGU Academy's **Introduction to Python (D335)**. The goal is to pass the course as quickly as real competency allows, not just to finish lessons.

Site: `https://nilescambridge.github.io/python-practice/`

## Pages

- **Accelerator** (`index.html`): the main app.
  - **Diagnostic**: 26 questions (2 per competency) that find your real starting point. No hints.
  - **Learning mode**: plain-English lessons whose examples run real Python, then guided problems (levels 1–3) with progressive hints and plain-English explanations of why code failed.
  - **Mastery mode**: new, unfamiliar level 2–3 problems from your weakest topics, plus spaced retention checks (3, 7, 14 and 30 days).
  - **Exam mode**: 15-question timed mock exams (60, 120 or 240 minutes), with no hints, hidden tests and exact output matching. Verified WGU facts are shown apart from simulated settings.
  - **Today**: a 180-minute daily target as four 45-minute sessions. Only active time counts.
  - **Readiness dashboard**: competency scores (red, yellow or green), independent accuracy, retention, hours studied, mock exam scores and recommended next actions.
- **Classic Practice** (`practice.html`): the original drill app, unchanged.
- **Lab** (`lab.html`): a free Python editor with 20 graded challenges.

## How grading works

Your code runs as real Python 3 (Pyodide) in a Web Worker. Each test gets a fresh sandbox folder with its own input, virtual files, `sys.argv` and random seed. A program that runs too long is stopped (the worker is restarted). Expected output is never stored: the reference solution runs on the same test and the outputs must match exactly (trailing spaces at line ends are ignored).

## What "mastered" means

A competency turns green only when all of these are true:

- 3 different problems you hadn't seen before (level 2+) were solved on your own: no hints, no solution, within 2 submissions
- at least one of them is level 3
- 80%+ independent accuracy on your last 10 attempts (at least 5 attempts)
- a retention check passed on your own 3+ days after your first independent solve

The diagnostic sets your starting point but never marks anything as mastered.

## Progress

Progress is saved in this browser (localStorage key `py-accel-v1`). Classic Practice (`py-practice-v2`) and Lab (`py-lab-v1`) progress is kept as-is and never changed by the Accelerator. **Readiness → Download progress file** exports all three; **Import progress file** restores them, and also accepts a classic Practice export. A backup is taken automatically each day and before every import.

## Content status

| Competency | Lessons and problems |
|---|---|
| Intro, expressions, data types, strings, branching | Ready (13 lessons, 48 problems) |
| Loops, functions, lists and dictionaries, debugging, troubleshooting, exceptions, modules, files | Next content update (diagnostic and Lab cover them meanwhile) |

All practice questions are original. Nothing is copied from WGU assessments.

## Validate content

```
npm install
npm run validate          # every problem × 25 random variations
```

The validator runs every reference solution, test case, starter and lesson example in real Python. It checks that solutions run cleanly and give the same result every time, that "fix the bug" starters really fail, and that randomization produces variety.
