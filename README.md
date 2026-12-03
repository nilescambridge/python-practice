# Python Practice + Python Lab

Two study tools for WGU's Intro to Python course (paired with *100 Days of Code*), built to run in any browser.

- **Python Practice** (`index.html`): short lessons, guided fill-in-the-blank, typed drills with spaced review, a weak-spot report, whole-program challenges, and a 6-week pace tracker (Day 1 = Dec 1, 2026; final exam target Jan 8, 2027).
- **Python Lab** (`lab.html`): real Python 3 running in the browser (via [Pyodide](https://pyodide.org)). It has an editor, an input box, output with plain-English error help, and auto-graded challenges with test cases.

## Open it

Once GitHub Pages is on (Settings → Pages → Deploy from branch → `main` / root), the site is at:

`https://nilescambridge.github.io/python-practice/`

The Lab is at `/lab.html` on the same site, and each page links to the other.

## Notes

- Progress is saved in your browser (localStorage). Use the same browser each day. Clearing site data resets it.
- The Lab downloads Python the first time it loads (about 10–20 seconds), so it needs an internet connection.
- No build step: each page is a single self-contained HTML file.
