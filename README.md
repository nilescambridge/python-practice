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
  - **Readiness dashboard**: three separate measures — curriculum completion, personal mastery and an exam-readiness estimate — plus competency scores (red, yellow or green), independent accuracy, retention, hours studied, mock exam scores and recommended next actions.
  - **Daily study report**: what you learned, where you struggled (with the most common reasons your code failed) and what to study tomorrow.

Every competency gets three kinds of problems: **Guided** (level 1, with hints), **Independent** (level 2) and **Exam-style** (level 3, full programs with exact output).

## Honest measures

- **Curriculum completion** = lessons read + guided problems solved, over the whole course.
- **Personal mastery** = competencies that meet the strict mastery rule below.
- **Exam readiness** = an estimate across all 13 competencies. Topics without content count as 0, so readiness can't go above the share of the course that is covered. Mock exams that don't cover all 13 competencies are labelled **partial** and are never counted toward readiness.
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

Progress is saved in this browser (localStorage key `py-accel-v1`) and survives every update to the site: saved data is upgraded in place by versioned migrations and never dropped, unreadable data is set aside instead of overwritten, and `scripts/ids.json` makes the validator fail if any problem or lesson id that saved progress refers to is removed or renamed. Classic Practice (`py-practice-v2`) and Lab (`py-lab-v1`) progress is kept as-is and never changed by the Accelerator. **Readiness → Download progress file** exports all three; **Import progress file** restores them, and also accepts a classic Practice export. The Claude version of Practice has an **Export progress** button at the bottom; paste its text into **Readiness → Paste progress instead**. A backup is taken automatically each day and before every import.

## Content status

| Competency | Lessons and problems |
|---|---|
| Intro, expressions, data types, strings, branching | Ready |
| Loops, functions | Ready (8 lessons, 34 problems) |
| Lists, dictionaries, tuples, sets | Ready (4 lessons, 16 problems) |
| Debugging, troubleshooting, exceptions, modules, files | Coming in later releases (the diagnostic and the Lab cover them meanwhile) |

Currently 25 lessons and 98 problems across 8 of 13 competencies.

All practice questions are original. Nothing is copied from WGU assessments.

## Validate content

```
npm install
npm run validate          # every problem × 25 random variations
node scripts/validate.mjs 25 --write-ids   # after adding content: record the new ids
```

The validator runs every reference solution, test case, starter and lesson example in real Python. It checks that no problem uses a Python feature its lessons haven't taught yet (teach before testing), that solutions run cleanly and give the same result every time, that "fix the bug" starters really fail, and that randomization produces variety.
