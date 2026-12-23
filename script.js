'use strict';

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const esc = value => String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);

const LANGS = ['en', 'ru', 'tg'];
const courses = ECO.courses;
const fullIds = ECO.order.filter(id => courses[id].full);
const introIds = ECO.order.filter(id => !courses[id].full);
const PYODIDE_URL = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
const SQLJS_URL = 'https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/';

function readJSON(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  } catch { return {}; }
}
function writeJSON(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }
}

const progress = readJSON('ecocode-progress');
const solvedExercises = readJSON('ecocode-exercises');
let language = (() => { try { return localStorage.getItem('ecocode-language'); } catch { return null; } })();
if (!LANGS.includes(language)) language = 'en';

/* ---------- translation helpers ---------- */
function t(key, values = {}) {
  const text = ECO.i18n[language][key] ?? ECO.i18n.en[key] ?? key;
  return text.replace(/\{(\w+)\}/g, (match, name) => values[name] ?? match);
}
function tr(value) {
  if (Array.isArray(value)) return value[LANGS.indexOf(language)] || value[0];
  return value;
}
function inline(text) {
  return esc(text)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}
function rich(text, lang) {
  return String(text).split('```').map((chunk, k) => {
    if (k % 2) {
      const fence = (chunk.match(/^([a-z]*)\n/) || [])[1];
      const code = chunk.replace(/^[a-z]*\n/, '').replace(/\n$/, '');
      const use = ({ html: 'html', css: 'css', js: 'js', javascript: 'js', python: 'python', py: 'python', sql: 'sql', cpp: 'cpp' })[fence] || lang;
      return `<pre class="hl-code inline-code"><code>${use ? ECO.highlight(code, use) : esc(code)}</code></pre>`;
    }
    const html = [];
    let group = null;
    const flush = () => {
      if (!group) return;
      const [kind, rows] = group;
      if (kind === 'ul') html.push('<ul>' + rows.map(r => `<li>${inline(r)}</li>`).join('') + '</ul>');
      else if (kind === 'ol') html.push('<ol>' + rows.map(r => `<li>${inline(r)}</li>`).join('') + '</ol>');
      else if (kind === 'note') html.push(`<p class="note">${rows.map(inline).join('<br>')}</p>`);
      else if (kind === 'table') {
        const cells = r => r.trim().replace(/^\|/, '').replace(/\|$/, '').split(/(?<!\\)\|/).map(c => c.trim().replace(/\\\|/g, '|'));
        const body = rows.filter(r => !/^\|?[\s:-]+(\|[\s:-]+)+\|?$/.test(r.trim()));
        const [head, ...rest] = body;
        html.push(`<div class="table-wrap"><table class="lesson-table"><thead><tr>${cells(head).map(c => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${rest.map(r => `<tr>${cells(r).map(c => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
      }
      else html.push('<p>' + rows.map(inline).join('<br>') + '</p>');
      group = null;
    };
    for (const line of chunk.split('\n')) {
      let kind = 'p', row = line;
      if (!line.trim()) { flush(); continue; }
      if (line.startsWith('## ')) { flush(); html.push(`<h2 class="sub">${inline(line.slice(3))}</h2>`); continue; }
      if (/^- /.test(line)) { kind = 'ul'; row = line.slice(2); }
      else if (/^\d+\. /.test(line)) { kind = 'ol'; row = line.replace(/^\d+\. /, ''); }
      else if (line.startsWith('> ')) { kind = 'note'; row = line.slice(2); }
      else if (/^\|.*\|\s*$/.test(line.trim())) { kind = 'table'; row = line; }
      if (!group || group[0] !== kind) { flush(); group = [kind, []]; }
      group[1].push(row);
    }
    flush();
    return html.join('');
  }).join('');
}

const lessons = Object.fromEntries(ECO.order.map(id => [id, courses[id].lessons]));

function applyTranslations() {
  document.documentElement.lang = language === 'tg' ? 'tg' : language;
  $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-ph]').forEach(el => el.setAttribute('placeholder', t(el.dataset.i18nPh)));
  $$('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
}

/* ---------- static parts ---------- */
function renderStatic() {
  $('#courseStrip').innerHTML = fullIds.map(id => `<a href="#course/${id}/0" data-course-id="${id}">${esc(courses[id].name)}</a>`).join('')
    + `<a href="#more">${esc(t('allCourses'))}</a><a href="#reference">${esc(t('references'))}</a><a href="#playground">${esc(t('codeLab'))}</a>`;

  $('#bands').innerHTML = fullIds.map((id, i) => {
    const c = courses[id];
    return `<section class="band ${i % 2 ? 'band-dark' : 'band-light'}">
      <div class="band-text">
        <h2>${esc(c.name)}</h2>
        <p>${esc(tr(c.desc))}</p>
        <p class="muted">${esc(t('lessonsCount', { count: c.lessons.length }))} · ${esc(t('fullTutorial'))}</p>
        <div class="row">
          <a class="btn green" href="#course/${id}/0">${esc(t('learnCourse', { name: c.name }))}</a>
          <a class="btn ${i % 2 ? 'ghost' : 'dark'}" href="#tryit/${id}/0">${esc(t('tryIt'))}</a>
          ${ECO.refs[id] ? `<a class="btn ${i % 2 ? 'ghost' : 'dark'}" href="#reference/${id}">${esc(t('reference'))}</a>` : ''}
        </div>
      </div>
      <div class="band-code">
        <div class="code-title">${esc(t('exampleOf', { name: c.name }))}</div>
        <pre class="hl-code"><code>${ECO.highlight(c.lessons[0].code, ECO.langOf(id))}</code></pre>
        <a class="btn green small" href="#tryit/${id}/0">${esc(t('tryItBtn'))}</a>
      </div>
    </section>`;
  }).join('');

  $('#courseGrid').innerHTML = introIds.map(id => {
    const c = courses[id];
    return `<a class="course-card" href="#course/${id}/0" data-course-id="${id}">
      <span class="course-icon" aria-hidden="true">${esc(c.icon)}</span>
      <span><strong>${esc(c.name)}</strong> <span class="badge">${esc(t('introBadge'))}</span><br>
      <small>${esc(tr(c.desc))}</small></span></a>`;
  }).join('');

  $('#footerLinks').innerHTML = fullIds.map(id => `<a href="#course/${id}/0">${esc(courses[id].name)}</a>`).join('')
    + `<a href="#reference/html">HTML ${esc(t('reference'))}</a><a href="#reference/css">CSS ${esc(t('reference'))}</a>`;
  filterCatalog();
}

function filterCatalog() {
  const query = $('#catalogFilter').value.trim().toLowerCase();
  let count = 0;
  $$('#courseGrid .course-card').forEach(card => {
    const c = courses[card.dataset.courseId];
    const match = [card.dataset.courseId, c.name, ...c.desc].some(v => String(v).toLowerCase().includes(query));
    card.hidden = !match;
    if (match) count++;
  });
  $('#catalogCount').textContent = t('coursesShown', { count });
}

/* ---------- routing ---------- */
function showView(id) {
  $$('.view').forEach(view => view.classList.toggle('hidden', view.id !== id));
  document.body.classList.toggle('tryit-open', id === 'tryitView');
}
function setMenu(open) {
  $('#mainNav').classList.toggle('open', open);
  $('#menuBtn').setAttribute('aria-expanded', String(open));
}
function setSidebar(open) {
  $('#sidebar').classList.toggle('open', open);
  $('#openSidebar').setAttribute('aria-expanded', String(open));
}
function markStrip(id) {
  $$('#courseStrip a').forEach(a => a.classList.toggle('active', a.dataset.courseId === id));
}

let currentSearch = null;
function route() {
  setMenu(false);
  setSidebar(false);
  let hash;
  try { hash = decodeURIComponent(location.hash.slice(1)) || 'home'; } catch { hash = 'home'; }
  const parts = hash.split('/');
  currentSearch = null;
  markStrip(null);
  let scrollTarget = null;

  if ((parts[0] === 'course' || parts[0] === 'tryit') && lessons[parts[1]]) {
    const id = parts[1];
    const n = Math.min(Math.max(Math.trunc(Number(parts[2]) || 0), 0), lessons[id].length - 1);
    markStrip(id);
    if (parts[0] === 'course') {
      renderLesson(id, n);
      showView('lessonView');
      if (parts[3] === 'exercise') scrollTarget = '#exerciseBox';
    } else {
      openTryit({ course: id, index: n, ex: Math.max(0, Math.trunc(Number(parts[3]) || 0)) });
      showView('tryitView');
    }
  } else if (parts[0] === 'project' && PROJECTS[parts[1]] && lessons[parts[1]]) {
    markStrip(parts[1]);
    openTryit({ project: parts[1], step: Number(parts[2]) || 0 });
    showView('tryitView');
  } else if (parts[0] === 'playground') {
    openTryit({ mode: LANG_MODES.includes(parts[1]) ? parts[1] : null });
    showView('tryitView');
  } else if (parts[0] === 'reference') {
    renderReference(parts[1]);
    showView('referenceView');
  } else if (parts[0] === 'exercises') {
    renderExercises();
    showView('exercisesView');
  } else if (parts[0] === 'test' && lessons[parts[1]] && courses[parts[1]].full) {
    renderTest(parts[1]);
    showView('testView');
  } else if (parts[0] === 'dashboard') {
    renderDashboard();
    showView('dashboardView');
  } else if (parts[0] === 'tutor') {
    showView('tutorView');
  } else if (parts[0] === 'search') {
    currentSearch = parts.slice(1).join('/');
    renderSearch(currentSearch);
    showView('searchView');
  } else {
    showView('homeView');
    if (['tutorials', 'more', 'about'].includes(parts[0])) scrollTarget = '#' + parts[0];
  }

  if (scrollTarget) {
    requestAnimationFrame(() => {
      const el = $(scrollTarget);
      if (el) window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top - 110, behavior: 'auto' });
    });
  } else {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}

/* ---------- lessons ---------- */
function lessonLink(id, n) { return `#course/${id}/${n}`; }

function updateProgress(id, index) {
  const list = lessons[id];
  const done = list.filter((_, n) => progress[`${id}:${n}`]).length;
  $('#progressBar').style.width = `${Math.round(done / list.length * 100)}%`;
  $('#progressLabel').textContent = t('progress', { done, total: list.length });
  $$('#lessonLinks a').forEach((a, n) => a.classList.toggle('done', Boolean(progress[`${id}:${n}`])));
  const finished = Boolean(progress[`${id}:${index}`]);
  const button = $('#completeLesson');
  button.setAttribute('aria-pressed', String(finished));
  button.textContent = finished ? t('completed') : t('markComplete');
  button.classList.toggle('done', finished);
}

function setPager(anchor, id, n, label) {
  const valid = n >= 0 && n < lessons[id].length;
  anchor.textContent = t(label);
  anchor.classList.toggle('disabled', !valid);
  if (valid) { anchor.href = lessonLink(id, n); anchor.removeAttribute('aria-disabled'); }
  else { anchor.removeAttribute('href'); anchor.setAttribute('aria-disabled', 'true'); }
}

const timers = new WeakMap();
function flash(button, text, original) {
  clearTimeout(timers.get(button));
  button.textContent = text;
  timers.set(button, setTimeout(() => { button.textContent = original; }, 1800));
}
async function copyText(text, button) {
  try { await navigator.clipboard.writeText(text); flash(button, t('copied'), t('copy')); }
  catch { flash(button, t('copyFail'), t('copy')); }
}

function normalizeAnswer(value) { return String(value).trim().replace(/\s+/g, ' ').toLowerCase(); }

function renderLesson(id, index) {
  const course = courses[id];
  const list = lessons[id];
  const lesson = list[index];
  $('#sidebarTitle').textContent = t('tutorialOf', { name: course.name });
  const proj = PROJECTS[id];
  const pStore = projectStore(id);
  const stepAfter = ch => proj ? proj.steps.findIndex(st => st.after === ch) : -1;
  $('#lessonLinks').innerHTML = (proj ? `<a class="lesson-link project-link" href="#project/${id}/${projectCurrent(id)}">🛠 ${esc(t('courseProject'))}: ${esc(proj.title)} <small>${pStore.done.length}/${proj.steps.length}</small></a>` : '') +
    list.map((item, n) => {
      const chStart = item.ch && (n === 0 || item.ch !== list[n - 1].ch);
      const chEnd = item.ch && (n === list.length - 1 || item.ch !== list[n + 1].ch);
      const k = chEnd ? stepAfter(item.ch) : -1;
      return (chStart ? `<div class="chapter">${esc(tr(item.ch))}</div>` : '') +
        `<a class="lesson-link${n === index ? ' active' : ''}" ${n === index ? 'aria-current="page"' : ''} href="${lessonLink(id, n)}">${esc(tr(item.t))}</a>` +
        (k >= 0 ? `<a class="lesson-link project-step-link${pStore.done.includes(k) ? ' done' : ''}" href="#project/${id}/${k}">🛠 ${esc(t('projectStepShort', { n: k + 1 }))}: ${esc(proj.steps[k].t)}</a>` : '');
    }).join('')
    + (course.full ? `<a class="lesson-link test-link" href="#test/${id}">📝 ${esc(t('courseTest'))}</a>` : '');
  $('#lessonSearch').value = '';

  const canRun = Boolean(modeOfCourse(id));
  const body = Array.isArray(lesson.b) ? tr(lesson.b) : lesson.b;
  const lang = ECO.langOf(id);
  const examples = [[t('example'), lesson.code], ...(lesson.ex || [])];
  const exercises = [lesson.x, ...(lesson.xs || [])].filter(Boolean);
  const englishOnly = language !== 'en' && !Array.isArray(lesson.b);
  let html = `<nav class="breadcrumbs"><a href="#home">ECOCODE</a> › <a href="${lessonLink(id, 0)}">${esc(course.name)}</a> › ${esc(tr(lesson.t))}</nav>
    <h1>${esc(tr(lesson.t))}</h1>
    ${course.full ? '' : `<p class="note">${esc(t('introNote'))}</p>`}
    ${englishOnly ? `<p class="note">${esc(t('enOnly'))}</p>` : ''}
    <div class="lesson-body">${rich(body, lang)}</div>
    ${examples.map(([title, code], k) => `<div class="example">
      <h2>${esc(k ? t('exampleN', { n: k + 1 }) + ': ' + tr(title) : tr(title))}</h2>
      <pre class="hl-code"><code>${lang ? ECO.highlight(code, lang) : esc(code)}</code></pre>
      <div class="row">
        ${canRun ? `<a class="btn purple" href="#tryit/${id}/${index}${k ? '/' + k : ''}">${esc(t('tryItBtn'))}</a>` : ''}
        <button class="btn outline small copy-example" type="button" data-k="${k}">${esc(t('copy'))}</button>
      </div>
    </div>`).join('')}`;

  exercises.forEach(([prompt, template, answers], k) => {
    const [before, after] = template.split('___');
    const key = k ? `${id}:${index}:${k}` : `${id}:${index}`;
    html += `<div class="exercise"${k ? '' : ' id="exerciseBox"'}>
      <h2>✏️ ${esc(t('exercise'))}${exercises.length > 1 ? ` ${k + 1}/${exercises.length}` : ''}</h2>
      <p>${esc(tr(prompt))}</p>
      <p class="muted">${esc(t('exerciseHint'))}</p>
      <pre class="exercise-code"><code>${esc(before)}<input id="exerciseInput${k}" class="blank" size="${Math.max(4, String(answers[0]).length + 2)}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${esc(t('exerciseHint'))}">${esc(after ?? '')}</code></pre>
      <div class="row">
        <button class="btn green" type="button" id="checkExercise${k}">${esc(t('check'))}</button>
        <button class="btn outline small" type="button" id="showExercise${k}">${esc(t('showAnswer'))}</button>
      </div>
      <div class="feedback" id="exerciseResult${k}" role="status">${solvedExercises[key] ? '✓ ' + esc(t('exCorrect')) : ''}</div>
    </div>`;
  });

  if (lesson.q) {
    const [question, answers] = lesson.q;
    html += `<div class="quiz">
      <h2>🧠 ${esc(t('quiz'))}</h2>
      <p>${esc(tr(question))}</p>
      <div>${answers.map((a, n) => `<label><input type="radio" name="quiz" value="${n}"> ${esc(tr(a))}</label>`).join('')}</div>
      <button class="btn green" type="button" id="checkQuiz">${esc(t('checkAnswer'))}</button>
      <div class="feedback" id="quizResult" role="status"></div>
    </div>`;
  }
  if (proj && lesson.ch && (index === list.length - 1 || list[index + 1].ch !== lesson.ch)) {
    const k = stepAfter(lesson.ch);
    if (k >= 0) {
      const done = pStore.done.includes(k);
      html += `<div class="project-banner">
        <h2>🛠 ${esc(t('projectTime'))}</h2>
        <p>${esc(t('projectTimeText', { n: k + 1, title: proj.steps[k].t, project: proj.title }))}</p>
        <a class="btn purple" href="#project/${id}/${k}">${esc(done ? t('projectReview') : t('projectOpenStep', { n: k + 1 }))}</a>
      </div>`;
    }
  }
  $('#lessonContent').innerHTML = html;

  $$('.copy-example').forEach(button => { button.onclick = event => copyText(examples[Number(button.dataset.k)][1], event.currentTarget); });

  exercises.forEach(([, , answers], k) => {
    const input = $('#exerciseInput' + k);
    const result = $('#exerciseResult' + k);
    const check = () => {
      const value = normalizeAnswer(input.value);
      if (!value) { result.textContent = t('exBlank'); result.className = 'feedback'; return; }
      const ok = answers.some(a => normalizeAnswer(a) === value);
      result.textContent = ok ? '✓ ' + t('exCorrect') : t('exWrong');
      result.className = 'feedback ' + (ok ? 'good' : 'bad');
      input.classList.toggle('good', ok);
      input.classList.toggle('bad', !ok);
      if (ok) {
        solvedExercises[k ? `${id}:${index}:${k}` : `${id}:${index}`] = true;
        writeJSON('ecocode-exercises', solvedExercises);
      }
    };
    $('#checkExercise' + k).onclick = check;
    input.addEventListener('keydown', event => { if (event.key === 'Enter') { event.preventDefault(); check(); } });
    $('#showExercise' + k).onclick = () => {
      result.textContent = t('answerIs', { a: answers[0] });
      result.className = 'feedback';
    };
  });

  if (lesson.q) {
    const [, answers, correct] = lesson.q;
    $('#checkQuiz').onclick = () => {
      const choice = $('input[name="quiz"]:checked');
      const result = $('#quizResult');
      if (!choice) { result.textContent = t('chooseFirst'); result.className = 'feedback'; return; }
      const ok = Number(choice.value) === correct;
      result.textContent = ok ? t('quizCorrect') : t('quizWrong', { a: tr(answers[correct]) });
      result.className = 'feedback ' + (ok ? 'good' : 'bad');
    };
  }

  $('#completeLesson').onclick = () => {
    const key = `${id}:${index}`;
    if (progress[key]) delete progress[key]; else progress[key] = true;
    writeJSON('ecocode-progress', progress);
    updateProgress(id, index);
  };
  updateProgress(id, index);
  setPager($('#prevTop'), id, index - 1, 'prev');
  setPager($('#nextTop'), id, index + 1, 'next');
  setPager($('#prevLesson'), id, index - 1, 'prev');
  setPager($('#nextLesson'), id, index + 1, 'next');
  if (course.full && index === list.length - 1) {
    for (const a of [$('#nextTop'), $('#nextLesson')]) {
      a.textContent = t('takeTest');
      a.href = '#test/' + id;
      a.classList.remove('disabled');
      a.removeAttribute('aria-disabled');
    }
  }
  document.title = `${tr(lesson.t)} — ${course.name} | ECOCODE`;
}

$('#lessonSearch').addEventListener('input', event => {
  const q = event.target.value.toLowerCase().trim();
  $$('#lessonLinks a').forEach(a => { a.hidden = !a.textContent.toLowerCase().includes(q); });
});

/* ---------- Try it Yourself / Code Lab ---------- */
const RUN = ECO.run;
const MODES = RUN.MODES;
const STARTERS = RUN.STARTERS;
const LANG_MODES = Object.keys(MODES);
const modeOfCourse = id => RUN.COURSE_MODE[id] || (LANG_MODES.includes(courses[id]?.run) ? courses[id].run : null);
const SQL_SEED = `
CREATE TABLE Students (id INTEGER PRIMARY KEY, name TEXT, age INTEGER, city TEXT, score INTEGER);
INSERT INTO Students (name, age, city, score) VALUES
 ('Ali', 12, 'Dushanbe', 88), ('Madina', 11, 'Khujand', 95), ('Farrukh', 13, 'Kulob', 72),
 ('Zarina', 12, 'Dushanbe', 91), ('Rustam', 13, 'Bokhtar', 65), ('Nigina', 11, 'Khujand', 84),
 ('Behruz', 12, 'Kulob', 58), ('Sitora', 13, 'Dushanbe', 99);
CREATE TABLE Courses (id INTEGER PRIMARY KEY, title TEXT, teacher TEXT);
INSERT INTO Courses (title, teacher) VALUES ('ICT', 'Saidova'), ('Mathematics', 'Rahimov'), ('English', 'Karimova'), ('Physics', 'Nazarov');
CREATE TABLE Enrollments (student_id INTEGER, course_id INTEGER);
INSERT INTO Enrollments VALUES (1,1),(1,2),(2,1),(2,3),(3,2),(4,1),(4,4),(5,3),(6,1),(6,2),(8,1),(8,3),(8,4);
`;

const editor = $('#tryitEditor');
const frame = $('#tryitFrame');
const output = $('#tryitOutput');
const consoleBox = $('#tryitConsole');
let tryit = { mode: 'web', course: null, index: 0, original: '', project: null, step: 0 };
let runCounter = 0;
let runAbort = null;

$('#tryitMode').innerHTML = LANG_MODES.map(m => `<option value="${m}">${esc(MODES[m].label)}</option>`).join('');

function savedLab() { return readJSON('ecocode-lab'); }

function openTryit({ course = null, index = 0, mode = null, ex = 0, project = null, step = 0 }) {
  if (tryit.project) {
    clearTimeout(projectSaveTimer);
    projectStore(tryit.project).code = editor.value;
    saveProjects();
  }
  document.body.classList.toggle('project-mode', Boolean(project));
  $('#projectPanel').hidden = !project;
  if (project) {
    const p = PROJECTS[project];
    let k = Math.min(Math.max(Math.trunc(step) || 0, 0), p.steps.length - 1);
    if (!stepUnlocked(project, k)) k = projectCurrent(project);
    tryit = { mode: p.mode, course: null, index: 0, original: projectStartCode(project), project, step: k };
    $('#tryitTitle').textContent = `🛠 ${p.title}`;
    $('#tryitBack').textContent = t('backToCourse');
    $('#tryitBack').href = lessonLink(project, Math.max(0, lessons[project].findIndex(l => l.ch === p.steps[k].after)));
    $('#modeWrap').hidden = true;
    editor.value = projectStartCode(project);
    renderProjectPanel();
  } else if (course) {
    const c = courses[course];
    const lesson = lessons[course][index];
    const code = ex && lesson.ex && lesson.ex[ex - 1] ? lesson.ex[ex - 1][1] : lesson.code;
    tryit = { mode: modeOfCourse(course) || 'none', course, index, original: code };
    $('#tryitTitle').textContent = `${c.name} — ${tr(lesson.t)}`;
    $('#tryitBack').textContent = t('backToLesson');
    $('#tryitBack').href = lessonLink(course, index);
    $('#modeWrap').hidden = true;
    editor.value = code;
  } else {
    const saved = savedLab();
    let chosen = mode || saved.mode || 'web';
    if (!MODES[chosen]) chosen = 'web';
    tryit = { mode: chosen, course: null, index: 0, original: STARTERS[chosen] };
    $('#tryitTitle').textContent = t('codeLab');
    $('#tryitBack').textContent = '❮ ECOCODE';
    $('#tryitBack').href = '#home';
    $('#modeWrap').hidden = false;
    $('#tryitMode').value = chosen;
    editor.value = typeof saved[chosen] === 'string' ? saved[chosen] : STARTERS[chosen];
  }
  const kind = MODES[tryit.mode]?.kind;
  $('#stdinWrap').hidden = !(kind === 'remote' && tryit.mode !== 'bash');
  $('#tryitStdin').value = '';
  syncEditor();
  document.title = `${$('#tryitTitle').textContent} | ECOCODE`;
  $('#tryitSave').hidden = Boolean(course) || Boolean(project);
  $('#tryitReset').hidden = Boolean(project);
  const remote = kind === 'remote' || kind === 'kotlin' || kind === 'goplay';
  if (remote) {
    runCounter++;
    if (runAbort) runAbort.abort();
    showFrame(false);
    setOutput(`<p class="note">${esc(t('remoteReady'))}</p>`);
  } else runCode();
}


/* ---------- course projects ---------- */
const PROJECTS = ECO.projects || {};
const projectData = readJSON('ecocode-projects');
function projectStore(id) {
  const st = projectData[id] || {};
  if (!Array.isArray(st.done)) st.done = [];
  projectData[id] = st;
  return st;
}
function saveProjects() { writeJSON('ecocode-projects', projectData); }
function projectFinished(id) { return !PROJECTS[id] || Boolean(projectStore(id).finished); }
function projectCurrent(id) {
  const p = PROJECTS[id];
  const st = projectStore(id);
  const k = p.steps.findIndex((_, n) => !st.done.includes(n));
  return k < 0 ? p.steps.length - 1 : k;
}
function stepUnlocked(id, k) {
  const st = projectStore(id);
  for (let n = 0; n < k; n++) if (!st.done.includes(n)) return false;
  return true;
}
function projectStartCode(id) {
  const p = PROJECTS[id];
  const st = projectStore(id);
  if (typeof st.code === 'string') return st.code;
  if (p.fromProject) {
    const prev = projectStore(p.fromProject).code;
    if (typeof prev === 'string' && prev.length > 150) {
      return /<\/head>/i.test(prev) && !/<style[\s>]/i.test(prev)
        ? prev.replace(/<\/head>/i, '  <style>\n    /* Write your CSS here */\n\n  </style>\n</head>')
        : prev;
    }
  }
  return p.starter;
}
let projectSaveTimer = null;
editor.addEventListener('input', () => {
  if (!tryit.project) return;
  clearTimeout(projectSaveTimer);
  const id = tryit.project;
  projectSaveTimer = setTimeout(() => { projectStore(id).code = editor.value; saveProjects(); }, 400);
});

function renderProjectPanel() {
  const id = tryit.project;
  const k = tryit.step;
  const p = PROJECTS[id];
  const st = projectStore(id);
  const step = p.steps[k];
  const last = k === p.steps.length - 1;
  const panel = $('#projectPanel');
  panel.innerHTML = `
    <div class="proj-head">
      <div class="muted small-text">🛠 ${esc(t('courseProject'))} · ${esc(courses[id].name)}</div>
      <h2>${esc(p.title)}</h2>
      ${k === 0 && !st.done.length ? `<p class="small-text">${esc(p.intro)}</p>` : ''}
      <div class="proj-steps" role="list">${p.steps.map((s, n) => {
        const done = st.done.includes(n), open = stepUnlocked(id, n);
        return `<a role="listitem" class="proj-dot${done ? ' done' : ''}${n === k ? ' current' : ''}${open ? '' : ' locked'}" ${open ? `href="#project/${id}/${n}"` : 'aria-disabled="true"'} title="${esc(s.t)}">${done ? '✓' : open ? n + 1 : '🔒'}</a>`;
      }).join('')}</div>
    </div>
    <div class="proj-body">
      <p class="muted small-text">${esc(t('projectStepOf', { n: k + 1, total: p.steps.length }))} · ${esc(t('afterChapter', { ch: step.after }))}</p>
      <h3>${esc(step.t)}</h3>
      <p>${esc(step.goal)}</p>
      <ul class="proj-checks" id="projChecks">${step.checks.map(([d], n) => `<li data-n="${n}"><span class="mark">○</span> ${esc(d)}</li>`).join('')}</ul>
      ${last ? `<p class="muted small-text">${esc(t('projectFinalNote'))}</p>` : ''}
      <div class="row">
        <button class="btn purple" type="button" id="projCheck">✔ ${esc(t('checkProject'))}</button>
        <button class="btn outline small" type="button" id="projHint">💡 ${esc(t('showExample'))}</button>
      </div>
      <pre class="proj-hint hl-code" id="projHintBox" hidden><code>${ECO.highlight(step.hint || '', p.hintLang || (id === 'css' ? 'css' : MODES[p.mode]?.hl || 'html'))}</code></pre>
      <div class="proj-result" id="projResult" role="status" aria-live="polite">${st.done.includes(k) ? `<p class="good">✓ ${esc(t('stepDone'))}</p>` : ''}</div>
      <div class="proj-next" id="projNext"></div>
      <div class="proj-foot">
        <a class="small-text" href="${lessonLink(id, Math.max(0, lessons[id].findIndex(l => l.ch === step.after)))}">📖 ${esc(t('lessonsOfChapter', { ch: step.after }))}</a>
        <button class="btn ghost small" type="button" id="projRestart">↺ ${esc(t('restartProject'))}</button>
      </div>
    </div>`;
  if (st.done.includes(k)) showNextStep();
  $('#projHint').onclick = () => { const b = $('#projHintBox'); b.hidden = !b.hidden; };
  $('#projCheck').onclick = checkProjectStep;
  let armed = false;
  $('#projRestart').onclick = event => {
    if (!armed) { armed = true; event.currentTarget.textContent = '⚠ ' + t('restartConfirm'); return; }
    clearTimeout(projectSaveTimer);
    tryit.project = null;
    projectData[id] = { done: [] };
    saveProjects();
    location.hash = `project/${id}/0`;
    openTryit({ project: id, step: 0 });
  };
}

function showNextStep() {
  const id = tryit.project, k = tryit.step, p = PROJECTS[id];
  const box = $('#projNext');
  if (k < p.steps.length - 1) {
    const nextCh = p.steps[k + 1].after;
    const firstLesson = lessons[id].findIndex(l => l.ch === nextCh);
    box.innerHTML = `<p>${esc(t('nextStepText', { ch: nextCh }))}</p>
      <div class="row"><a class="btn green small" href="${lessonLink(id, Math.max(0, firstLesson))}">📖 ${esc(t('continueLessons'))}</a>
      <a class="btn outline small" href="#project/${id}/${k + 1}">${esc(t('nextStep'))} →</a></div>`;
  } else {
    const res = testResults[id];
    const passed = res && res.best >= PASS;
    box.innerHTML = `<div class="proj-finished"><h3>🎉 ${esc(t('projectComplete'))}</h3>
      <p>${esc(passed ? t('projectCertReady') : t('projectTakeTest', { pass: PASS }))}</p>
      <div class="row">${passed ? `<button class="btn green small" type="button" id="projCert">🎓 ${esc(t('getCertificate'))}</button>` : courses[id].full ? `<a class="btn green small" href="#test/${id}">📝 ${esc(t('courseTest'))}</a>` : ''}
      <button class="btn outline small" type="button" id="projDownload">⬇ ${esc(t('download'))}</button></div></div>`;
    if (passed) $('#projCert').onclick = () => openCertificate(id);
    $('#projDownload').onclick = () => $('#tryitDownload').click();
  }
}

/* ---------- project checks for every kind of language ---------- */
async function checkProjectCode(mode, code, checks, stdin) {
  const kind = MODES[mode] ? MODES[mode].kind : 'web';
  try {
    if (kind === 'python') return await checkPythonCode(code, checks);
    if (kind === 'sql') return await checkSqlCode(code, checks);
    if (kind === 'remote' || kind === 'kotlin' || kind === 'goplay') return await checkRemoteCode(mode, kind, code, checks, stdin);
  } catch { return checks.map(() => false); }
  return RUN.checkWeb(mode, code, checks, {}, runMessages());
}

const PY_CHECK_HELPERS = `
def _raises(f, kind=Exception):
    try:
        f()
    except kind:
        return True
    except Exception:
        return False
    return False

def _try(f, default=None):
    try:
        return f()
    except Exception:
        return default
`;

async function checkPythonCode(code, checks) {
  const py = await getPyodide();
  const lines = [];
  py.setStdout({ batched: s => lines.push(s) });
  py.setStderr({ batched: s => lines.push(s) });
  try { if (/^\s*(import|from)\s/m.test(code)) await py.loadPackagesFromImports(code); } catch { /* ImportError is shown by the checks */ }
  const scope = py.globals.get('dict')();
  await py.runPythonAsync('import builtins as _eco_b\n_eco_old_input = _eco_b.input\n_eco_b.input = lambda *a, **k: ""', { globals: scope });
  try { await py.runPythonAsync(code, { globals: scope }); } catch (e) { lines.push(String(e.message || e)); }
  try { await py.runPythonAsync('_eco_b.input = _eco_old_input', { globals: scope }); } catch { /* ignore */ }
  try { await py.runPythonAsync(PY_CHECK_HELPERS, { globals: scope }); } catch { /* ignore */ }
  scope.set('out', lines.join('\n'));
  scope.set('src', code);
  const results = [];
  for (const c of checks) {
    let ok = false;
    try { ok = py.runPython(`bool(${c})`, { globals: scope }) === true; } catch { ok = false; }
    results.push(ok);
  }
  try { py.runPython('import matplotlib.pyplot as _eco_plt\n_eco_plt.close("all")', { globals: scope }); } catch { /* matplotlib not used */ }
  scope.destroy();
  return results;
}

async function checkSqlCode(code, checks) {
  const SQL = await getSql();
  const db = new SQL.Database();
  db.exec(SQL_SEED);
  let last = [], ok = true, sets = [];
  const norm = v => typeof v === 'number' ? String(Math.round(v * 100) / 100) : v === null ? '∅' : String(v).trim().toLowerCase();
  const rowKey = row => JSON.stringify(row.map(norm).sort());
  try {
    for (const stmt of db.iterateStatements(code)) {
      const cols = stmt.getColumnNames();
      const rows = [];
      while (stmt.step()) rows.push(stmt.get());
      if (cols.length) {
        sets.push(rows);
        last = rows.map(v => Object.fromEntries(cols.map((c, i) => [c, v[i]])));
      }
    }
  } catch { ok = false; }
  const has = (sql, ordered) => {
    let ref;
    try { const r = db.exec(sql); ref = r.length ? r[r.length - 1].values : []; } catch { return false; }
    const want = ref.map(rowKey);
    if (!ordered) want.sort();
    return sets.some(rows => {
      if (rows.length !== want.length) return false;
      const got = rows.map(rowKey);
      if (!ordered) got.sort();
      return got.every((g, i) => g === want[i]);
    });
  };
  const q = sql => {
    try {
      const res = db.exec(sql);
      if (!res.length) return [];
      const r = res[res.length - 1];
      return r.values.map(v => Object.fromEntries(r.columns.map((c, i) => [c, v[i]])));
    } catch { return []; }
  };
  const results = checks.map(c => {
    try { return Boolean(new Function('q', 'src', 'last', 'ok', 'has', 'sets', 'return (' + c + ');')(q, code, last, ok, has, sets)); } catch { return false; }
  });
  db.close();
  return results;
}

async function checkRemoteCode(mode, kind, code, checks, stdin) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 90000);
  const runner = kind === 'kotlin' ? RUN.runKotlin : kind === 'goplay' ? RUN.runGo : (c, s, sig) => RUN.runRemote(mode, c, s, sig);
  let result;
  try { result = await runner(code, stdin, controller.signal); } finally { clearTimeout(timeout); }
  const parts = result.parts || [];
  const out = parts.filter(p => p.cls !== 'err' && p.cls !== 'note' && p.cls !== 'muted').map(p => p.text).join('\n');
  const errors = parts.filter(p => p.cls === 'err').map(p => p.text).join('\n');
  const ok = !errors && (!result.status || result.status === '0');
  return checks.map(c => {
    try { return Boolean(new Function('out', 'src', 'ok', 'errors', 'return (' + c + ');')(out, code, ok, errors)); } catch { return false; }
  });
}

async function checkProjectStep() {
  const id = tryit.project, k = tryit.step, p = PROJECTS[id];
  const st = projectStore(id);
  const step = p.steps[k];
  const last = k === p.steps.length - 1;
  const button = $('#projCheck');
  button.disabled = true;
  button.textContent = '⏳ ' + t('checking');
  st.code = editor.value;
  saveProjects();
  const all = last ? p.steps.flatMap((s, n) => s.checks.map(c => ({ n, c }))) : step.checks.map(c => ({ n: k, c }));
  const results = await checkProjectCode(p.mode, editor.value, all.map(x => x.c[1]), step.stdin || '');
  button.disabled = false;
  button.textContent = '✔ ' + t('checkProject');
  const mine = all.map((x, i) => ({ ...x, ok: results[i] })).filter(x => x.n === k);
  mine.forEach((x, i) => {
    const li = $(`#projChecks li[data-n="${i}"]`);
    if (!li) return;
    li.className = x.ok ? 'pass' : 'fail';
    li.querySelector('.mark').textContent = x.ok ? '✓' : '✗';
  });
  const earlier = all.map((x, i) => ({ ...x, ok: results[i] })).filter(x => x.n !== k && !x.ok);
  const passed = mine.every(x => x.ok) && !earlier.length;
  const box = $('#projResult');
  const failCount = mine.filter(x => !x.ok).length;
  box.innerHTML = passed
    ? `<p class="good">🎉 ${esc(t('stepPassed'))}</p>`
    : `<p class="bad">${esc(failCount ? t('stepFailed', { n: failCount }) : t('earlierBroken'))}</p>` +
      (earlier.length ? `<ul class="proj-earlier">${earlier.map(x => `<li>✗ ${esc(t('projectStepShort', { n: x.n + 1 }))}: ${esc(x.c[0])}</li>`).join('')}</ul>` : '');
  if (passed) {
    if (!st.done.includes(k)) st.done.push(k);
    if (last && st.done.length >= p.steps.length && !st.finished) st.finished = new Date().toISOString().slice(0, 10);
    saveProjects();
    $$('#projectPanel .proj-dot')[k]?.classList.add('done');
    const dot = $$('#projectPanel .proj-dot')[k];
    if (dot) dot.textContent = '✓';
    const nextDot = $$('#projectPanel .proj-dot')[k + 1];
    if (nextDot && nextDot.classList.contains('locked')) {
      nextDot.classList.remove('locked');
      nextDot.href = `#project/${id}/${k + 1}`;
      nextDot.removeAttribute('aria-disabled');
      nextDot.textContent = String(k + 2);
    }
    showNextStep();
  } else $('#projNext').innerHTML = '';
}

function showFrame(on) {
  frame.classList.toggle('hidden', !on);
  output.classList.toggle('hidden', on);
  $('#consoleWrap').classList.toggle('hidden', !on);
}
function setOutput(html) { output.innerHTML = html; }
function outText(text, cls = '') { return `<pre class="out ${cls}">${esc(text)}</pre>`; }
function partsHtml(parts) {
  return parts.map(p => (p.cls === 'note' ? `<p class="note">${esc(p.text)}</p>` : outText(p.text, p.cls || ''))).join('');
}
function runMessages() {
  return {
    form: t('formSent'), page: t('pageLink'), sample: t('sampleMedia'), noOutput: t('noOutput'),
    mongoNone: t('mongoNone'), gitSim: t('gitSim'), dockerSim: t('dockerSim'), dockerRunning: t('dockerRunning'),
    jsonOk: t('jsonOk'), jsonBad: t('jsonBad'), jsonArray: t('jsonArray'), jsonObject: t('jsonObject'), jsonValue: t('jsonValue'),
    jsonPaths: t('jsonPaths'), jsonEmpty: t('jsonEmpty'), jsonHintQuotes: t('jsonHintQuotes'), jsonHintComma: t('jsonHintComma'), jsonHintKeys: t('jsonHintKeys')
  };
}

window.addEventListener('message', event => {
  const data = event.data;
  if (event.source !== frame.contentWindow) return;
  if (data?.type === 'ecocode-storage' && data.data && typeof data.data === 'object') { writeJSON('ecocode-sandbox', data.data); return; }
  if (data?.type !== 'ecocode-console' || data.runId !== runCounter) return;
  if (consoleBox.childElementCount >= 200) return;
  const line = document.createElement('div');
  line.className = data.level === 'error' ? 'err' : data.level === 'warn' ? 'warn' : data.level === 'info' ? 'info' : '';
  line.textContent = (data.level === 'error' ? '✖ ' : data.level === 'warn' ? '⚠ ' : data.level === 'info' ? 'ℹ ' : '› ') + data.text;
  consoleBox.append(line);
  consoleBox.scrollTop = consoleBox.scrollHeight;
});

function runWeb(code) {
  showFrame(true);
  consoleBox.replaceChildren();
  frame.srcdoc = RUN.webDoc(tryit.mode, code, runCounter, readJSON('ecocode-sandbox'), runMessages());
}

let pyodidePromise = null;
function loadScript(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = resolve;
    s.onerror = () => reject(new Error('load failed'));
    document.head.append(s);
  });
}
function getPyodide() {
  if (!pyodidePromise) {
    pyodidePromise = loadScript(PYODIDE_URL + 'pyodide.js')
      .then(() => loadPyodide({ indexURL: PYODIDE_URL, env: { MPLBACKEND: 'AGG' } }))
      .then(py => {
        py.runPython(`
import builtins, js
def _eco_input(prompt=""):
    answer = js.window.prompt(str(prompt))
    if answer is None:
        answer = ""
    print(str(prompt) + answer)
    return answer
builtins.input = _eco_input
import warnings
warnings.filterwarnings('ignore', message='.*(non-GUI backend|non-interactive).*')

def _eco_figures():
    import sys
    if 'matplotlib.pyplot' not in sys.modules:
        return []
    import io, base64
    import matplotlib.pyplot as plt
    out = []
    for n in plt.get_fignums():
        buf = io.BytesIO()
        plt.figure(n).savefig(buf, format='png', bbox_inches='tight', dpi=90)
        out.append(base64.b64encode(buf.getvalue()).decode())
    plt.close('all')
    return out
`);
        return py;
      })
      .catch(error => { pyodidePromise = null; throw error; });
  }
  return pyodidePromise;
}

async function runPython(code, runId) {
  showFrame(false);
  setOutput(outText(t('loadingPy'), 'muted'));
  let py;
  try { py = await getPyodide(); } catch { if (runId === runCounter) setOutput(outText(t('loadError'), 'err')); return; }
  if (runId !== runCounter) return;
  const lines = [];
  py.setStdout({ batched: s => lines.push({ s }) });
  py.setStderr({ batched: s => lines.push({ s, err: true }) });
  try {
    if (/^\s*(import|from)\s/m.test(code)) {
      setOutput(outText(t('loadingPkgs'), 'muted'));
      await py.loadPackagesFromImports(code);
      if (runId !== runCounter) return;
    }
  } catch { /* unknown packages give a normal ImportError below */ }
  setOutput(outText(t('running'), 'muted'));
  await new Promise(r => setTimeout(r, 20));
  let error = null, figures = [];
  try {
    const scope = py.globals.get('dict')();
    await py.runPythonAsync(code, { globals: scope });
    scope.destroy();
  } catch (e) {
    const message = String(e.message || e);
    const trace = message.split('\n').filter(l => l.trim());
    const start = trace.findIndex(l => l.includes('File "<exec>"'));
    error = (start >= 0 ? trace.slice(start) : trace.slice(-3)).join('\n').replace(/File "<exec>", /g, '');
  }
  try { const f = py.globals.get('_eco_figures')(); figures = f.toJs(); f.destroy?.(); } catch { figures = []; }
  if (runId !== runCounter) return;
  const blocks = [];
  lines.forEach(l => { const last = blocks[blocks.length - 1]; if (last && last.err === Boolean(l.err)) last.s += '\n' + l.s; else blocks.push({ s: l.s, err: Boolean(l.err) }); });
  let html = blocks.map(b => outText(b.s, b.err ? 'err' : '')).join('');
  if (error) html += outText(error, 'err');
  html += figures.map(b64 => `<img class="py-figure" alt="Chart" src="data:image/png;base64,${b64}">`).join('');
  setOutput(html || outText(t('noOutput'), 'muted'));
}

let sqlPromise = null;
function getSql() {
  if (!sqlPromise) {
    sqlPromise = loadScript(SQLJS_URL + 'sql-wasm.js')
      .then(() => initSqlJs({ locateFile: file => SQLJS_URL + file }))
      .catch(error => { sqlPromise = null; throw error; });
  }
  return sqlPromise;
}

async function runSql(code, runId) {
  showFrame(false);
  setOutput(outText(t('loadingSql'), 'muted'));
  let SQL;
  try { SQL = await getSql(); } catch { if (runId === runCounter) setOutput(outText(t('loadError'), 'err')); return; }
  if (runId !== runCounter) return;
  const db = new SQL.Database();
  let html = `<p class="muted small-text">${esc(t('sqlNote'))}</p>`;
  try {
    db.exec(SQL_SEED);
    const results = db.exec(code);
    if (!results.length) {
      html += outText(t('queryOk', { count: db.getRowsModified() }));
    } else {
      html += results.map(({ columns, values }) => `<p class="records">${esc(t('recordsCount', { count: values.length }))}</p>
        <div class="table-wrap"><table class="result-table"><thead><tr>${columns.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead>
        <tbody>${values.map(row => `<tr>${row.map(v => `<td>${v === null ? '<em>NULL</em>' : esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`).join('');
    }
  } catch (e) {
    html += outText('Error: ' + (e.message || e), 'err');
  } finally {
    db.close();
  }
  setOutput(html);
}

async function runOnline(code, runId) {
  showFrame(false);
  const mode = tryit.mode;
  const kind = MODES[mode].kind;
  const started = Date.now();
  const where = kind === 'kotlin' ? 'play.kotlinlang.org' : kind === 'goplay' ? 'go.dev/play' : 'wandbox.org';
  const tick = () => {
    if (runId !== runCounter) return;
    setOutput(`<p class="muted">${esc(t('remoteRunning', { where, s: Math.round((Date.now() - started) / 1000) }))}</p>`);
  };
  tick();
  const timer = setInterval(tick, 1000);
  if (runAbort) runAbort.abort();
  const controller = new AbortController();
  runAbort = controller;
  const timeout = setTimeout(() => controller.abort(), 90000);
  try {
    const runner = kind === 'kotlin' ? RUN.runKotlin : kind === 'goplay' ? RUN.runGo : (c, s, sig) => RUN.runRemote(mode, c, s, sig);
    const result = await runner(code, $('#tryitStdin').value, controller.signal);
    if (runId !== runCounter) return;
    const seconds = ((Date.now() - started) / 1000).toFixed(1);
    const parts = result.parts.length ? result.parts : [{ text: t('noOutput'), cls: 'muted' }];
    const status = result.status && result.status !== '0' ? ` · ${t('exitCode', { n: result.status })}` : '';
    setOutput(partsHtml(parts) + `<p class="muted small-text run-meta">${esc(t('ranOn', { where, s: seconds }))}${esc(status)}</p>`);
  } catch (e) {
    if (runId !== runCounter) return;
    const lesson = tryit.course ? lessons[tryit.course][tryit.index] : null;
    const link = MODES[mode].link;
    let html = `<p class="note">${esc(controller.signal.aborted ? t('remoteSlow') : t('remoteFail'))}${link ? ` ${esc(t('tryHere'))} <a href="${link}" target="_blank" rel="noopener">${esc(link.replace('https://', ''))}</a>` : ''}</p>`;
    if (lesson?.out) html += `<p><strong>${esc(t('cppExpected'))}</strong></p>${outText(lesson.out)}`;
    setOutput(html);
  } finally {
    clearInterval(timer);
    clearTimeout(timeout);
  }
}

async function runTs(code, runId) {
  showFrame(false);
  setOutput(outText(t('running'), 'muted'));
  try {
    const result = await RUN.runTypeScript(code, $('#tryitStdin').value);
    if (runId !== runCounter) return;
    setOutput(partsHtml(result.parts.length ? result.parts : [{ text: t('noOutput'), cls: 'muted' }]));
  } catch {
    if (runId === runCounter) setOutput(outText(t('loadError'), 'err'));
  }
}

function runLocalText(fn, code) {
  showFrame(false);
  try { setOutput(partsHtml(fn(code, runMessages()).parts)); }
  catch (e) { setOutput(outText(String(e.message || e), 'err')); }
}

function runCode() {
  runCounter++;
  const code = editor.value;
  const m = MODES[tryit.mode];
  const kind = m ? m.kind : 'none';
  if (kind === 'web') runWeb(code);
  else if (kind === 'python') runPython(code, runCounter);
  else if (kind === 'sql') runSql(code, runCounter);
  else if (kind === 'remote' || kind === 'kotlin' || kind === 'goplay') runOnline(code, runCounter);
  else if (kind === 'ts') runTs(code, runCounter);
  else if (kind === 'json') runLocalText(RUN.runJson, code);
  else if (kind === 'mongo') runLocalText(RUN.runMongo, code);
  else if (kind === 'git') runLocalText(RUN.runGit, code);
  else if (kind === 'docker') runLocalText(RUN.runDocker, code);
  else {
    showFrame(false);
    const lesson = tryit.course ? lessons[tryit.course][tryit.index] : null;
    let html = `<p class="note">${esc(t('noRun'))}${m?.link ? ` <a href="${m.link}" target="_blank" rel="noopener">${esc(m.link.replace('https://', ''))}</a>` : ''}</p>`;
    if (lesson?.out) html += `<p><strong>${esc(t('cppExpected'))}</strong></p>${outText(lesson.out)}`;
    setOutput(html);
  }
}

$('#tryitRun').onclick = runCode;
$('#tryitReset').onclick = () => { editor.value = tryit.original; syncEditor(); runCode(); };
$('#tryitCopy').onclick = event => copyText(editor.value, event.currentTarget);
$('#tryitSave').onclick = event => {
  const saved = savedLab();
  saved[tryit.mode] = editor.value;
  saved.mode = tryit.mode;
  if (writeJSON('ecocode-lab', saved)) flash(event.currentTarget, t('saved'), t('save'));
};
$('#tryitDownload').onclick = () => {
  const ext = MODES[tryit.mode]?.ext || 'txt';
  const blob = new Blob([editor.value], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'ecocode.' + ext;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
$('#tryitMode').onchange = event => {
  const saved = savedLab();
  saved.mode = event.target.value;
  writeJSON('ecocode-lab', saved);
  location.hash = 'playground/' + event.target.value;
};
function syncEditor() {
  const code = editor.value;
  $('#editorHl').innerHTML = ECO.highlight(code, MODES[tryit.mode]?.hl) + '\n ';
  const lines = code.split('\n').length;
  const gutter = $('#editorGutter');
  if (gutter.dataset.n !== String(lines)) {
    gutter.textContent = Array.from({ length: lines }, (_, i) => i + 1).join('\n');
    gutter.dataset.n = lines;
  }
  scrollEditor();
}
function scrollEditor() {
  $('#editorHl').style.transform = `translate(${-editor.scrollLeft}px, ${-editor.scrollTop}px)`;
  $('#editorGutter').style.transform = `translateY(${-editor.scrollTop}px)`;
}
editor.addEventListener('input', syncEditor);
editor.addEventListener('scroll', scrollEditor);
editor.addEventListener('keydown', event => {
  if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
    event.preventDefault();
    runCode();
  } else if (event.key === 'Tab' && !event.shiftKey) {
    event.preventDefault();
    const { selectionStart: s, selectionEnd: e, value } = editor;
    editor.value = value.slice(0, s) + '  ' + value.slice(e);
    editor.selectionStart = editor.selectionEnd = s + 2;
    syncEditor();
  }
});

/* ---------- references ---------- */
function renderReference(id) {
  const box = $('#referenceContent');
  const ref = ECO.refs[id];
  if (!ref) {
    box.innerHTML = `<h1>${esc(t('refTitle'))}</h1><p class="muted">${esc(t('refIntro'))}</p>
      <div class="feature-grid">${Object.entries(ECO.refs).map(([rid, r]) => `<a class="feature" href="#reference/${rid}">
        <span>${esc(courses[rid]?.icon || '📚')}</span><h3>${esc(tr(r.title))}</h3><p>${esc(t('refCount', { count: r.rows.length }))}</p></a>`).join('')}</div>`;
    document.title = t('refTitle') + ' | ECOCODE';
    return;
  }
  const idx = LANGS.indexOf(language) + 1;
  box.innerHTML = `<nav class="breadcrumbs"><a href="#reference">${esc(t('refTitle'))}</a> › ${esc(tr(ref.title))}</nav>
    <h1>${esc(tr(ref.title))}</h1>
    <div class="filter-row"><input id="refFilter" type="search" placeholder="${esc(t('refFilter'))}" aria-label="${esc(t('refFilter'))}"></div>
    <div class="table-wrap"><table class="ref-table"><thead><tr><th>${esc(tr(ref.head[0]))}</th><th>${esc(tr(ref.head[1]))}</th></tr></thead>
    <tbody>${ref.rows.map(row => `<tr><td><code>${esc(row[0])}</code></td><td>${esc(row[idx] || row[1])}</td></tr>`).join('')}</tbody></table></div>`;
  $('#refFilter').addEventListener('input', event => {
    const q = event.target.value.toLowerCase().trim();
    $$('.ref-table tbody tr').forEach(tr => { tr.hidden = !tr.textContent.toLowerCase().includes(q); });
  });
  document.title = tr(ref.title) + ' | ECOCODE';
}

/* ---------- exercises hub ---------- */
function renderExercises() {
  $('#exercisesContent').innerHTML = `<h1>${esc(t('exTitle'))}</h1><p class="muted">${esc(t('exIntro'))}</p>
    <div class="ex-grid">${fullIds.map(id => {
      const list = lessons[id];
      const done = list.filter((_, n) => solvedExercises[`${id}:${n}`]).length;
      return `<div class="ex-card"><h2>${esc(courses[id].icon)} ${esc(courses[id].name)}</h2>
        <p class="muted">${esc(t('solved', { done, total: list.length }))}</p>
        <div class="progress-track"><div style="width:${Math.round(done / list.length * 100)}%"></div></div>
        <ol>${list.map((lesson, n) => `<li><a href="#course/${id}/${n}/exercise">${solvedExercises[`${id}:${n}`] ? '✓ ' : ''}${esc(tr(lesson.t))}</a></li>`).join('')}</ol></div>`;
    }).join('')}</div>`;
  document.title = t('exTitle') + ' | ECOCODE';
}

/* ---------- course tests, certificates, dashboard ---------- */
const testResults = readJSON('ecocode-tests');
const PASS = 70;

function shuffle(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function renderTest(id) {
  const course = courses[id];
  const picked = shuffle(lessons[id].map((l, n) => ({ q: l.q, n }))).slice(0, 10);
  const best = testResults[id];
  const box = $('#testContent');
  box.innerHTML = `<nav class="breadcrumbs"><a href="#home">ECOCODE</a> › <a href="${lessonLink(id, 0)}">${esc(course.name)}</a> › ${esc(t('courseTest'))}</nav>
    <h1>📝 ${esc(t('testTitle', { name: course.name }))}</h1>
    <p class="muted">${esc(t('testIntro', { count: picked.length, pass: PASS }))}</p>
    ${best ? `<p class="note">${esc(t('bestScore', { score: best.best }))}${best.best >= PASS ? ' — <a href="#dashboard">' + esc(t('viewCertificate')) + '</a>' : ''}</p>` : ''}
    <form id="testForm">${picked.map(({ q }, k) => `<fieldset class="quiz test-q" data-k="${k}">
      <legend><strong>${k + 1}.</strong> ${esc(tr(q[0]))}</legend>
      ${q[1].map((a, n) => `<label><input type="radio" name="q${k}" value="${n}"> ${esc(tr(a))}</label>`).join('')}
      <div class="feedback" role="status"></div></fieldset>`).join('')}
      <div class="row"><button class="btn green" type="submit">${esc(t('finishTest'))}</button>
      <a class="btn outline" href="#test/${id}">${esc(t('newQuestions'))}</a></div>
    </form>
    <div id="testResult" class="test-result" role="status" aria-live="polite"></div>`;

  $('#testForm').addEventListener('submit', event => {
    event.preventDefault();
    let right = 0;
    picked.forEach(({ q }, k) => {
      const fs = $(`.test-q[data-k="${k}"]`);
      const choice = fs.querySelector('input:checked');
      const ok = choice && Number(choice.value) === q[2];
      if (ok) right++;
      const fb = fs.querySelector('.feedback');
      fb.textContent = ok ? '✓ ' + t('quizCorrect') : t('quizWrong', { a: tr(q[1][q[2]]) });
      fb.className = 'feedback ' + (ok ? 'good' : 'bad');
      fs.querySelectorAll('input').forEach(i => { i.disabled = true; });
    });
    const score = Math.round(right / picked.length * 100);
    const prev = testResults[id] || {};
    testResults[id] = { ...prev, best: Math.max(prev.best || 0, score), last: score, date: prev.date && prev.best >= score ? prev.date : new Date().toISOString().slice(0, 10) };
    writeJSON('ecocode-tests', testResults);
    $('#testForm button[type=submit]').disabled = true;
    const passed = score >= PASS;
    const needProject = passed && !projectFinished(id);
    $('#testResult').innerHTML = `<h2>${esc(t('yourScore', { score, right, total: picked.length }))}</h2>
      <p>${esc(passed ? (needProject ? t('testPassedProject') : t('testPassed')) : t('testFailed', { pass: PASS }))}</p>
      <div class="row">${passed && !needProject ? `<button class="btn green" type="button" id="getCert">🎓 ${esc(t('getCertificate'))}</button>` : ''}
      ${needProject ? `<a class="btn purple" href="#project/${id}/${projectCurrent(id)}">🛠 ${esc(t('finishProject'))}</a>` : ''}
      <a class="btn outline" href="#test/${id}">${esc(t('tryAgain'))}</a>
      <a class="btn outline" href="${lessonLink(id, 0)}">${esc(t('backToCourse'))}</a></div>`;
    if (passed && !needProject) $('#getCert').onclick = () => openCertificate(id);
    $('#testResult').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  document.title = `${t('testTitle', { name: course.name })} | ECOCODE`;
}

function certificateId(id, name, date) {
  let h = 0;
  for (const ch of id + name + date) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return 'EC-' + id.toUpperCase().slice(0, 3) + '-' + h.toString(36).toUpperCase().padStart(6, '0').slice(0, 6);
}

function openCertificate(id) {
  const result = testResults[id];
  if (!result || result.best < PASS || !projectFinished(id)) return;
  const dlg = $('#certDialog');
  const nameInput = $('#certName');
  nameInput.value = result.name || readJSON('ecocode-profile').name || '';
  const draw = () => {
    const name = nameInput.value.trim() || t('yourName');
    const date = result.date || new Date().toISOString().slice(0, 10);
    $('#certificate').innerHTML = `<div class="cert-inner">
      <div class="cert-brand"><span>&lt;/&gt;</span> ECO<b>CODE</b></div>
      <div class="cert-title">${esc(t('certTitle'))}</div>
      <p class="cert-small">${esc(t('certThis'))}</p>
      <div class="cert-name">${esc(name)}</div>
      <p class="cert-text">${esc(t('certText', { name: courses[id].name, score: result.best }))}${PROJECTS[id] ? ' ' + esc(t('certProject', { project: PROJECTS[id].title })) : ''}</p>
      <div class="cert-foot"><div><b>${esc(date)}</b><span>${esc(t('certDate'))}</span></div>
      <div class="cert-seal">🎓</div>
      <div><b>${esc(certificateId(id, name, date))}</b><span>${esc(t('certId'))}</span></div></div>
    </div>`;
  };
  nameInput.oninput = draw;
  $('#certSave').onclick = () => {
    result.name = nameInput.value.trim();
    writeJSON('ecocode-tests', testResults);
    const profile = readJSON('ecocode-profile');
    profile.name = result.name;
    writeJSON('ecocode-profile', profile);
    flash($('#certSave'), t('saved'), t('save'));
  };
  $('#certPrint').onclick = () => {
    result.name = nameInput.value.trim();
    writeJSON('ecocode-tests', testResults);
    window.print();
  };
  draw();
  dlg.hidden = false;
  document.body.classList.add('cert-open');
  nameInput.focus();
}
function closeCertificate() {
  $('#certDialog').hidden = true;
  document.body.classList.remove('cert-open');
}
$('#certClose').onclick = closeCertificate;
$('#certDialog').addEventListener('click', event => { if (event.target.id === 'certDialog') closeCertificate(); });

function renderDashboard() {
  const started = id => lessons[id].some((_, n) => progress[`${id}:${n}`] || solvedExercises[`${id}:${n}`]);
  const card = id => {
    const list = lessons[id];
    const done = list.filter((_, n) => progress[`${id}:${n}`]).length;
    const solved = list.filter((_, n) => solvedExercises[`${id}:${n}`]).length;
    const res = testResults[id];
    const pct = Math.round(done / list.length * 100);
    return `<div class="dash-card">
      <h2>${esc(courses[id].icon)} ${esc(courses[id].name)}</h2>
      <div class="progress-track"><div style="width:${pct}%"></div></div>
      <p class="muted">${esc(t('progress', { done, total: list.length }))}${courses[id].full ? ' · ' + esc(t('solved', { done: solved, total: list.length })) : ''}</p>
      ${courses[id].full ? `<p>${res ? esc(t('bestScore', { score: res.best })) : esc(t('noTestYet'))}</p>` : ''}
      ${PROJECTS[id] ? `<p>🛠 ${esc(t('projectProgress', { done: projectStore(id).done.length, total: PROJECTS[id].steps.length }))}</p>` : ''}
      <div class="row">
        <a class="btn green small" href="${lessonLink(id, Math.min(done, list.length - 1))}">${esc(done ? t('continue') : t('start'))}</a>
        ${courses[id].full ? `<a class="btn outline small" href="#test/${id}">📝 ${esc(t('courseTest'))}</a>` : ''}
        ${PROJECTS[id] ? `<a class="btn outline small" href="#project/${id}/${projectCurrent(id)}">🛠 ${esc(t('courseProject'))}</a>` : ''}
        ${res && res.best >= PASS && projectFinished(id) ? `<button class="btn dark small" type="button" data-cert="${id}">🎓 ${esc(t('certificate'))}</button>` : ''}
      </div></div>`;
  };
  const intro = introIds.filter(started);
  const certs = fullIds.filter(id => testResults[id]?.best >= PASS && projectFinished(id)).length;
  const lessonsDone = Object.keys(progress).length;
  const exDone = Object.keys(solvedExercises).length;
  $('#dashboardContent').innerHTML = `<h1>${esc(t('myLearning'))}</h1>
    <div class="stat-row">
      <div class="stat"><b>${lessonsDone}</b><span>${esc(t('statLessons'))}</span></div>
      <div class="stat"><b>${exDone}</b><span>${esc(t('statExercises'))}</span></div>
      <div class="stat"><b>${certs}</b><span>${esc(t('statCerts'))}</span></div>
    </div>
    <div class="ex-grid">${fullIds.map(card).join('')}${intro.map(card).join('')}</div>
    <div class="reset-box"><button class="btn outline small" type="button" id="resetAll">${esc(t('resetAll'))}</button>
    <span id="resetHint" class="muted small-text"></span></div>`;
  $$('[data-cert]').forEach(b => { b.onclick = () => openCertificate(b.dataset.cert); });
  let armed = false;
  $('#resetAll').onclick = () => {
    if (!armed) { armed = true; $('#resetHint').textContent = t('resetConfirm'); return; }
    ['ecocode-progress', 'ecocode-exercises', 'ecocode-tests', 'ecocode-projects'].forEach(k => { try { localStorage.removeItem(k); } catch {} });
    for (const o of [progress, solvedExercises, testResults, projectData]) for (const k of Object.keys(o)) delete o[k];
    renderDashboard();
  };
  document.title = t('myLearning') + ' | ECOCODE';
}

/* ---------- search ---------- */
function renderSearch(term) {
  const q = term.trim().toLowerCase();
  const box = $('#searchResults');
  if (!q) { $('#searchSummary').textContent = t('emptySearch'); box.replaceChildren(); return; }
  const matches = ECO.order.flatMap(id => lessons[id].map((lesson, n) => ({ id, n, lesson })))
    .filter(({ id, lesson }) => [courses[id].name, ...[].concat(lesson.t), ...[].concat(lesson.b)].some(v => String(v).toLowerCase().includes(q)));
  $('#searchSummary').textContent = t('searchCount', { count: matches.length, term });
  box.innerHTML = matches.length ? matches.slice(0, 80).map(({ id, n, lesson }) => {
    const text = (Array.isArray(lesson.b) ? tr(lesson.b) : lesson.b).replace(/[`*]/g, '');
    return `<a class="search-item" href="${lessonLink(id, n)}"><strong>${esc(courses[id].name)} — ${esc(tr(lesson.t))}</strong>
      <small>${esc(text.length > 140 ? text.slice(0, 140) + '…' : text)}</small></a>`;
  }).join('') : `<p>${esc(t('noResults'))}</p>`;
  document.title = t('searchHeading') + ' | ECOCODE';
}
function goSearch(term) {
  term = term.trim();
  if (!term) return;
  const hash = '#search/' + encodeURIComponent(term);
  if (location.hash === hash) route(); else location.hash = hash;
}
$('#globalSearch').addEventListener('keydown', event => {
  if (event.key === 'Enter' && !event.isComposing) goSearch(event.target.value);
});
$('#heroSearchForm').addEventListener('submit', event => {
  event.preventDefault();
  goSearch($('#heroSearch').value);
});

/* ---------- Code Coach ---------- */
const coachKnowledge = [
  { terms: ['error', 'bug', 'debug', 'fix', 'ошибка', 'ошибку', 'ошибки', 'хато', 'хаторо', 'хатогӣ'], answer: [
    'Debugging checklist:\n1. Read the exact error message and the line number.\n2. Check spelling, brackets ( ) { } [ ] and quotes.\n3. In Python, check indentation and colons.\n4. In JavaScript, look at the Console under the result.\n5. Change one thing at a time and run again.',
    'Как искать ошибку:\n1. Прочитайте текст ошибки и номер строки.\n2. Проверьте написание, скобки ( ) { } [ ] и кавычки.\n3. В Python проверьте отступы и двоеточия.\n4. В JavaScript посмотрите в Консоль под результатом.\n5. Меняйте по одной вещи и запускайте снова.',
    'Чӣ тавр хаторо ёфтан:\n1. Матни хато ва рақами сатрро хонед.\n2. Навиштан, қавсҳо ( ) { } [ ] ва нохунакҳоро санҷед.\n3. Дар Python фосилаҳо ва ду нуқтаҳоро санҷед.\n4. Дар JavaScript ба Консоли зери натиҷа нигоҳ кунед.\n5. Ҳар дафъа як чизро иваз карда, аз нав иҷро кунед.'] },
  { terms: ['flexbox', 'flex'], answer: [
    'CSS Flexbox puts items in a row or a column:\n\n.container { display: flex; gap: 16px; justify-content: center; }\n\nTry justify-content: space-between or flex-direction: column. See CSS → Flexbox.',
    'CSS Flexbox располагает элементы в строку или столбец:\n\n.container { display: flex; gap: 16px; justify-content: center; }\n\nПопробуйте justify-content: space-between или flex-direction: column. См. CSS → Flexbox.',
    'CSS Flexbox элементҳоро дар сатр ё сутун ҷойгир мекунад:\n\n.container { display: flex; gap: 16px; justify-content: center; }\n\njustify-content: space-between ё flex-direction: column-ро санҷед. Нигаред: CSS → Flexbox.'] },
  { terms: ['grid', 'сетка', 'тӯр'], answer: [
    'CSS Grid makes rows and columns:\n\n.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }\n\nSee CSS → Grid.',
    'CSS Grid создаёт строки и столбцы:\n\n.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }\n\nСм. CSS → Grid.',
    'CSS Grid сатрҳо ва сутунҳо месозад:\n\n.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }\n\nНигаред: CSS → Grid.'] },
  { terms: ['html', 'tag', 'heading', 'paragraph', 'тег', 'теги'], answer: [
    'HTML gives a page its structure:\n\n<h1>My first page</h1>\n<p>Hello from ECOCODE!</p>\n\nStart the HTML tutorial and click “Try it Yourself” on any example.',
    'HTML задаёт структуру страницы:\n\n<h1>My first page</h1>\n<p>Hello from ECOCODE!</p>\n\nНачните учебник HTML и нажмите «Попробуйте сами» у любого примера.',
    'HTML сохтори саҳифаро муайян мекунад:\n\n<h1>My first page</h1>\n<p>Hello from ECOCODE!</p>\n\nДарсномаи HTML-ро оғоз кунед ва дар ҳар мисол «Худатон санҷед»-ро пахш кунед.'] },
  { terms: ['css', 'style', 'color', 'colour', 'цвет', 'стиль', 'ранг', 'услуб'], answer: [
    'CSS controls how a page looks:\n\nh1 { color: green; font-size: 36px; }\n\nThe CSS tutorial covers selectors, colors, the box model, Flexbox and Grid.',
    'CSS отвечает за внешний вид страницы:\n\nh1 { color: green; font-size: 36px; }\n\nВ учебнике CSS есть селекторы, цвета, блочная модель, Flexbox и Grid.',
    'CSS намуди саҳифаро идора мекунад:\n\nh1 { color: green; font-size: 36px; }\n\nДарсномаи CSS селекторҳо, рангҳо, модели қуттӣ, Flexbox ва Grid-ро дар бар мегирад.'] },
  { terms: ['javascript', 'js', 'function', 'dom', 'event', 'функция', 'функсия'], answer: [
    'JavaScript adds behavior:\n\ndocument.getElementById("btn").addEventListener("click", () => {\n  console.log("Clicked!");\n});\n\nSee JavaScript → DOM and Events.',
    'JavaScript добавляет поведение:\n\ndocument.getElementById("btn").addEventListener("click", () => {\n  console.log("Clicked!");\n});\n\nСм. JavaScript → DOM и события.',
    'JavaScript рафтор илова мекунад:\n\ndocument.getElementById("btn").addEventListener("click", () => {\n  console.log("Clicked!");\n});\n\nНигаред: JavaScript → DOM ва рӯйдодҳо.'] },
  { terms: ['python', 'питон', 'пайтон'], answer: [
    'Python is great for beginners:\n\nname = "ECOCODE"\nfor i in range(3):\n    print(i, name)\n\nPython really runs in the ECOCODE Code Lab. Open the Python tutorial to start.',
    'Python отлично подходит новичкам:\n\nname = "ECOCODE"\nfor i in range(3):\n    print(i, name)\n\nPython по-настоящему работает в песочнице ECOCODE. Откройте учебник Python.',
    'Python барои навомӯзон хеле мувофиқ аст:\n\nname = "ECOCODE"\nfor i in range(3):\n    print(i, name)\n\nPython дар озмоишгоҳи ECOCODE воқеан кор мекунад. Дарсномаи Python-ро кушоед.'] },
  { terms: ['loop', 'for', 'while', 'цикл', 'циклы', 'давр'], answer: [
    'Loops repeat code.\nPython: for i in range(5): print(i)\nJavaScript: for (let i = 0; i < 5; i++) { console.log(i); }\nC++: for (int i = 0; i < 5; i++) { cout << i; }',
    'Циклы повторяют код.\nPython: for i in range(5): print(i)\nJavaScript: for (let i = 0; i < 5; i++) { console.log(i); }\nC++: for (int i = 0; i < 5; i++) { cout << i; }',
    'Даврҳо кодро такрор мекунанд.\nPython: for i in range(5): print(i)\nJavaScript: for (let i = 0; i < 5; i++) { console.log(i); }\nC++: for (int i = 0; i < 5; i++) { cout << i; }'] },
  { terms: ['sql', 'database', 'select', 'query', 'база', 'запрос', 'пойгоҳ'], answer: [
    'SQL reads data from tables:\n\nSELECT name, score FROM Students WHERE score >= 80 ORDER BY score DESC;\n\nThe SQL tutorial has a demo database you can query in the browser.',
    'SQL читает данные из таблиц:\n\nSELECT name, score FROM Students WHERE score >= 80 ORDER BY score DESC;\n\nВ учебнике SQL есть учебная база, к которой можно делать запросы прямо в браузере.',
    'SQL маълумотро аз ҷадвалҳо мехонад:\n\nSELECT name, score FROM Students WHERE score >= 80 ORDER BY score DESC;\n\nДар дарсномаи SQL пойгоҳи таълимӣ ҳаст, ки дар браузер дархост кардан мумкин аст.'] },
  { terms: ['c++', 'cpp'], answer: [
    'C++ is a compiled language:\n\n#include <iostream>\nusing namespace std;\nint main() { cout << "Hello"; return 0; }\n\nUse a C++ compiler (Code::Blocks, VS Code with g++ or an online compiler) to run it.',
    'C++ — компилируемый язык:\n\n#include <iostream>\nusing namespace std;\nint main() { cout << "Hello"; return 0; }\n\nДля запуска нужен компилятор C++ (Code::Blocks, VS Code с g++ или онлайн-компилятор).',
    'C++ забони компилятсияшаванда аст:\n\n#include <iostream>\nusing namespace std;\nint main() { cout << "Hello"; return 0; }\n\nБарои иҷро компилятори C++ лозим аст (Code::Blocks, VS Code бо g++ ё компилятори онлайн).'] },
  { terms: ['test', 'certificate', 'тест', 'сертификат', 'шаҳодатнома'], answer: [
    'Every full course has a 10-question test. Score 70% or more and you can print a certificate with your name. Open “My learning” to see your results.',
    'В каждом полном курсе есть тест из 10 вопросов. Наберите 70% или больше — и сможете распечатать сертификат со своим именем. Результаты — в разделе «Моё обучение».',
    'Ҳар курси пурра тести 10-саволӣ дорад. Агар 70% ё бештар гиред, шаҳодатномаро бо номи худ чоп карда метавонед. Натиҷаҳо дар «Омӯзиши ман».'] },
  { terms: ['exercise', 'practice', 'practise', 'упражнение', 'упражнения', 'машқ'], answer: [
    'Open the Exercises page: every lesson has a fill-in-the-blank exercise and a quiz. Solved exercises get a ✓.',
    'Откройте раздел «Упражнения»: в каждом уроке есть задание с пропуском и тест. Решённые отмечаются ✓.',
    'Саҳифаи «Машқҳо»-ро кушоед: ҳар дарс машқи пур кардани ҷойи холӣ ва тест дорад. Машқҳои ҳалшуда бо ✓ қайд мешаванд.'] }
];
const coachFallback = [
  'I am an offline study helper with a limited set of topics. Try asking about HTML, CSS, JavaScript, Python, C++, SQL, loops, Flexbox, Grid, errors, tests or exercises.',
  'Я офлайн-помощник, и тем у меня немного. Спросите про HTML, CSS, JavaScript, Python, C++, SQL, циклы, Flexbox, Grid, ошибки, тесты или упражнения.',
  'Ман ёрдамчии офлайн ҳастам ва мавзӯъҳоям маҳдуданд. Дар бораи HTML, CSS, JavaScript, Python, C++, SQL, даврҳо, Flexbox, Grid, хатоҳо, тестҳо ё машқҳо пурсед.'
];
function coachAnswer(question) {
  const words = new Set(question.toLowerCase().match(/c\+\+|[\p{L}\p{N}_]+/gu) ?? []);
  const topic = coachKnowledge.find(item => item.terms.some(term => words.has(term)));
  return tr(topic ? topic.answer : coachFallback);
}
function coachMessage(text, role) {
  const el = document.createElement('div');
  el.className = 'coach-msg ' + role;
  el.textContent = text;
  $('#coachChat').append(el);
  $('#coachChat').scrollTop = $('#coachChat').scrollHeight;
}
function resetCoach() {
  $('#coachChat').replaceChildren();
  coachMessage(t('coachWelcome'), 'bot');
}
$('#coachForm').addEventListener('submit', event => {
  event.preventDefault();
  const input = $('#coachInput');
  const q = input.value.trim();
  if (!q) return;
  coachMessage(q, 'user');
  coachMessage(coachAnswer(q), 'bot');
  input.value = '';
});
$('#clearCoach').onclick = resetCoach;

/* ---------- global events ---------- */
$('#menuBtn').onclick = () => setMenu(!$('#mainNav').classList.contains('open'));
$('#openSidebar').onclick = () => { setSidebar(true); $('#closeSidebar').focus(); };
$('#closeSidebar').onclick = () => { setSidebar(false); $('#openSidebar').focus(); };
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (!$('#certDialog').hidden) { closeCertificate(); return; }
  if ($('#sidebar').classList.contains('open')) $('#closeSidebar').click();
  else if ($('#mainNav').classList.contains('open')) { setMenu(false); $('#menuBtn').focus(); }
});
$('.skip').addEventListener('click', event => {
  event.preventDefault();
  $('#main').focus();
});
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (link && link.getAttribute('href') === location.hash && !event.ctrlKey && !event.metaKey) {
    event.preventDefault();
    route();
  }
});
$('#catalogFilter').addEventListener('input', filterCatalog);
$('#language').value = language;
$('#language').addEventListener('change', event => {
  language = event.target.value;
  try { localStorage.setItem('ecocode-language', language); } catch {}
  applyTranslations();
  renderStatic();
  if ($('#coachChat').childElementCount <= 1) resetCoach();
  const keepEditor = !$('#tryitView').classList.contains('hidden');
  if (keepEditor) {
    const code = editor.value;
    route();
    editor.value = code;
    syncEditor();
  } else {
    route();
  }
});

function measureHeader() {
  document.documentElement.style.setProperty('--top-h', $('.topbar').offsetHeight + 'px');
}
window.addEventListener('resize', measureHeader);
measureHeader();

$('#year').textContent = new Date().getFullYear();
applyTranslations();
renderStatic();
resetCoach();
window.addEventListener('hashchange', route);
route();
