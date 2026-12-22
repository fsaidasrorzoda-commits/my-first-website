# ECOCODE — Learn to Code

Free coding tutorials in **English, Russian and Tajik**, built for GitHub Pages.

## Features
- Full tutorials: HTML, CSS, JavaScript, Python, SQL and C++ (12–13 lessons each)
- "Try it Yourself" editor for every example:
  - HTML / CSS / JavaScript run in a sandboxed preview with a console
  - Python runs in the browser with Pyodide
  - SQL runs on a demo school database with sql.js
  - C++ shows the expected output (a compiler is needed to run it)
- Fill-in-the-blank exercise and a quiz in every lesson, plus an Exercises page
- A 10-question test for every full course and a printable certificate (70% or more)
- "My learning" page with progress, exercises, test scores and certificates
- Colored code (syntax highlighting) in examples and in the editor, with line numbers
- HTML tags and CSS properties references
- Code Lab, Code Coach (offline, rule-based), search, progress saved in the browser
- 24 short intro courses for more technologies (EN/RU/TJ)
- Black, white and green responsive design

## Files
- `index.html`, `style.css`, `script.js`, `highlight.js` — the app
- `data/` — lessons (`html.js`, `css.js`, `javascript.js`, `python.js`, `sql.js`, `cpp.js`, `extra.js`), references (`reference.js`) and interface text (`i18n.js`)

## Adding a lesson
Open a file in `data/` and copy one lesson object. Each text is written as `['English', 'Русский', 'Тоҷикӣ']`.

## Publishing
Upload all files (including the `data` folder) to the repository root and enable GitHub Pages on the main branch.

When you change a file, also change the `?v=` number in `index.html` so visitors get the new version at once.
