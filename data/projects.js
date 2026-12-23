/* Course projects: one project per course that grows chapter by chapter.
   Each step: after (chapter name), t (title), goal (text), tasks (shown as checklist, one per check),
   checks (JS expressions run inside the student's page), hint (example code). */
ECO.projects = ECO.projects || {};

ECO.projects.html = {
  title: 'My Personal Website',
  intro: 'You will build one real website about yourself. Every chapter adds a new part. At the end you have a complete page you can show to anyone.',
  mode: 'web',
  starter: '<!DOCTYPE html>\n<html>\n<head>\n  <title></title>\n</head>\n<body>\n\n  <!-- Step 1: write your page here -->\n\n</body>\n</html>',
  steps: [
    {
      after: 'HTML Basics',
      t: 'Your first page',
      goal: 'Start your website. Write who you are, add a picture and a link.',
      checks: [
        ['The page starts with <!DOCTYPE html>', "/^\\s*<!DOCTYPE html>/i.test(src)"],
        ['The page has a title in <head>', "document.title.trim().length > 0"],
        ['One <h1> with your name', "count('h1') === 1 && text('h1').length > 1"],
        ['At least 2 paragraphs about you', "$$('p').filter(p => p.textContent.trim().length > 10).length >= 2"],
        ['Some important words in <strong> or <em>', "count('strong, em, b, i') >= 1"],
        ['A link to another website', "$$('a[href]').some(a => /^https?:/.test(a.getAttribute('href')))"],
        ['A picture with alt text', "$$('img').some(i => (i.getAttribute('alt') || '').trim().length > 0)"],
        ['A comment in your code', "/<!--[\\s\\S]*?-->/.test(src)"]
      ],
      hint: '<h1>Madina Karimova</h1>\n<p>I am a student from <strong>Dushanbe</strong>. I love <em>coding</em>.</p>\n<p>My favourite site is <a href="https://www.wikipedia.org">Wikipedia</a>.</p>\n<img src="me.jpg" alt="Photo of Madina">'
    },
    {
      after: 'Lists and Tables',
      t: 'Hobbies, goals and timetable',
      goal: 'Add lists and a table to your page.',
      checks: [
        ['A <h2> heading for a new part', "count('h2') >= 1"],
        ['A bulleted list (<ul>) with at least 3 hobbies', "$$('ul').some(u => u.querySelectorAll(':scope > li').length >= 3)"],
        ['A numbered list (<ol>) with at least 3 goals', "$$('ol').some(o => o.querySelectorAll(':scope > li').length >= 3)"],
        ['A table with header cells (<th>)', "count('table th') >= 2"],
        ['The table has at least 3 rows', "count('table tr') >= 3"]
      ],
      hint: '<h2>My hobbies</h2>\n<ul>\n  <li>Football</li>\n  <li>Reading</li>\n  <li>Drawing</li>\n</ul>\n<h2>My goals</h2>\n<ol>\n  <li>Learn HTML</li>\n  <li>Learn CSS</li>\n  <li>Build my own app</li>\n</ol>\n<table>\n  <tr><th>Day</th><th>Lesson</th></tr>\n  <tr><td>Monday</td><td>ICT</td></tr>\n  <tr><td>Tuesday</td><td>Math</td></tr>\n</table>'
    },
    {
      after: 'Page Structure',
      t: 'Give your page a structure',
      goal: 'Organise the page like a real website: a header with a menu, sections, and a footer.',
      checks: [
        ['<meta charset="utf-8"> in <head>', "!!document.querySelector('head meta[charset]')"],
        ['A viewport meta tag for phones', "!!document.querySelector('meta[name=viewport]')"],
        ['A <header> that contains your <h1>', "!!document.querySelector('header h1')"],
        ['A <nav> menu with at least 3 links', "count('nav a') >= 3"],
        ['Every menu link jumps to a part of your page (#id)', "count('nav a') >= 3 && $$('nav a').every(a => /^#./.test(a.getAttribute('href') || '') && document.getElementById(a.getAttribute('href').slice(1)))"],
        ['A <main> with at least 3 <section> elements that have an id', "$$('main section[id]').length >= 3"],
        ['A <footer> at the bottom', "!!document.querySelector('footer')"],
        ['At least one element with a class attribute', "count('body [class]') >= 1"]
      ],
      hint: '<header>\n  <h1>Madina Karimova</h1>\n  <nav>\n    <a href="#about">About</a>\n    <a href="#hobbies">Hobbies</a>\n    <a href="#timetable">Timetable</a>\n  </nav>\n</header>\n<main>\n  <section id="about" class="card"> ... </section>\n  <section id="hobbies"> ... </section>\n  <section id="timetable"> ... </section>\n</main>\n<footer>&copy; 2026 Madina</footer>'
    },
    {
      after: 'HTML Forms',
      t: 'A contact form',
      goal: 'Add a "Contact me" section with a form people can fill in.',
      checks: [
        ['A <form> inside a section with id="contact"', "!!document.querySelector('#contact form')"],
        ['A text field for the name that is required', "!!document.querySelector('form input[type=text][required], form input:not([type])[required]')"],
        ['An email field (type="email")', "!!document.querySelector('form input[type=email]')"],
        ['A <select> or radio buttons', "count('form select') + count('form input[type=radio]') >= 1"],
        ['A <textarea> for the message', "!!document.querySelector('form textarea')"],
        ['Every field has a <label>', "$$('form input:not([type=submit]):not([type=button]):not([type=radio]):not([type=checkbox]), form select, form textarea').every(f => (f.id && document.querySelector('label[for=\"' + f.id + '\"]')) || f.closest('label'))"],
        ['Every field has a name attribute', "$$('form input:not([type=submit]):not([type=button]), form select, form textarea').every(f => f.name)"],
        ['A submit button', "!!document.querySelector('form button:not([type=button]), form input[type=submit]')"]
      ],
      hint: '<section id="contact">\n  <h2>Contact me</h2>\n  <form>\n    <label for="name">Name</label>\n    <input type="text" id="name" name="name" required>\n    <label for="email">Email</label>\n    <input type="email" id="email" name="email">\n    <label for="topic">Topic</label>\n    <select id="topic" name="topic"><option>Question</option><option>Idea</option></select>\n    <label for="msg">Message</label>\n    <textarea id="msg" name="message"></textarea>\n    <button type="submit">Send</button>\n  </form>\n</section>\n(Also add a link to #contact in your nav!)'
    },
    {
      after: 'Media and Graphics',
      t: 'Media and graphics',
      goal: 'Make your page richer with a video or sound, a figure and your own SVG drawing.',
      checks: [
        ['A <video> or <audio> with controls', "!!document.querySelector('video[controls], audio[controls]')"],
        ['A <figure> with a <figcaption>', "!!document.querySelector('figure figcaption')"],
        ['An <svg> drawing with at least one shape', "!!document.querySelector('svg circle, svg rect, svg ellipse, svg line, svg polygon, svg path')"],
        ['Every picture has alt text', "$$('img').every(i => (i.getAttribute('alt') || '').trim().length > 0)"]
      ],
      hint: '<video controls width="320" src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"></video>\n<figure>\n  <img src="school.jpg" alt="My school">\n  <figcaption>My school in Dushanbe</figcaption>\n</figure>\n<svg width="120" height="120">\n  <circle cx="60" cy="60" r="50" fill="forestgreen" />\n</svg>'
    },
    {
      after: 'Advanced HTML',
      t: 'Finish like a professional',
      goal: 'Make your website accessible, easy to find on Google and add a small FAQ.',
      checks: [
        ['The <html> tag has a lang attribute', "document.documentElement.getAttribute('lang')"],
        ['A meta description for search engines', "(document.querySelector('meta[name=description]')?.getAttribute('content') || '').trim().length > 10"],
        ['An FAQ with <details> and <summary>', "!!document.querySelector('details summary')"],
        ['Your <nav> has an aria-label', "!!document.querySelector('nav[aria-label]')"],
        ['A "Back to top" link in the footer that works', "$$('footer a[href^=\"#\"]').some(a => a.getAttribute('href') === '#' || document.getElementById(a.getAttribute('href').slice(1)))"],
        ['Your page is big enough: at least 4 sections', "count('section') >= 4"]
      ],
      hint: '<html lang="en">\n<head>\n  <meta name="description" content="Madina\'s personal website: hobbies, goals and contact.">\n</head>\n...\n<nav aria-label="Main menu"> ... </nav>\n...\n<details>\n  <summary>How old are you?</summary>\n  <p>I am 13 years old.</p>\n</details>\n<footer><a href="#top">Back to top</a></footer>\n(give your header id="top")'
    }
  ]
};

ECO.projects.css = {
  title: 'Style Your Website',
  intro: 'Take your personal website and make it beautiful, step by step: colors, fonts, layout, flexbox, grid, phone design and animations. If you finished the HTML project, your own website is loaded here.',
  mode: 'web',
  fromProject: 'html',
  starter: '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>Madina Karimova</title>\n  <style>\n    /* Write your CSS here */\n\n  </style>\n</head>\n<body>\n  <header id="top">\n    <h1>Madina Karimova</h1>\n    <nav aria-label="Main menu">\n      <a href="#about">About</a>\n      <a href="#hobbies">Hobbies</a>\n      <a href="#timetable">Timetable</a>\n      <a href="#contact">Contact</a>\n    </nav>\n  </header>\n  <main>\n    <section id="about" class="card">\n      <h2>About me</h2>\n      <img src="me.jpg" alt="Photo of Madina" width="200">\n      <p>I am a student from <strong>Dushanbe</strong>. I love <em>coding</em> and drawing.</p>\n      <p>My favourite site is <a href="https://www.wikipedia.org">Wikipedia</a>.</p>\n    </section>\n    <section id="hobbies">\n      <h2>My hobbies</h2>\n      <ul class="hobbies">\n        <li>Football</li>\n        <li>Reading</li>\n        <li>Drawing</li>\n        <li>Coding</li>\n      </ul>\n    </section>\n    <section id="timetable">\n      <h2>My timetable</h2>\n      <table>\n        <tr><th>Day</th><th>Lesson</th></tr>\n        <tr><td>Monday</td><td>ICT</td></tr>\n        <tr><td>Tuesday</td><td>Math</td></tr>\n      </table>\n    </section>\n    <section id="contact">\n      <h2>Contact me</h2>\n      <form>\n        <label for="name">Name</label>\n        <input type="text" id="name" name="name" required>\n        <label for="email">Email</label>\n        <input type="email" id="email" name="email">\n        <button type="submit">Send</button>\n      </form>\n    </section>\n  </main>\n  <footer><a href="#top">Back to top</a></footer>\n</body>\n</html>',
  steps: [
    {
      after: 'CSS Basics',
      t: 'Colors and boxes',
      goal: 'Add a <style> block and give your site colors, spacing and a centered page.',
      checks: [
        ['A <style> block with your CSS', "styles.trim().length > 20"],
        ['The body has a background color', "css('body', 'backgroundColor') !== 'rgba(0, 0, 0, 0)' && css('body', 'backgroundColor') !== 'rgb(255, 255, 255)'"],
        ['The <h1> has a color (not black)', "css('h1', 'color') !== 'rgb(0, 0, 0)'"],
        ['Sections have padding (at least 10px)', "$$('section').length > 0 && $$('section').every(s => px(css(s, 'paddingTop')) >= 10)"],
        ['A border on something (border or border-bottom etc.)', "$$('body *').some(e => ['Top','Right','Bottom','Left'].some(sd => px(css(e, 'border' + sd + 'Width')) > 0 && css(e, 'border' + sd + 'Style') !== 'none'))"],
        ['The <main> has a max-width and is centered (margin: auto)', "css('main', 'maxWidth') !== 'none' && px(css('main', 'marginLeft')) > 0 && Math.abs(px(css('main', 'marginLeft')) - px(css('main', 'marginRight'))) < 2"],
        ['You use a class selector (like .card) in your CSS', "/\\.[a-zA-Z][\\w-]*\\s*[{,:]/.test(styles)"]
      ],
      hint: 'body { background-color: #f3e9d2; }\nh1 { color: forestgreen; }\nsection { padding: 20px; margin-bottom: 16px; }\n.card { border: 2px solid forestgreen; }\nmain { max-width: 800px; margin: 0 auto; }'
    },
    {
      after: 'Text and Fonts',
      t: 'Beautiful text',
      goal: 'Choose fonts and make the text easy to read.',
      checks: [
        ['The body uses a font-family you chose (not Times)', "!/times/i.test(css('body', 'fontFamily')) && /font-family/.test(styles)"],
        ['The body has a line-height', "css('body', 'lineHeight') !== 'normal'"],
        ['The <h1> is big: 32px or more', "px(css('h1', 'fontSize')) >= 32"],
        ['Headings use text-align or text-transform or letter-spacing', "/text-align|text-transform|letter-spacing/.test(styles)"],
        ['Links are styled (color or text-decoration)', "/(^|[\\s,}])a(\\s*[,{:]|\\s)/.test(styles)"],
        ['The table is styled: border-collapse', "css('table', 'borderCollapse') === 'collapse'"]
      ],
      hint: 'body { font-family: Arial, Helvetica, sans-serif; line-height: 1.6; }\nh1 { font-size: 40px; text-align: center; }\na { color: #8f00ff; text-decoration: none; }\ntable { border-collapse: collapse; }\nth, td { border: 1px solid #ccc; padding: 8px; }'
    },
    {
      after: 'CSS Layout',
      t: 'Layout and hover effects',
      goal: 'Use positioning, pseudo-classes and CSS variables.',
      checks: [
        ['A CSS variable on :root (like --main-color)', "/--[\\w-]+\\s*:/.test(styles) && /var\\(--/.test(styles)"],
        ['A :hover rule', "/:hover/.test(styles)"],
        ['The header sticks to the top (position: sticky or fixed)', "['sticky', 'fixed'].includes(css('header', 'position'))"],
        ['Something has rounded corners (border-radius)', "$$('body *').some(e => px(css(e, 'borderTopLeftRadius')) > 0)"],
        ['A pseudo-element (::before or ::after)', "/::?(before|after)/.test(styles)"]
      ],
      hint: ':root { --main: forestgreen; }\nh1 { color: var(--main); }\nheader { position: sticky; top: 0; background: white; }\n.card { border-radius: 12px; }\na:hover { text-decoration: underline; }\nh2::before { content: "★ "; }'
    },
    {
      after: 'Flexbox',
      t: 'A flexbox menu',
      goal: 'Put your menu in one row with flexbox.',
      checks: [
        ['The <nav> uses display: flex', "css('nav', 'display') === 'flex'"],
        ['The menu items have a gap between them', "px(css('nav', 'columnGap')) > 0 || css('nav', 'justifyContent') !== 'normal'"],
        ['The header uses flex too (logo left, menu right)', "css('header', 'display') === 'flex'"],
        ['Items are aligned (align-items or justify-content in header)', "css('header', 'alignItems') !== 'normal' || css('header', 'justifyContent') !== 'normal'"]
      ],
      hint: 'header { display: flex; justify-content: space-between; align-items: center; }\nnav { display: flex; gap: 16px; }'
    },
    {
      after: 'CSS Grid',
      t: 'A grid of cards',
      goal: 'Show your hobbies (or other items) as cards in a grid.',
      checks: [
        ['Some element uses display: grid', "$$('body *').some(e => css(e, 'display') === 'grid')"],
        ['The grid has at least 2 columns', "$$('body *').some(e => css(e, 'display') === 'grid' && css(e, 'gridTemplateColumns').trim().split(/\\s+/).length >= 2)"],
        ['The grid has a gap', "$$('body *').some(e => css(e, 'display') === 'grid' && (px(css(e, 'columnGap')) > 0 || px(css(e, 'rowGap')) > 0))"]
      ],
      hint: '.hobbies { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; list-style: none; padding: 0; }\n.hobbies li { background: white; padding: 16px; border-radius: 8px; }'
    },
    {
      after: 'Responsive Design',
      t: 'Looks good on phones',
      goal: 'Make the page work on small screens.',
      checks: [
        ['A viewport meta tag', "!!document.querySelector('meta[name=viewport]')"],
        ['A media query (@media with max-width or min-width)', "/@media[^{]*(max|min)-width/.test(styles)"],
        ['Images never get wider than the screen (max-width: 100%)', "$$('img').length === 0 || $$('img').every(i => css(i, 'maxWidth') === '100%')"],
        ['The media query changes the grid or the menu', "/@media[^{]*\\{[\\s\\S]*(grid-template-columns|flex-direction|display)/.test(styles)"]
      ],
      hint: 'img { max-width: 100%; height: auto; }\n@media (max-width: 600px) {\n  header { flex-direction: column; }\n  .hobbies { grid-template-columns: 1fr; }\n}'
    },
    {
      after: 'Effects and Animation',
      t: 'Effects and animation',
      goal: 'Finish with shadows, a gradient, a transition and a small animation.',
      checks: [
        ['A shadow (box-shadow or text-shadow)', "$$('body *').some(e => css(e, 'boxShadow') !== 'none' || css(e, 'textShadow') !== 'none')"],
        ['A gradient background', "/(linear|radial|conic)-gradient\\(/.test(styles)"],
        ['A transition on something', "$$('body *').some(e => css(e, 'transitionDuration').split(',').some(d => parseFloat(d) > 0))"],
        ['A @keyframes animation that is used', "/@keyframes/.test(styles) && $$('body *').some(e => css(e, 'animationName') !== 'none')"],
        ['The form is styled (input or button has padding)', "$$('input, button').some(e => px(css(e, 'paddingTop')) >= 6)"]
      ],
      hint: '.card { box-shadow: 0 4px 12px rgba(0,0,0,.15); }\nheader { background: linear-gradient(90deg, forestgreen, #8f00ff); }\nbutton { padding: 10px 18px; transition: transform .2s; }\nbutton:hover { transform: scale(1.05); }\n@keyframes pop { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: none; } }\nsection { animation: pop .6s ease-out; }'
    }
  ]
};

ECO.projects.javascript = {
  title: 'My To-Do App',
  intro: 'You will build a real to-do app with JavaScript. It starts with a few variables and grows every chapter: messages, decisions, functions, a task list, buttons and saving. At the end it remembers your tasks even after you close the browser.',
  mode: 'web',
  starter: '<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <title>My To-Do App</title>\n</head>\n<body>\n  <h1 id="title"></h1>\n  <p id="info"></p>\n\n  <!-- Step 1: write your JavaScript inside the script element -->\n  <script>\n\n  </script>\n</body>\n</html>',
  steps: [
    {
      after: 'JavaScript Basics',
      t: 'Start your app',
      goal: 'Create the first variables of your app and show the app name on the page. Keep all variable names exactly as written – later steps use them.',
      checks: [
        ['A const appName with the name of your app (text)', "/\\bconst\\s+appName\\b/.test(src) && typeof appName === 'string' && appName.trim().length > 1"],
        ['A let taskCount with a number (how many tasks)', "/\\blet\\s+taskCount\\b/.test(src) && typeof taskCount === 'number'"],
        ['console.log() shows the app name', "logs.some(l => l.includes(appName))"],
        ['JavaScript writes appName into <h1 id=\"title\">', "/(getElementById\\(\\s*['\"`]title['\"`]|querySelector\\(\\s*['\"`]#title['\"`])/.test(src) && text('#title') === appName.trim()"],
        ['A JavaScript comment (// or /* */) that explains your code', "/(^|[^:])\\/\\/|\\/\\*/.test(src.replace(/<!--[\\s\\S]*?-->/g, ''))"]
      ],
      hint: '// The name and the number of tasks\nconst appName = "Madina\'s Tasks";\nlet taskCount = 3;\n\nconsole.log(appName);\ndocument.getElementById("title").textContent = appName;'
    },
    {
      after: 'Strings and Numbers',
      t: 'Messages and numbers',
      goal: 'Count the finished tasks, calculate the percent and show a nice message in <p id="info"> with a template literal.',
      checks: [
        ['A let doneCount with a number (finished tasks)', "/\\blet\\s+doneCount\\b/.test(src) && typeof doneCount === 'number'"],
        ['A template literal with ${...} is used', "/`[^`]*\\$\\{[^`]*`/.test(src)"],
        ['#info shows the number of tasks', "text('#info').includes(String(taskCount))"],
        ['#info shows the percent done, like 33%', "/\\d+\\s*%/.test(text('#info'))"],
        ['Math.round() makes the percent a whole number', "/Math\\.round\\(/.test(src)"],
        ['The app name is logged in CAPITAL letters with toUpperCase()', "/\\.toUpperCase\\(\\s*\\)/.test(src) && logs.some(l => l.includes(appName.toUpperCase()))"]
      ],
      hint: 'let doneCount = 1;\nconst percent = Math.round(doneCount / taskCount * 100);\n\ndocument.getElementById("info").textContent =\n  `${doneCount} of ${taskCount} tasks done (${percent}%)`;\nconsole.log(appName.toUpperCase());'
    },
    {
      after: 'Conditions and Loops',
      t: 'Make decisions',
      goal: 'Add <p id="message"> and choose a message with if...else (for example "All done!" or "Keep going!"). Use a for loop to log every task: "Task 1", "Task 2" and so on.',
      checks: [
        ['A <p id="message"> with a message in it', "text('#message').length > 0"],
        ['if ... else chooses the message', "/\\bif\\s*\\(/.test(src) && /\\belse\\b/.test(src)"],
        ['Strict comparison === is used', "/===/.test(src)"],
        ['A for loop', "/\\bfor\\s*\\(/.test(src)"],
        ['The loop logs "Task 1", "Task 2" … for every task', "taskCount >= 1 && Array.from({ length: taskCount }, (_, i) => 'Task ' + (i + 1)).every(s => logs.some(l => l.includes(s)))"]
      ],
      hint: 'let message;\nif (doneCount === taskCount) {\n  message = "🎉 All done!";\n} else if (doneCount === 0) {\n  message = "Let\'s start!";\n} else {\n  message = "💪 Keep going!";\n}\ndocument.getElementById("message").textContent = message;\n\nfor (let i = 1; i <= taskCount; i++) {\n  console.log("Task " + i);\n}'
    },
    {
      after: 'Functions',
      t: 'Functions do the work',
      goal: 'Move the calculations into functions. getPercent(done, total) returns the percent (and 0 when total is 0). showInfo() writes the text into #info.',
      checks: [
        ['getPercent(1, 4) returns 25', "typeof getPercent === 'function' && getPercent(1, 4) === 25"],
        ['getPercent(2, 3) returns 67 (rounded)', "getPercent(2, 3) === 67"],
        ['getPercent(0, 0) returns 0 – no NaN!', "getPercent(0, 0) === 0"],
        ['A function showInfo() that writes the tasks and the percent into #info', "typeof showInfo === 'function' && (showInfo(), text('#info').includes(String(taskCount)) && /\\d+\\s*%/.test(text('#info')))"],
        ['At least one arrow function =>', "/=>/.test(src)"]
      ],
      hint: 'function getPercent(done, total) {\n  if (total === 0) return 0;\n  return Math.round(done / total * 100);\n}\n\nconst showInfo = () => {\n  const percent = getPercent(doneCount, taskCount);\n  document.getElementById("info").textContent =\n    `${doneCount} of ${taskCount} tasks done (${percent}%)`;\n};\nshowInfo();'
    },
    {
      after: 'Arrays and Objects',
      t: 'A real list of tasks',
      goal: 'Store your tasks in an array of objects like { title: "Read a book", done: false } (start with 3). Now taskCount and doneCount come from the array.',
      checks: [
        ['An array tasks of objects with title (text) and done (true/false)', "Array.isArray(tasks) && tasks.length >= 1 && tasks.every(t => t && typeof t.title === 'string' && typeof t.done === 'boolean')"],
        ['A function countDone(list) that uses filter()', "typeof countDone === 'function' && /\\.filter\\(/.test(src) && countDone([{ title: 'a', done: true }, { title: 'b', done: false }, { title: 'c', done: true }]) === 2"],
        ['taskCount is the length of tasks', "taskCount === tasks.length"],
        ['doneCount is countDone(tasks)', "doneCount === countDone(tasks)"],
        ['Every task title is logged with forEach() or map()', "/\\.(forEach|map)\\(/.test(src) && tasks.every(t => logs.some(l => l.includes(t.title)))"]
      ],
      hint: 'let tasks = [\n  { title: "Read a book", done: true },\n  { title: "Do homework", done: false },\n  { title: "Help at home", done: false }\n];\n\nconst countDone = (list) => list.filter(t => t.done).length;\n\n// put the tasks ABOVE your old taskCount line, then CHANGE your old lines to:\nlet taskCount = tasks.length;\nlet doneCount = countDone(tasks);\n\ntasks.forEach((task, i) => {\n  console.log(`Task ${i + 1}: ${task.title}`);\n});'
    },
    {
      after: 'The DOM',
      t: 'Tasks on the page',
      goal: 'Show the tasks in <ul id="list">, add new tasks with <input id="taskInput"> and <button id="addBtn">, and switch a task done / not done by clicking it. Write a render() function that draws the list from the array.',
      checks: [
        ['<ul id="list"> has one <li> for every task', "count('#list li') === tasks.length && tasks.length > 0"],
        ['Done tasks have the class "done"', "count('#list li.done') === countDone(tasks)"],
        ['CSS crosses out .done tasks (line-through)', "/\\.done[^{]*\\{[^}]*line-through/.test(styles)"],
        ['An <input id="taskInput"> and a <button id="addBtn">', "!!$('#taskInput') && !!$('#addBtn')"],
        ['Clicking #addBtn adds the text as a new task', "(() => { const n = tasks.length; $('#taskInput').value = 'Check test'; click('#addBtn'); return tasks.length === n + 1 && tasks.some(t => t.title === 'Check test') && count('#list li') === n + 1 && text('#list').includes('Check test'); })()"],
        ['After adding, taskCount and #info show the new number', "taskCount === tasks.length && text('#info').includes(String(tasks.length))"],
        ['An empty text is not added', "(() => { const n = tasks.length; $('#taskInput').value = '   '; click('#addBtn'); return tasks.length === n; })()"],
        ['Clicking a task switches it done / not done', "(() => { const before = countDone(tasks); click('#list li'); return Math.abs(countDone(tasks) - before) === 1 && count('#list li.done') === countDone(tasks); })()"],
        ['addEventListener() is used', "/addEventListener\\(/.test(src)"]
      ],
      hint: '<style>\n  .done { text-decoration: line-through; color: gray; }\n</style>\n<input id="taskInput" placeholder="New task">\n<button id="addBtn">Add</button>\n<ul id="list"></ul>\n\n<script>\nfunction render() {\n  const list = document.getElementById("list");\n  list.innerHTML = "";\n  tasks.forEach(task => {\n    const li = document.createElement("li");\n    li.textContent = task.title;\n    if (task.done) li.classList.add("done");\n    li.addEventListener("click", () => {\n      task.done = !task.done;\n      update();\n    });\n    list.append(li);\n  });\n}\n\nfunction update() {\n  taskCount = tasks.length;\n  doneCount = countDone(tasks);\n  showInfo();\n  render();\n}\n\ndocument.getElementById("addBtn").addEventListener("click", () => {\n  const input = document.getElementById("taskInput");\n  const title = input.value.trim();\n  if (title === "") return;\n  tasks.push({ title: title, done: false });\n  input.value = "";\n  update();\n});\n</script>'
    },
    {
      after: 'Advanced JavaScript',
      t: 'Save and finish',
      goal: 'Make your app remember the tasks: save them in localStorage under the key "tasks" after every change and load them when the app starts (use try...catch). Add a delete button to every task and show today\'s date in <p id="date">.',
      checks: [
        ['Tasks are saved in localStorage under the key "tasks"', "(() => { $('#taskInput').value = 'Saved task'; click('#addBtn'); const s = localStorage.getItem('tasks'); return !!s && JSON.parse(s).some(t => t.title === 'Saved task'); })()"],
        ['Saved tasks are loaded at the start with getItem and JSON.parse', "/localStorage\\.getItem\\(\\s*['\"`]tasks['\"`]\\s*\\)/.test(src) && /JSON\\.parse\\(/.test(src)"],
        ['JSON.parse is inside try ... catch', "/try\\s*\\{[^]*?JSON\\.parse[^]*?\\}\\s*catch/.test(src)"],
        ['Every task has a delete <button>', "tasks.length > 0 && $$('#list li').every(li => !!li.querySelector('button'))"],
        ['The delete button removes the task (and saves)', "(() => { const n = tasks.length; const b = $('#list li button'); if (!b) return false; b.click(); const saved = JSON.parse(localStorage.getItem('tasks') || '[]'); return tasks.length === n - 1 && count('#list li') === n - 1 && saved.length === n - 1; })()"],
        ['<p id="date"> shows today\'s date made with new Date()', "/new Date\\(/.test(src) && text('#date').length > 4"]
      ],
      hint: 'function save() {\n  localStorage.setItem("tasks", JSON.stringify(tasks));\n}\n\nfunction load() {\n  try {\n    const saved = JSON.parse(localStorage.getItem("tasks"));\n    if (Array.isArray(saved)) return saved;\n  } catch (error) {\n    console.log("Could not load the tasks");\n  }\n  return [ /* your 3 example tasks */ ];\n}\n\n// in render(): a delete button for every task\nconst del = document.createElement("button");\ndel.textContent = "🗑️";\ndel.addEventListener("click", (event) => {\n  event.stopPropagation();\n  tasks.splice(i, 1);\n  update();\n});\nli.append(del);\n\n// call save() inside update()\ndocument.getElementById("date").textContent = new Date().toLocaleDateString();'
    }
  ]
};

ECO.projects.python = {
  title: 'My Grade Book',
  intro: 'You will build a real grade book program for a class. It starts with a few variables and grows every chapter: grades, lists of marks, functions, saving to a file, classes, a pandas table with a chart – and at the end an AI that predicts the next marks.',
  mode: 'python',
  starter: '"""My Grade Book"""\n\n# Step 1: write your code below\n\n',
  steps: [
    {
      after: 'Python Basics',
      t: 'Start your grade book',
      goal: 'Create the first variables and print a welcome message. Keep the variable names exactly as written – later steps use them.',
      checks: [
        ['A variable app_name with the name of your program (text)', "isinstance(app_name, str) and len(app_name.strip()) > 1"],
        ['A variable teacher with the teacher\'s name (text)', "isinstance(teacher, str) and len(teacher.strip()) > 1"],
        ['A variable students_count with a whole number bigger than 0', "type(students_count) is int and students_count > 0"],
        ['print() shows the app name', "app_name.lower() in out.lower()"],
        ['print() shows how many students there are', "str(students_count) in out"],
        ['Your own comment that explains something (a line starting with #, besides the Step 1 line)', "sum(1 for l in src.splitlines() if l.strip().startswith('#') and 'Step 1' not in l) >= 1"]
      ],
      hint: '# Information about my class\napp_name = "7A Grade Book"\nteacher = "Firdavs Saidov"\nstudents_count = 3\n\nprint("Welcome to", app_name)\nprint("Students:", students_count)'
    },
    {
      after: 'Strings',
      t: 'A nice header',
      goal: 'Make the output look good: print the app name in CAPITAL letters, a line of = signs, and an f-string with the teacher\'s name.',
      checks: [
        ['The app name is printed in capital letters (upper())', "'.upper()' in src and app_name.upper() in out"],
        ['A line of at least 10 equal signs or dashes is printed (like "=" * 30)', "any(len(l.strip()) >= 10 and set(l.strip()) <= set('=-*#~') for l in out.splitlines())"],
        ['An f-string is used', "'f\"' in src or \"f'\" in src"],
        ['The teacher\'s name is printed', "teacher in out"]
      ],
      hint: 'line = "=" * 30\nprint(line)\nprint(app_name.upper())\nprint(f"Teacher: {teacher}")\nprint(line)'
    },
    {
      after: 'Conditions and Loops',
      t: 'Grades and a loop',
      goal: 'Give a test mark a grade word with if / elif / else: 9–10 "Excellent", 7–8 "Good", 5–6 "Satisfactory", below 5 "Not passed". Then use a for loop with range() to print "Student 1", "Student 2" … for every student.',
      checks: [
        ['A variable test_mark with a whole number from 1 to 10', "type(test_mark) is int and 1 <= test_mark <= 10"],
        ['if / elif / else is used', "'elif' in src and 'else' in src"],
        ['A variable grade with the right word for test_mark', "grade == ('Excellent' if test_mark >= 9 else 'Good' if test_mark >= 7 else 'Satisfactory' if test_mark >= 5 else 'Not passed')"],
        ['A for loop with range()', "'for ' in src and 'range(' in src"],
        ['"Student 1", "Student 2" … are printed for every student', "students_count >= 1 and all(f'Student {i}' in out for i in range(1, students_count + 1))"]
      ],
      hint: 'test_mark = 8\nif test_mark >= 9:\n    grade = "Excellent"\nelif test_mark >= 7:\n    grade = "Good"\nelif test_mark >= 5:\n    grade = "Satisfactory"\nelse:\n    grade = "Not passed"\nprint(f"Mark {test_mark}: {grade}")\n\nfor i in range(1, students_count + 1):\n    print(f"Student {i}")'
    },
    {
      after: 'Data Structures',
      t: 'A dictionary of students',
      goal: 'Store the class in a dictionary: the key is the student\'s name, the value is a list of marks. Start with at least 3 students. Now students_count comes from the dictionary.',
      checks: [
        ['A dictionary students with at least 3 names and a list of whole-number marks for each', "isinstance(students, dict) and len(students) >= 3 and all(isinstance(m, list) and len(m) > 0 and all(type(x) is int for x in m) for m in students.values())"],
        ['students_count is the number of students in the dictionary', "students_count == len(students)"],
        ['Every student\'s name is printed (use .items())', "'.items()' in src and all(name in out for name in students)"],
        ['A dictionary best_marks with each student\'s highest mark (a comprehension)', "isinstance(best_marks, dict) and best_marks == {n: max(m) for n, m in students.items()}"]
      ],
      hint: 'students = {\n    "Ali": [9, 8, 10],\n    "Sino": [10, 9, 9],\n    "Umed": [6, 7, 5]\n}\nstudents_count = len(students)\n\nfor name, marks in students.items():\n    print(name, marks)\n\nbest_marks = {name: max(marks) for name, marks in students.items()}\nprint(best_marks)'
    },
    {
      after: 'Functions',
      t: 'Functions do the work',
      goal: 'Write functions: average(marks) returns the average rounded to 1 decimal (0 for an empty list), grade_for(avg) returns the grade word, best_student() returns the name with the highest average, and report() prints every student with the average and the grade. Call report().',
      checks: [
        ['average([8, 9, 10]) is 9 and average([7, 8]) is 7.5', "average([8, 9, 10]) == 9 and average([7, 8]) == 7.5"],
        ['average([]) is 0 – no error!', "average([]) == 0"],
        ['grade_for(avg) gives Excellent / Good / Satisfactory / Not passed', "grade_for(9.5) == 'Excellent' and grade_for(7) == 'Good' and grade_for(5.5) == 'Satisfactory' and grade_for(4.9) == 'Not passed'"],
        ['best_student() returns the name with the highest average', "best_student() == max(students, key=lambda n: average(students[n]))"],
        ['report() was called and printed every student\'s average', "'report()' in src and all(str(average(m)) in out for m in students.values())"]
      ],
      hint: 'def average(marks):\n    if len(marks) == 0:\n        return 0\n    return round(sum(marks) / len(marks), 1)\n\ndef grade_for(avg):\n    if avg >= 9:\n        return "Excellent"\n    elif avg >= 7:\n        return "Good"\n    elif avg >= 5:\n        return "Satisfactory"\n    return "Not passed"\n\ndef best_student():\n    return max(students, key=lambda name: average(students[name]))\n\ndef report():\n    for name, marks in students.items():\n        avg = average(marks)\n        print(f"{name:<8} {avg:>4}  {grade_for(avg)}")\n\nreport()'
    },
    {
      after: 'Errors, Modules and Files',
      t: 'Safe marks and saving',
      goal: 'add_mark(name, mark) adds a mark but raises a ValueError when the mark is not 1–10. save_data(filename) saves the students to a JSON file and load_data(filename) reads it back – and returns an empty dictionary if the file does not exist.',
      checks: [
        ['add_mark(name, mark) adds the mark to that student', "(lambda n: (add_mark(n, 10), students[n][-1] == 10, students[n].pop())[1])(next(iter(students)))"],
        ['add_mark raises a ValueError for a mark like 15', "_raises(lambda: add_mark(next(iter(students)), 15), ValueError) and _raises(lambda: add_mark(next(iter(students)), 0), ValueError)"],
        ['The json module is imported', "'import json' in src"],
        ['save_data and load_data save and read the students', "(save_data('check_book.json'), load_data('check_book.json') == students)[-1]"],
        ['load_data returns {} when the file does not exist (try / except)', "'except' in src and load_data('no_such_file_123.json') == {}"]
      ],
      hint: 'import json\n\ndef add_mark(name, mark):\n    if not 1 <= mark <= 10:\n        raise ValueError("A mark must be from 1 to 10")\n    students[name].append(mark)\n\ndef save_data(filename):\n    with open(filename, "w") as f:\n        json.dump(students, f)\n\ndef load_data(filename):\n    try:\n        with open(filename) as f:\n            return json.load(f)\n    except FileNotFoundError:\n        return {}\n\ntry:\n    add_mark("Ali", 15)\nexcept ValueError as error:\n    print("Error:", error)'
    },
    {
      after: 'Object-Oriented Python',
      t: 'Classes',
      goal: 'Make a class Student (name, marks, add_mark(), average(), __str__) and a class GradeBook that holds Student objects, with len() and best(). Create book = GradeBook(students) from your dictionary.',
      checks: [
        ['Student("Test", [8, 10]) has the name and average() 9', "(lambda s: s.name == 'Test' and s.average() == 9)(Student('Test', [8, 10]))"],
        ['Student.add_mark adds a mark and raises ValueError for 11', "(lambda s: (s.add_mark(7), s.marks == [7])[-1])(Student('T', [])) and _raises(lambda: Student('T', []).add_mark(11), ValueError)"],
        ['print(student) shows the name (__str__)', "'Test' in str(Student('Test', [9]))"],
        ['book is a GradeBook with one Student for every name (len(book))', "isinstance(book, GradeBook) and len(book) == len(students)"],
        ['book.best() returns the Student with the highest average', "book.best().name == best_student()"]
      ],
      hint: 'class Student:\n    def __init__(self, name, marks):\n        self.name = name\n        self.marks = list(marks)\n\n    def add_mark(self, mark):\n        if not 1 <= mark <= 10:\n            raise ValueError("A mark must be from 1 to 10")\n        self.marks.append(mark)\n\n    def average(self):\n        return average(self.marks)\n\n    def __str__(self):\n        return f"{self.name}: {self.average()}"\n\nclass GradeBook:\n    def __init__(self, data):\n        self.students = [Student(n, m) for n, m in data.items()]\n\n    def __len__(self):\n        return len(self.students)\n\n    def best(self):\n        return max(self.students, key=lambda s: s.average())\n\nbook = GradeBook(students)\nprint("Best:", book.best())'
    },
    {
      after: 'Data Science',
      t: 'A table and a chart',
      goal: 'Use pandas: make a DataFrame df with the columns "name" and "average", sorted from the best to the weakest student. Print the class average and draw a bar chart with matplotlib.',
      checks: [
        ['pandas is imported', "'import pandas' in src"],
        ['df has the columns name and average, one row per student', "hasattr(df, 'columns') and {'name', 'average'} <= set(df.columns) and len(df) == len(students)"],
        ['df is sorted from the highest average to the lowest', "list(df['average']) == sorted(df['average'], reverse=True)"],
        ['The class average is printed with 1 decimal', "f\"{df['average'].mean():.1f}\" in out"],
        ['A bar chart is drawn with matplotlib', "'matplotlib' in src and ('.bar(' in src or 'kind=\"bar\"' in src or \"kind='bar'\" in src)"]
      ],
      hint: 'import pandas as pd\nimport matplotlib.pyplot as plt\n\ndf = pd.DataFrame({\n    "name": list(students.keys()),\n    "average": [average(m) for m in students.values()]\n})\ndf = df.sort_values("average", ascending=False)\nprint(df)\nprint(f"Class average: {df[\'average\'].mean():.1f}")\n\nplt.bar(df["name"], df["average"], color="forestgreen")\nplt.title("Averages")\nplt.show()'
    },
    {
      after: 'Python for AI',
      t: 'AI predicts the next mark',
      goal: 'Write predict_next(marks): fit a straight line through the marks (np.polyfit or LinearRegression) and return the next mark, kept between 1 and 10. With only one mark, return that mark. Print a prediction for every student and make a list at_risk with the names whose predicted mark is below 6.',
      checks: [
        ['predict_next([5, 6, 7, 8]) is 9 (the trend continues)', "abs(predict_next([5, 6, 7, 8]) - 9) < 0.01"],
        ['The result stays between 1 and 10: predict_next([8, 9, 10]) is 10', "abs(predict_next([8, 9, 10]) - 10) < 0.01 and abs(predict_next([3, 2, 1]) - 1) < 0.01"],
        ['With one mark, predict_next returns it: predict_next([7]) is 7', "abs(predict_next([7]) - 7) < 0.01"],
        ['A prediction is printed for every student (the word "predict" appears in the output)', "'predict' in out.lower() and all(n in out for n in students)"],
        ['at_risk lists the students whose prediction is below 6', "sorted(at_risk) == sorted(n for n in students if predict_next(students[n]) < 6)"]
      ],
      hint: 'import numpy as np\n\ndef predict_next(marks):\n    if len(marks) < 2:\n        return float(marks[0])\n    x = np.arange(len(marks))\n    w, b = np.polyfit(x, marks, 1)\n    return float(np.clip(w * len(marks) + b, 1, 10))\n\nfor name, marks in students.items():\n    print(f"{name}: predicted next mark {predict_next(marks):.1f}")\n\nat_risk = [n for n, m in students.items() if predict_next(m) < 6]\nprint("Needs help:", at_risk)'
    }
  ]
};

ECO.projects.sql = {
  title: 'My School Library',
  intro: 'You will build the database of a school library. First you ask questions about the readers (the Students table). Then you design your own tables for books and loans, fill them with data, connect everything with joins – and finish with views, subqueries and rankings. Important: do not change the Students, Courses and Enrollments tables – build your own tables next to them.',
  mode: 'sql',
  starter: '-- My School Library\n-- Step 1: write your queries below\n\n',
  steps: [
    {
      after: 'SQL Basics',
      t: 'Meet the readers',
      goal: 'The readers of our library are the students. Write two queries: (1) the name and city of every student, sorted by name from A to Z; (2) every city only once.',
      checks: [
        ['A query shows name and city of all students, sorted by name (A to Z)', "has('SELECT name, city FROM Students ORDER BY name', true)"],
        ['A query shows every city only once', "has('SELECT DISTINCT city FROM Students')"],
        ['Your own comment that explains a query (a line starting with --, besides the first two lines)', "src.split('\\n').filter(l => l.trim().startsWith('--') && !/My School Library|Step 1/.test(l)).length >= 1"]
      ],
      hint: '-- All readers from A to Z\nSELECT name, city FROM Students ORDER BY name;\n\n-- Cities of our readers\nSELECT DISTINCT city FROM Students;'
    },
    {
      after: 'Filtering and Functions',
      t: 'Find the right readers',
      goal: 'The library gives prizes. Write three queries: (1) only the names of students from Dushanbe or Khujand with a score of 85 or more; (2) the names in CAPITAL letters of students whose name ends with "a"; (3) name and a level for every student: "gold" for a score of 90 or more, "silver" for 70 or more, otherwise "bronze".',
      checks: [
        ['Names of students from Dushanbe or Khujand with score >= 85', "has(\"SELECT name FROM Students WHERE city IN ('Dushanbe', 'Khujand') AND score >= 85\")"],
        ['Names that end with \"a\", in CAPITAL letters', "has(\"SELECT UPPER(name) FROM Students WHERE name LIKE '%a'\") && /UPPER\\s*\\(/i.test(src)"],
        ['Every student with the level gold / silver / bronze (use CASE)', "has(\"SELECT name, CASE WHEN score >= 90 THEN 'gold' WHEN score >= 70 THEN 'silver' ELSE 'bronze' END FROM Students\") && /CASE/i.test(src)"]
      ],
      hint: "SELECT name FROM Students\nWHERE city IN ('Dushanbe', 'Khujand') AND score >= 85;\n\nSELECT UPPER(name) FROM Students WHERE name LIKE '%a';\n\nSELECT name,\n  CASE WHEN score >= 90 THEN 'gold'\n       WHEN score >= 70 THEN 'silver'\n       ELSE 'bronze' END AS level\nFROM Students;"
    },
    {
      after: 'Grouping Data',
      t: 'Library statistics',
      goal: 'Write three statistics queries: (1) each city with the number of students; (2) only the cities (just the city column) where the average score is above 80; (3) the highest and the lowest score in one row.',
      checks: [
        ['Each city with its number of students (GROUP BY)', "has('SELECT city, COUNT(*) FROM Students GROUP BY city')"],
        ['Only the cities with an average score above 80 (HAVING)', "has('SELECT city FROM Students GROUP BY city HAVING AVG(score) > 80') && /HAVING/i.test(src)"],
        ['The highest and lowest score in one row', "has('SELECT MAX(score), MIN(score) FROM Students')"]
      ],
      hint: 'SELECT city, COUNT(*) AS readers FROM Students GROUP BY city;\n\nSELECT city FROM Students\nGROUP BY city\nHAVING AVG(score) > 80;\n\nSELECT MAX(score) AS best, MIN(score) AS lowest FROM Students;'
    },
    {
      after: 'Tables and Design',
      t: 'Design the tables',
      goal: 'Create two new tables. Books: id (INTEGER PRIMARY KEY), title (TEXT, NOT NULL), author (TEXT), year (INTEGER), copies (INTEGER, DEFAULT 1). Loans: id (INTEGER PRIMARY KEY), book_id (a foreign key to Books), student_id (a foreign key to Students), loan_date (TEXT or DATE). Keep these names exactly – later steps use them.',
      checks: [
        ['Table Books with the columns id, title, author, year, copies', "['id','title','author','year','copies'].every(c => q(\"SELECT name FROM pragma_table_info('Books')\").some(r => r.name.toLowerCase() === c))"],
        ['Books.id is the primary key and title is NOT NULL', "q(\"SELECT name, pk, \\\"notnull\\\" AS nn FROM pragma_table_info('Books')\").some(r => r.name.toLowerCase() === 'id' && r.pk === 1) && q(\"SELECT name, \\\"notnull\\\" AS nn FROM pragma_table_info('Books')\").some(r => r.name.toLowerCase() === 'title' && r.nn === 1)"],
        ['Books.copies has DEFAULT 1', "q(\"SELECT name, dflt_value FROM pragma_table_info('Books')\").some(r => r.name.toLowerCase() === 'copies' && String(r.dflt_value) === '1')"],
        ['Table Loans with the columns id, book_id, student_id, loan_date', "['id','book_id','student_id','loan_date'].every(c => q(\"SELECT name FROM pragma_table_info('Loans')\").some(r => r.name.toLowerCase() === c))"],
        ['Loans has foreign keys to Books and to Students (REFERENCES)', "(t => t.includes('books') && t.includes('students'))(q(\"SELECT \\\"table\\\" AS t FROM pragma_foreign_key_list('Loans')\").map(r => r.t.toLowerCase()))"]
      ],
      hint: 'CREATE TABLE Books (\n  id INTEGER PRIMARY KEY,\n  title TEXT NOT NULL,\n  author TEXT,\n  year INTEGER,\n  copies INTEGER DEFAULT 1\n);\n\nCREATE TABLE Loans (\n  id INTEGER PRIMARY KEY,\n  book_id INTEGER REFERENCES Books(id),\n  student_id INTEGER REFERENCES Students(id),\n  loan_date TEXT\n);'
    },
    {
      after: 'Changing Data',
      t: 'Fill the library',
      goal: 'Put data into your tables: at least 5 books and at least 4 loans (use real student ids 1–8 and book ids that exist). Then the library buys more copies: UPDATE the copies of one book. A book came back: DELETE one loan with WHERE.',
      checks: [
        ['At least 5 books in the Books table', "(q('SELECT COUNT(*) AS n FROM Books')[0] || {}).n >= 5"],
        ['At least 3 loans are left after DELETE', "(q('SELECT COUNT(*) AS n FROM Loans')[0] || {}).n >= 3"],
        ['Every loan uses a book and a student that exist', "(q('SELECT COUNT(*) AS n FROM Loans')[0] || {}).n > 0 && q('SELECT COUNT(*) AS n FROM Loans WHERE book_id NOT IN (SELECT id FROM Books) OR student_id NOT IN (SELECT id FROM Students)')[0].n === 0"],
        ['UPDATE changes the copies of a book', "/UPDATE\\s+Books\\s+SET\\s+copies/i.test(src) && (q('SELECT MAX(copies) AS m FROM Books')[0] || {}).m > 1"],
        ['DELETE removes a loan with WHERE', "/DELETE\\s+FROM\\s+Loans\\s+WHERE/i.test(src)"]
      ],
      hint: "INSERT INTO Books (title, author, year) VALUES\n  ('Shahnameh', 'Ferdowsi', 1010),\n  ('Gulistan', 'Saadi', 1258),\n  ('The Little Prince', 'Saint-Exupery', 1943),\n  ('Harry Potter', 'J. K. Rowling', 1997),\n  ('Python for Kids', 'Jason Briggs', 2012);\n\nINSERT INTO Loans (book_id, student_id, loan_date) VALUES\n  (1, 1, '2026-09-01'), (2, 2, '2026-09-03'), (2, 4, '2026-09-05'),\n  (4, 8, '2026-09-07'), (5, 2, '2026-09-10');\n\nUPDATE Books SET copies = copies + 2 WHERE id = 2;\n\nDELETE FROM Loans WHERE id = 5;"
    },
    {
      after: 'Joins',
      t: 'Who has which book?',
      goal: 'Connect the tables with joins: (1) every loan as the student name and the book title (just these two columns); (2) the names of students who have no loan at all (use LEFT JOIN).',
      checks: [
        ['Each loan with the student name and the book title', "has('SELECT s.name, b.title FROM Loans l JOIN Students s ON s.id = l.student_id JOIN Books b ON b.id = l.book_id') && /JOIN/i.test(src)"],
        ['Names of students without a loan (LEFT JOIN)', "has('SELECT s.name FROM Students s LEFT JOIN Loans l ON l.student_id = s.id WHERE l.id IS NULL') && /LEFT\\s+JOIN/i.test(src)"]
      ],
      hint: 'SELECT s.name, b.title\nFROM Loans AS l\nJOIN Students AS s ON s.id = l.student_id\nJOIN Books AS b ON b.id = l.book_id;\n\nSELECT s.name\nFROM Students AS s\nLEFT JOIN Loans AS l ON l.student_id = s.id\nWHERE l.id IS NULL;'
    },
    {
      after: 'Advanced SQL',
      t: 'Smart reports',
      goal: 'Finish your library: (1) create a VIEW named LoanList that shows every loan with the student name and the book title; (2) with a subquery, show the titles of books that were never borrowed; (3) show every book title with the number of times it was borrowed (0 too) and its place – use a window function like RANK() OVER (...).',
      checks: [
        ['A view LoanList with one row for every loan', "q(\"SELECT name FROM sqlite_master WHERE type = 'view' AND lower(name) = 'loanlist'\").length === 1 && q('SELECT COUNT(*) AS n FROM LoanList')[0].n === q('SELECT COUNT(*) AS n FROM Loans')[0].n"],
        ['Titles of books that were never borrowed (subquery)', "has('SELECT title FROM Books WHERE id NOT IN (SELECT book_id FROM Loans)') && /\\(\\s*SELECT/i.test(src)"],
        ['Every book with its number of loans (0 too)', "has('SELECT b.title, COUNT(l.id) FROM Books b LEFT JOIN Loans l ON l.book_id = b.id GROUP BY b.id') || has('SELECT b.title, COUNT(l.id), RANK() OVER (ORDER BY COUNT(l.id) DESC) FROM Books b LEFT JOIN Loans l ON l.book_id = b.id GROUP BY b.id')"],
        ['A window function with OVER (...) gives the place', "/(RANK|ROW_NUMBER|DENSE_RANK)\\s*\\(\\s*\\)\\s*OVER\\s*\\(/i.test(src) && sets.length > 0"]
      ],
      hint: "CREATE VIEW LoanList AS\nSELECT l.id, s.name, b.title, l.loan_date\nFROM Loans AS l\nJOIN Students AS s ON s.id = l.student_id\nJOIN Books AS b ON b.id = l.book_id;\n\nSELECT * FROM LoanList;\n\nSELECT title FROM Books\nWHERE id NOT IN (SELECT book_id FROM Loans);\n\nSELECT b.title, COUNT(l.id) AS loans,\n  RANK() OVER (ORDER BY COUNT(l.id) DESC) AS place\nFROM Books AS b\nLEFT JOIN Loans AS l ON l.book_id = b.id\nGROUP BY b.id;"
    }
  ]
};

ECO.projects.cpp = {
  "title": "My Shop",
  "intro": "You will write the program of a small shop. It starts with a few variables and grows with every chapter: text and maths, discounts and loops, a list of products, functions, a sale with references and pointers, products as objects – and at the end sales statistics with a map, sorting and error handling. Keep everything from the earlier steps: every step adds new lines to the same program.",
  "mode": "cpp",
  "starter": "// My Shop\n#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    // Step 1: write your code here\n\n    return 0;\n}\n",
  "steps": [
    {
      "after": "C++ Basics",
      "t": "Open your shop",
      "goal": "Create three variables: shopName (string), itemsCount (int, bigger than 0) and price (double). Print three lines exactly like this: \"Shop: <shop name>\", \"Items: <items count>\" and \"Price: <price>\". Keep these names – later steps use them.",
      "checks": [
        [
          "A variable shopName (string)",
          "/string\\s+shopName\\s*=/.test(src)"
        ],
        [
          "A variable itemsCount (int)",
          "/int\\s+itemsCount\\s*=/.test(src)"
        ],
        [
          "A variable price (double)",
          "/double\\s+price\\s*=/.test(src)"
        ],
        [
          "The output has the line \"Shop: <shop name>\"",
          "/^Shop: \\S.*$/m.test(out)"
        ],
        [
          "The output has the line \"Items: <number bigger than 0>\"",
          "/^Items: [1-9]\\d*$/m.test(out)"
        ],
        [
          "The output has the line \"Price: <number>\"",
          "/^Price: \\d+(\\.\\d+)?$/m.test(out)"
        ],
        [
          "Your own comment (a line starting with //, besides the \"My Shop\" and \"Step\" lines)",
          "src.split('\\n').filter(l => l.trim().startsWith('//') && !/My Shop|Step \\d/.test(l)).length >= 1"
        ]
      ],
      "hint": "// Information about my shop\nstring shopName = \"Dushanbe Market\";\nint itemsCount = 40;\ndouble price = 3.5;\n\ncout << \"Shop: \" << shopName << endl;\ncout << \"Items: \" << itemsCount << endl;\ncout << \"Price: \" << price << endl;"
    },
    {
      "after": "Strings and Math",
      "t": "Shop name and total value",
      "goal": "Print the length of the shop name (\"Name length: <number>\"), a line \"Welcome to <SHOP NAME IN CAPITALS>!\" and the total value of all items (price × itemsCount) with exactly 2 decimals: \"Total value: <number>\". Use fixed and setprecision(2) from <iomanip>.",
      "checks": [
        [
          "\"Name length: <number>\" is the real length of the shop name",
          "(s => s && (n => n && Number(n[1]) === s[1].length)(out.match(/^Name length: (\\d+)$/m)))(out.match(/^Shop: (.*)$/m))"
        ],
        [
          "\"Welcome to <SHOP NAME>!\" in capital letters",
          "(s => s && out.split('\\n').includes('Welcome to ' + s[1].toUpperCase() + '!'))(out.match(/^Shop: (.*)$/m))"
        ],
        [
          "fixed and setprecision(2) from <iomanip> are used",
          "/#include\\s*<iomanip>/.test(src) && /setprecision\\s*\\(\\s*2\\s*\\)/.test(src)"
        ],
        [
          "\"Total value: <price × items>\" with 2 decimals",
          "/^Total value: \\d+\\.\\d\\d$/m.test(out) && Math.abs((m => m ? Number(m[1]) : NaN)(out.match(/^Total value: (-?\\d+(?:\\.\\d+)?)%?$/m)) - (m => m ? Number(m[1]) : NaN)(out.match(/^Items: (-?\\d+(?:\\.\\d+)?)%?$/m)) * (m => m ? Number(m[1]) : NaN)(out.match(/^Price: (-?\\d+(?:\\.\\d+)?)%?$/m))) < 0.01"
        ]
      ],
      "hint": "// At the top, next to the other #include lines:\n#include <iomanip>\n\n// Inside main(), after Step 1:\ncout << \"Name length: \" << shopName.length() << endl;\nstring big = shopName;\nfor (char &c : big) c = toupper(c);\ncout << \"Welcome to \" << big << \"!\" << endl;\ndouble total = price * itemsCount;\ncout << fixed << setprecision(2);\ncout << \"Total value: \" << total << endl;"
    },
    {
      "after": "Conditions and Loops",
      "t": "Discounts and opening days",
      "goal": "If the total value is more than 100, print \"Discount: 10%\", otherwise \"Discount: 0%\". Then use a loop to print the opening days: \"Day 1: open\" … \"Day 6: open\" and \"Day 7: closed\".",
      "checks": [
        [
          "The right discount: 10% when the total is more than 100, else 0%",
          "/^Discount: (10|0)%$/m.test(out) && (m => m ? Number(m[1]) : NaN)(out.match(/^Discount: (-?\\d+(?:\\.\\d+)?)%?$/m)) === ((m => m ? Number(m[1]) : NaN)(out.match(/^Total value: (-?\\d+(?:\\.\\d+)?)%?$/m)) > 100 ? 10 : 0)"
        ],
        [
          "\"Day 1: open\" … \"Day 6: open\" and \"Day 7: closed\"",
          "[1,2,3,4,5,6].every(d => out.split('\\n').includes('Day ' + d + ': open')) && out.split('\\n').includes('Day 7: closed')"
        ],
        [
          "A loop (for or while) is used",
          "/\\b(for|while)\\s*\\(/.test(src)"
        ]
      ],
      "hint": "// Inside main(), after Step 2:\nif (total > 100) {\n    cout << \"Discount: 10%\" << endl;\n} else {\n    cout << \"Discount: 0%\" << endl;\n}\nfor (int day = 1; day <= 7; day++) {\n    if (day == 7) cout << \"Day \" << day << \": closed\" << endl;\n    else cout << \"Day \" << day << \": open\" << endl;\n}"
    },
    {
      "after": "Arrays and Vectors",
      "t": "A list of products",
      "goal": "Make a vector<string> products and a vector<double> prices (the same size, at least 3 items – add at least one with push_back). Print each product as \"<number>. <name> - <price>\" (for example \"1. Bread - 4.50\") and then \"Products: <count>\".",
      "checks": [
        [
          "A vector<string> products and a vector<double> prices",
          "/vector\\s*<\\s*string\\s*>\\s*products/.test(src) && /vector\\s*<\\s*double\\s*>\\s*prices/.test(src)"
        ],
        [
          "push_back adds an item",
          "/push_back\\s*\\(/.test(src)"
        ],
        [
          "At least 3 lines like \"1. Bread - 4.50\", numbered 1, 2, 3 …",
          "(l => l.length >= 3 && l.every((x, i) => x.startsWith((i + 1) + '. ')))(out.split('\\n').filter(x => /^\\d+\\. .+ - \\d+(\\.\\d+)?$/.test(x)))"
        ],
        [
          "\"Products: <count>\" matches the number of product lines",
          "(out.split('\\n').filter(x => /^\\d+\\. .+ - \\d+(\\.\\d+)?$/.test(x)).length) === (m => m ? Number(m[1]) : NaN)(out.match(/^Products: (-?\\d+(?:\\.\\d+)?)%?$/m))"
        ]
      ],
      "hint": "// At the top:\n#include <vector>\n\n// Inside main(), after Step 3:\nvector<string> products = {\"Bread\", \"Milk\"};\nvector<double> prices = {4.5, 9.0};\nproducts.push_back(\"Apples\");\nprices.push_back(12.75);\nfor (int i = 0; i < (int)products.size(); i++) {\n    cout << i + 1 << \". \" << products[i] << \" - \" << prices[i] << endl;\n}\ncout << \"Products: \" << products.size() << endl;"
    },
    {
      "after": "Functions",
      "t": "Functions do the work",
      "goal": "Above main(), write the functions double totalPrice(const vector<double> &list) and double averagePrice(const vector<double> &list). Use them to print \"Sum of prices: <number>\" and \"Average price: <number>\".",
      "checks": [
        [
          "Functions totalPrice and averagePrice are written above main()",
          "(i => i > 0 && /double\\s+totalPrice\\s*\\(/.test(src.slice(0, i)) && /double\\s+averagePrice\\s*\\(/.test(src.slice(0, i)))(src.search(/int\\s+main\\s*\\(/))"
        ],
        [
          "\"Sum of prices: <number>\" is correct",
          "(ps => ps.length > 0 && Math.abs(ps.reduce((a, b) => a + b, 0) - (m => m ? Number(m[1]) : NaN)(out.match(/^Sum of prices: (-?\\d+(?:\\.\\d+)?)%?$/m))) < 0.02)(out.split('\\n').filter(x => /^\\d+\\. .+ - \\d+(\\.\\d+)?$/.test(x)).map(x => Number(x.split(' - ').pop())))"
        ],
        [
          "\"Average price: <number>\" is correct",
          "(ps => ps.length > 0 && Math.abs(ps.reduce((a, b) => a + b, 0) / ps.length - (m => m ? Number(m[1]) : NaN)(out.match(/^Average price: (-?\\d+(?:\\.\\d+)?)%?$/m))) < 0.02)(out.split('\\n').filter(x => /^\\d+\\. .+ - \\d+(\\.\\d+)?$/.test(x)).map(x => Number(x.split(' - ').pop())))"
        ]
      ],
      "hint": "// ABOVE int main():\ndouble totalPrice(const vector<double> &list) {\n    double sum = 0;\n    for (double p : list) sum += p;\n    return sum;\n}\n\ndouble averagePrice(const vector<double> &list) {\n    if (list.empty()) return 0;\n    return totalPrice(list) / list.size();\n}\n\n// Inside main(), after Step 4:\ncout << \"Sum of prices: \" << totalPrice(prices) << endl;\ncout << \"Average price: \" << averagePrice(prices) << endl;"
    },
    {
      "after": "Pointers and Memory",
      "t": "A big sale",
      "goal": "Above main(), write void applyDiscount(double &p, double percent) that changes the price by reference. Print \"Sale prices:\", then give every product a 10% discount and print \"<name>: <new price>\". Find the cheapest price with a pointer (double *cheapest = &prices[...]) and print \"Cheapest: <price>\".",
      "checks": [
        [
          "void applyDiscount(double &p, ...) changes the price by reference",
          "/void\\s+applyDiscount\\s*\\(\\s*double\\s*&/.test(src)"
        ],
        [
          "\"Sale prices:\" and a line \"<name>: <price>\" for each product with 10% off",
          "(ps => out.split('\\n').includes('Sale prices:') && ps.length > 0 && ps.every(([n, p]) => (m => m && Math.abs(Number(m[1]) - p * 0.9) < 0.02)(out.match(new RegExp('^' + n.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&') + ': (\\\\d+(?:\\\\.\\\\d+)?)$', 'm')))))(out.split('\\n').filter(x => /^\\d+\\. .+ - \\d+(\\.\\d+)?$/.test(x)).map(x => [x.replace(/^\\d+\\. /, '').split(' - ').slice(0, -1).join(' - '), Number(x.split(' - ').pop())]))"
        ],
        [
          "A pointer to a price is used (double *name = &...)",
          "/double\\s*\\*\\s*\\w+\\s*=\\s*&/.test(src)"
        ],
        [
          "\"Cheapest: <price>\" is the lowest sale price",
          "(ps => ps.length > 0 && Math.abs(Math.min(...ps) * 0.9 - (m => m ? Number(m[1]) : NaN)(out.match(/^Cheapest: (-?\\d+(?:\\.\\d+)?)%?$/m))) < 0.02)(out.split('\\n').filter(x => /^\\d+\\. .+ - \\d+(\\.\\d+)?$/.test(x)).map(x => Number(x.split(' - ').pop())))"
        ]
      ],
      "hint": "// ABOVE int main():\nvoid applyDiscount(double &p, double percent) {\n    p = p - p * percent / 100;\n}\n\n// Inside main(), after Step 5:\ncout << \"Sale prices:\" << endl;\nfor (int i = 0; i < (int)prices.size(); i++) {\n    applyDiscount(prices[i], 10);\n    cout << products[i] << \": \" << prices[i] << endl;\n}\ndouble *cheapest = &prices[0];\nfor (int i = 1; i < (int)prices.size(); i++) {\n    if (prices[i] < *cheapest) cheapest = &prices[i];\n}\ncout << \"Cheapest: \" << *cheapest << endl;"
    },
    {
      "after": "Object-Oriented C++",
      "t": "Products as objects",
      "goal": "Above main(), write a class Product with private name, price and quantity, a constructor, getters and a method value() (price × quantity). Make a vector<Product> stock with at least 3 products. Print \"Stock:\", then one line per product \"<name> x<quantity> = <value>\", and finally \"Stock value: <sum of all values>\".",
      "checks": [
        [
          "A class Product with private members",
          "/class\\s+Product\\b/.test(src) && /private\\s*:/.test(src)"
        ],
        [
          "Product has a constructor and a method value()",
          "/Product\\s*\\([^)]*string[^)]*\\)/.test(src) && /value\\s*\\(\\s*\\)/.test(src)"
        ],
        [
          "\"Stock:\" and at least 3 lines like \"Bread x20 = 90.00\"",
          "out.split('\\n').includes('Stock:') && out.split('\\n').filter(x => /^.+ x\\d+ = \\d+\\.\\d\\d$/.test(x)).length >= 3"
        ],
        [
          "\"Stock value: <number>\" is the sum of all values",
          "(vs => vs.length >= 3 && Math.abs(vs.reduce((a, b) => a + b, 0) - (m => m ? Number(m[1]) : NaN)(out.match(/^Stock value: (-?\\d+(?:\\.\\d+)?)%?$/m))) < 0.02)(out.split('\\n').filter(x => /^.+ x\\d+ = \\d+\\.\\d\\d$/.test(x)).map(x => Number(x.split(' = ').pop())))"
        ]
      ],
      "hint": "// ABOVE int main():\nclass Product {\nprivate:\n    string name;\n    double price;\n    int quantity;\npublic:\n    Product(string n, double p, int q) : name(n), price(p), quantity(q) {}\n    string getName() const { return name; }\n    double getPrice() const { return price; }\n    int getQuantity() const { return quantity; }\n    double value() const { return price * quantity; }\n};\n\n// Inside main(), after Step 6:\nvector<Product> stock = { Product(\"Bread\", 4.5, 20), Product(\"Milk\", 9.0, 12), Product(\"Apples\", 12.75, 8) };\ndouble stockValue = 0;\ncout << \"Stock:\" << endl;\nfor (const Product &p : stock) {\n    cout << p.getName() << \" x\" << p.getQuantity() << \" = \" << p.value() << endl;\n    stockValue += p.value();\n}\ncout << \"Stock value: \" << stockValue << endl;"
    },
    {
      "after": "Advanced C++",
      "t": "Sales, sorting and errors",
      "goal": "Count sales in a map<string, int>. Write a function sell(...) that throws an exception when the count is 0 or less – call it once with a wrong count and catch the error, printing \"Error: <message>\". Print each sale as \"Sold <name>: <count>\" and \"Best seller: <name>\". Sort the stock with sort and a lambda (most expensive first) and print \"Most expensive: <name>\".",
      "checks": [
        [
          "A map<string, int> counts the sales",
          "/map\\s*<\\s*string\\s*,\\s*int\\s*>/.test(src)"
        ],
        [
          "An exception is thrown and caught, and \"Error: ...\" is printed",
          "/throw\\s+/.test(src) && /catch\\s*\\(/.test(src) && /^Error: .+$/m.test(out)"
        ],
        [
          "\"Best seller: <name>\" has the biggest \"Sold <name>: <count>\"",
          "(ss => ss.length > 0 && (b => b && ss.some(([n, c]) => n === b[1] && c === Math.max(...ss.map(s => s[1]))))(out.match(/^Best seller: (.+)$/m)))([...out.matchAll(/^Sold (.+): (\\d+)$/gm)].map(m => [m[1], Number(m[2])]))"
        ],
        [
          "sort with a lambda, and \"Most expensive: <name>\" is correct",
          "/sort\\s*\\(/.test(src) && /\\[[^\\]]*\\]\\s*\\(/.test(src) && (ps => ps.length > 0 && (m => m && m[1] === ps.reduce((a, b) => b[1] > a[1] ? b : a)[0])(out.match(/^Most expensive: (.+)$/m)))(out.split('\\n').filter(x => /^.+ x\\d+ = \\d+\\.\\d\\d$/.test(x)).map(x => { const g = x.match(/^(.+) x(\\d+) = (\\d+\\.\\d\\d)$/); return [g[1], Number(g[3]) / Number(g[2])]; }))"
        ]
      ],
      "hint": "// At the top:\n#include <map>\n#include <algorithm>\n#include <stdexcept>\n\n// ABOVE int main():\nvoid sell(map<string, int> &sales, string name, int count) {\n    if (count <= 0) throw invalid_argument(\"count must be bigger than 0\");\n    sales[name] += count;\n}\n\n// Inside main(), after Step 7:\nmap<string, int> sales;\ntry {\n    sell(sales, \"Bread\", 15);\n    sell(sales, \"Milk\", 6);\n    sell(sales, \"Apples\", 9);\n    sell(sales, \"Milk\", -2);\n} catch (const exception &e) {\n    cout << \"Error: \" << e.what() << endl;\n}\nstring best = \"\";\nfor (auto &s : sales) {\n    cout << \"Sold \" << s.first << \": \" << s.second << endl;\n    if (best == \"\" || s.second > sales[best]) best = s.first;\n}\ncout << \"Best seller: \" << best << endl;\nsort(stock.begin(), stock.end(), [](const Product &a, const Product &b) { return a.getPrice() > b.getPrice(); });\ncout << \"Most expensive: \" << stock[0].getName() << endl;"
    }
  ]
};

ECO.projects.java = {
 "title": "My Quiz Game",
 "intro": "You will write a quiz game in Java. It starts with a few variables and grows with every chapter: a title and the max score, results and loops, arrays of questions and a list of players, methods that check answers, questions as objects – and at the end a leaderboard with a map, a lambda and error handling. Keep everything from the earlier steps: every step adds new lines to the same program.",
 "mode": "java",
 "starter": "// My Quiz Game\npublic class Main {\n  public static void main(String[] args) {\n    // Step 1: write your code here\n\n  }\n}\n",
 "steps": [
  {
   "after": "Java Basics",
   "t": "Start your game",
   "goal": "Create three variables: gameName (String), questionsCount (int, bigger than 0) and pointsPerQuestion (int, bigger than 0). Print three lines exactly like this: \"Game: <game name>\", \"Questions: <count>\" and \"Points per question: <points>\". Keep these names – later steps use them.",
   "checks": [
    [
     "A variable gameName (String)",
     "/String\\s+gameName\\s*=/.test(src)"
    ],
    [
     "A variable questionsCount (int)",
     "/int\\s+questionsCount\\s*=/.test(src)"
    ],
    [
     "A variable pointsPerQuestion (int)",
     "/int\\s+pointsPerQuestion\\s*=/.test(src)"
    ],
    [
     "The output has the line \"Game: <game name>\"",
     "/^Game: \\S.*$/m.test(out)"
    ],
    [
     "The output has the line \"Questions: <number bigger than 0>\"",
     "/^Questions: [1-9]\\d*$/m.test(out)"
    ],
    [
     "The output has the line \"Points per question: <number bigger than 0>\"",
     "/^Points per question: [1-9]\\d*$/m.test(out)"
    ],
    [
     "Your own comment (a line starting with //, besides the \"My Quiz Game\" and \"Step\" lines)",
     "src.split('\\n').filter(l => l.trim().startsWith('//') && !/My Quiz Game|Step \\d/.test(l)).length >= 1"
    ]
   ],
   "hint": "// Inside main()\n// Information about my game\nString gameName = \"Space Quiz\";\nint questionsCount = 5;\nint pointsPerQuestion = 10;\n\nSystem.out.println(\"Game: \" + gameName);\nSystem.out.println(\"Questions: \" + questionsCount);\nSystem.out.println(\"Points per question: \" + pointsPerQuestion);"
  },
  {
   "after": "Strings and Math",
   "t": "Title and maximum score",
   "goal": "Print the game name in capital letters (\"Title: <GAME NAME>\"), its length (\"Name length: <number>\") and the highest possible score (\"Max score: <questionsCount × pointsPerQuestion>\").",
   "checks": [
    [
     "\"Title: <GAME NAME>\" in capital letters",
     "(g => g && out.split('\\n').includes('Title: ' + g[1].toUpperCase()))(out.match(/^Game: (.*)$/m))"
    ],
    [
     "\"Name length: <number>\" is the real length of the game name",
     "(g => g && (m => m ? Number(m[1]) : NaN)(out.match(/^Name length: (-?\\d+(?:\\.\\d+)?)$/m)) === g[1].length)(out.match(/^Game: (.*)$/m))"
    ],
    [
     "\"Max score: <questions × points>\" is right",
     "/^Max score: \\d+$/m.test(out) && (m => m ? Number(m[1]) : NaN)(out.match(/^Max score: (-?\\d+(?:\\.\\d+)?)$/m)) === (m => m ? Number(m[1]) : NaN)(out.match(/^Questions: (-?\\d+(?:\\.\\d+)?)$/m)) * (m => m ? Number(m[1]) : NaN)(out.match(/^Points per question: (-?\\d+(?:\\.\\d+)?)$/m))"
    ],
    [
     "toUpperCase() and length() are used",
     "/toUpperCase\\s*\\(/.test(src) && /length\\s*\\(\\s*\\)/.test(src)"
    ]
   ],
   "hint": "// Inside main()\nint maxScore = questionsCount * pointsPerQuestion;\nSystem.out.println(\"Title: \" + gameName.toUpperCase());\nSystem.out.println(\"Name length: \" + gameName.length());\nSystem.out.println(\"Max score: \" + maxScore);"
  },
  {
   "after": "Conditions and Loops",
   "t": "Score, result and question numbers",
   "goal": "Create int score (from 0 up to the max score) and print \"Score: <score>\". Work out the percent (score × 100 / max score) and print \"Result: Excellent\" when it is 80 or more, \"Result: Good\" when it is 50 or more, else \"Result: Try again\". Then use a loop to print \"Question 1\" … \"Question <questionsCount>\", one per line.",
   "checks": [
    [
     "\"Score: <number>\" between 0 and the max score",
     "/^Score: \\d+$/m.test(out) && (m => m ? Number(m[1]) : NaN)(out.match(/^Score: (-?\\d+(?:\\.\\d+)?)$/m)) <= (m => m ? Number(m[1]) : NaN)(out.match(/^Max score: (-?\\d+(?:\\.\\d+)?)$/m))"
    ],
    [
     "The right result: Excellent (80% or more), Good (50% or more) or Try again",
     "(p => /^Result: (Excellent|Good|Try again)$/m.test(out) && out.split('\\n').includes('Result: ' + (p >= 80 ? 'Excellent' : p >= 50 ? 'Good' : 'Try again')))((m => m ? Number(m[1]) : NaN)(out.match(/^Score: (-?\\d+(?:\\.\\d+)?)$/m)) * 100 / (m => m ? Number(m[1]) : NaN)(out.match(/^Max score: (-?\\d+(?:\\.\\d+)?)$/m)))"
    ],
    [
     "if / else is used",
     "/\\bif\\s*\\(/.test(src) && /\\belse\\b/.test(src)"
    ],
    [
     "\"Question 1\" … \"Question <questionsCount>\" printed with a loop",
     "(n => n > 0 && out.split('\\n').filter(l => /^Question \\d+$/.test(l)).join(',') === Array.from({length: n}, (_, i) => 'Question ' + (i + 1)).join(','))((m => m ? Number(m[1]) : NaN)(out.match(/^Questions: (-?\\d+(?:\\.\\d+)?)$/m))) && /\\b(for|while)\\s*\\(/.test(src)"
    ]
   ],
   "hint": "// Inside main()\nint score = 40;\nSystem.out.println(\"Score: \" + score);\nint percent = score * 100 / maxScore;\nif (percent >= 80) {\n  System.out.println(\"Result: Excellent\");\n} else if (percent >= 50) {\n  System.out.println(\"Result: Good\");\n} else {\n  System.out.println(\"Result: Try again\");\n}\nfor (int i = 1; i <= questionsCount; i++) {\n  System.out.println(\"Question \" + i);\n}"
  },
  {
   "after": "Arrays and Lists",
   "t": "Questions and players",
   "goal": "Make two arrays of the same size, String[] questions and String[] answers (at least 3 items). Print every question as \"Q<number>: <question>\" (Q1, Q2, Q3 …). Then make an ArrayList<String> players, add at least 2 names with add, and print \"Players: <number of players>\".",
   "checks": [
    [
     "Arrays String[] questions and String[] answers",
     "/String\\s*\\[\\]\\s*questions/.test(src) && /String\\s*\\[\\]\\s*answers/.test(src)"
    ],
    [
     "At least 3 lines \"Q1: …\", \"Q2: …\", \"Q3: …\" in order",
     "(l => l.length >= 3 && l.every((x, i) => x.startsWith('Q' + (i + 1) + ': ')))(out.split('\\n').filter(x => /^Q\\d+: \\S/.test(x)))"
    ],
    [
     "An ArrayList<String> players with add",
     "/ArrayList\\s*<\\s*String\\s*>\\s*players/.test(src) && /players\\.add\\s*\\(/.test(src)"
    ],
    [
     "\"Players: <number>\" – at least 2 players",
     "/^Players: \\d+$/m.test(out) && (m => m ? Number(m[1]) : NaN)(out.match(/^Players: (-?\\d+(?:\\.\\d+)?)$/m)) >= 2"
    ]
   ],
   "hint": "// At the top\nimport java.util.ArrayList;\n// Inside main()\nString[] questions = {\"Capital of Tajikistan?\", \"2 + 2 * 2?\", \"Biggest planet?\"};\nString[] answers = {\"Dushanbe\", \"6\", \"Jupiter\"};\nfor (int i = 0; i < questions.length; i++) {\n  System.out.println(\"Q\" + (i + 1) + \": \" + questions[i]);\n}\nArrayList<String> players = new ArrayList<>();\nplayers.add(\"Ali\");\nplayers.add(\"Malika\");\nSystem.out.println(\"Players: \" + players.size());"
  },
  {
   "after": "Methods",
   "t": "Methods check the answers",
   "goal": "Inside class Main (above main) write static boolean checkAnswer(String given, String correct) – it compares with equalsIgnoreCase – and static double percent(int score, int max). Print \"Check 1: \" + checkAnswer(\"Dushanbe\", \"dushanbe\"), \"Check 2: \" + checkAnswer(\"Paris\", \"London\") and \"Percent: \" + percent(score, <max score>).",
   "checks": [
    [
     "A method static boolean checkAnswer(String given, String correct)",
     "/static\\s+boolean\\s+checkAnswer\\s*\\(\\s*String\\s+\\w+\\s*,\\s*String\\s+\\w+\\s*\\)/.test(src)"
    ],
    [
     "checkAnswer uses equalsIgnoreCase: \"Check 1: true\" and \"Check 2: false\"",
     "/equalsIgnoreCase\\s*\\(/.test(src) && out.split('\\n').includes('Check 1: true') && out.split('\\n').includes('Check 2: false')"
    ],
    [
     "A method static double percent(int score, int max)",
     "/static\\s+double\\s+percent\\s*\\(\\s*int\\s+\\w+\\s*,\\s*int\\s+\\w+\\s*\\)/.test(src)"
    ],
    [
     "\"Percent: <score × 100 / max score>\" is right",
     "Math.abs((m => m ? Number(m[1]) : NaN)(out.match(/^Percent: (-?\\d+(?:\\.\\d+)?)$/m)) - (m => m ? Number(m[1]) : NaN)(out.match(/^Score: (-?\\d+(?:\\.\\d+)?)$/m)) * 100 / (m => m ? Number(m[1]) : NaN)(out.match(/^Max score: (-?\\d+(?:\\.\\d+)?)$/m))) < 0.01"
    ]
   ],
   "hint": "// Inside class Main, above main\nstatic boolean checkAnswer(String given, String correct) {\n  return given.equalsIgnoreCase(correct);\n}\n\nstatic double percent(int score, int max) {\n  return score * 100.0 / max;\n}\n// Inside main()\nSystem.out.println(\"Check 1: \" + checkAnswer(\"Dushanbe\", \"dushanbe\"));\nSystem.out.println(\"Check 2: \" + checkAnswer(\"Paris\", \"London\"));\nSystem.out.println(\"Percent: \" + percent(score, maxScore));"
  },
  {
   "after": "Classes and Objects",
   "t": "Questions as objects",
   "goal": "After class Main, write a class Question with private fields text and answer, a constructor Question(String text, String answer), a method getText() and a method isCorrect(String given). Make an ArrayList<Question> quiz with at least 3 questions. Print \"Quiz:\", then one line \"- <text>\" per question, and then \"First answer correct: \" + quiz.get(0).isCorrect(<the right answer of question 1>).",
   "checks": [
    [
     "A class Question with private fields text and answer",
     "/class\\s+Question\\b/.test(src) && /private\\s+String\\s+text\\s*;/.test(src) && /private\\s+String\\s+answer\\s*;/.test(src)"
    ],
    [
     "A constructor Question(String text, String answer)",
     "/\\bQuestion\\s*\\(\\s*String\\s+\\w+\\s*,\\s*String\\s+\\w+\\s*\\)\\s*\\{/.test(src)"
    ],
    [
     "Methods getText() and isCorrect(String …)",
     "/\\bgetText\\s*\\(\\s*\\)\\s*\\{/.test(src) && /\\bisCorrect\\s*\\(\\s*String\\s+\\w+\\s*\\)\\s*\\{/.test(src)"
    ],
    [
     "\"Quiz:\" and then at least 3 lines \"- <question>\"",
     "(i => i >= 0 && (r => r.length >= 3 && r.every(x => /^- \\S/.test(x)))(out.split('\\n').slice(i + 1, i + 4)))(out.split('\\n').indexOf('Quiz:')) && /ArrayList\\s*<\\s*Question\\s*>\\s*quiz/.test(src)"
    ],
    [
     "\"First answer correct: true\"",
     "out.split('\\n').includes('First answer correct: true')"
    ]
   ],
   "hint": "// After class Main\nclass Question {\n  private String text;\n  private String answer;\n\n  Question(String text, String answer) {\n    this.text = text;\n    this.answer = answer;\n  }\n\n  String getText() {\n    return text;\n  }\n\n  boolean isCorrect(String given) {\n    return given.equalsIgnoreCase(answer);\n  }\n}\n// Inside main()\nArrayList<Question> quiz = new ArrayList<>();\nfor (int i = 0; i < questions.length; i++) {\n  quiz.add(new Question(questions[i], answers[i]));\n}\nSystem.out.println(\"Quiz:\");\nfor (Question q : quiz) {\n  System.out.println(\"- \" + q.getText());\n}\nSystem.out.println(\"First answer correct: \" + quiz.get(0).isCorrect(\"dushanbe\"));"
  },
  {
   "after": "Advanced Java",
   "t": "Leaderboard and errors",
   "goal": "Store the points of at least 3 players in a HashMap<String, Integer>. Sort the players by points with a lambda (highest first) and print \"Leaderboard:\", then \"1. <name> - <points>\", \"2. …\" and so on, and \"Winner: <name of the first player>\". Finally try Integer.parseInt(\"ten\"), catch the NumberFormatException and print \"Error: <message>\".",
   "checks": [
    [
     "A HashMap<String, Integer> (or another Map)",
     "/Map\\s*<\\s*String\\s*,\\s*Integer\\s*>/.test(src) && /\\.put\\s*\\(/.test(src)"
    ],
    [
     "A lambda (->) sorts the players",
     "/->/.test(src) && /sort/.test(src)"
    ],
    [
     "\"Leaderboard:\" and at least 3 lines \"1. name - points\", highest first",
     "(i => i >= 0 && (r => r.length >= 3 && r.every((x, k) => x.startsWith((k + 1) + '. ')) && r.every((x, k) => k === 0 || Number(x.split(' - ').pop()) <= Number(r[k - 1].split(' - ').pop())))(out.split('\\n').slice(i + 1).filter(x => /^\\d+\\. .+ - \\d+$/.test(x))))(out.split('\\n').indexOf('Leaderboard:'))"
    ],
    [
     "\"Winner: <name>\" is the first player on the leaderboard",
     "(m => m && out.split('\\n').includes('Winner: ' + m[1]))(out.match(/^1\\. (.+) - \\d+$/m))"
    ],
    [
     "try / catch prints \"Error: <message>\"",
     "/\\btry\\s*\\{/.test(src) && /catch\\s*\\(/.test(src) && /^Error: \\S/m.test(out)"
    ]
   ],
   "hint": "// At the top\nimport java.util.HashMap;\n// Inside main()\nHashMap<String, Integer> points = new HashMap<>();\npoints.put(\"Ali\", 30);\npoints.put(\"Malika\", 50);\npoints.put(\"Daler\", 40);\nArrayList<String> names = new ArrayList<>(points.keySet());\nnames.sort((a, b) -> points.get(b) - points.get(a));\nSystem.out.println(\"Leaderboard:\");\nfor (int i = 0; i < names.size(); i++) {\n  System.out.println((i + 1) + \". \" + names.get(i) + \" - \" + points.get(names.get(i)));\n}\nSystem.out.println(\"Winner: \" + names.get(0));\ntry {\n  int n = Integer.parseInt(\"ten\");\n} catch (NumberFormatException e) {\n  System.out.println(\"Error: \" + e.getMessage());\n}"
  }
 ]
};

ECO.projects.php = {
 "title": "My Cafe",
 "intro": "You will write the PHP program of a small cafe. It starts with a few variables and grows with every chapter: a welcome sign and prices, opening hours and tables, a menu array, functions that work out an order, menu items as objects – and at the end data from a web form, JSON, dates and error handling. Keep everything from the earlier steps: every step adds new lines to the same program.",
 "mode": "php",
 "starter": "<?php\n// My Cafe\n\n// Step 1: write your code here\n\n",
 "steps": [
  {
   "after": "PHP Basics",
   "t": "Open your cafe",
   "goal": "Create three variables: $cafeName (text), $tables (a whole number bigger than 0) and $coffeePrice (a number). Print three lines exactly like this: \"Cafe: <cafe name>\", \"Tables: <number>\" and \"Coffee price: <price>\". Keep these names – later steps use them.",
   "checks": [
    [
     "A variable $cafeName",
     "/\\$cafeName\\s*=/.test(src)"
    ],
    [
     "A variable $tables",
     "/\\$tables\\s*=/.test(src)"
    ],
    [
     "A variable $coffeePrice",
     "/\\$coffeePrice\\s*=/.test(src)"
    ],
    [
     "The output has the line \"Cafe: <cafe name>\"",
     "/^Cafe: \\S.*$/m.test(out)"
    ],
    [
     "The output has the line \"Tables: <number bigger than 0>\"",
     "/^Tables: [1-9]\\d*$/m.test(out)"
    ],
    [
     "The output has the line \"Coffee price: <number>\"",
     "/^Coffee price: \\d+(\\.\\d+)?$/m.test(out)"
    ],
    [
     "Your own comment (// or #, besides the \"My Cafe\" and \"Step\" lines)",
     "src.split('\\n').filter(l => /^\\s*(\\/\\/|#)/.test(l) && !/My Cafe|Step \\d/.test(l)).length >= 1"
    ]
   ],
   "hint": "// Information about my cafe\n$cafeName = \"Rohat\";\n$tables = 4;\n$coffeePrice = 12.5;\n\necho \"Cafe: $cafeName\\n\";\necho \"Tables: $tables\\n\";\necho \"Coffee price: $coffeePrice\\n\";"
  },
  {
   "after": "Strings and Math",
   "t": "Welcome sign and prices",
   "goal": "Print \"Welcome to <CAFE NAME IN CAPITALS>!\", the length of the name (\"Name length: <number>\") and the price of 3 coffees with 2 decimals: \"Price for 3 coffees: <number>\" (use number_format or sprintf).",
   "checks": [
    [
     "\"Welcome to <CAFE NAME>!\" in capital letters",
     "(c => c && out.split('\\n').includes('Welcome to ' + c[1].toUpperCase() + '!'))(out.match(/^Cafe: (.*)$/m))"
    ],
    [
     "\"Name length: <number>\" is the real length of the name",
     "(c => c && (m => m ? Number(m[1]) : NaN)(out.match(/^Name length: (-?\\d+(?:\\.\\d+)?)$/m)) === c[1].length)(out.match(/^Cafe: (.*)$/m))"
    ],
    [
     "\"Price for 3 coffees: <number with 2 decimals>\" is right",
     "/^Price for 3 coffees: \\d+\\.\\d\\d$/m.test(out) && Math.abs((m => m ? Number(m[1]) : NaN)(out.match(/^Price for 3 coffees: (-?\\d+(?:\\.\\d+)?)$/m)) - 3 * (m => m ? Number(m[1]) : NaN)(out.match(/^Coffee price: (-?\\d+(?:\\.\\d+)?)$/m))) < 0.01"
    ],
    [
     "strtoupper and strlen are used",
     "/strtoupper\\s*\\(/.test(src) && /strlen\\s*\\(/.test(src)"
    ]
   ],
   "hint": "echo \"Welcome to \" . strtoupper($cafeName) . \"!\\n\";\necho \"Name length: \" . strlen($cafeName) . \"\\n\";\necho \"Price for 3 coffees: \" . number_format($coffeePrice * 3, 2) . \"\\n\";"
  },
  {
   "after": "Conditions and Loops",
   "t": "Opening hours and tables",
   "goal": "Create $hour (0–23) and print \"Hour: <hour>\". The cafe is open from 8 until 20: print \"Status: Open\" when $hour is 8 or more and less than 20, else \"Status: Closed\". Then use a loop to print \"Table 1: free\" … \"Table <$tables>: free\".",
   "checks": [
    [
     "\"Hour: <0–23>\"",
     "/^Hour: \\d+$/m.test(out) && (m => m ? Number(m[1]) : NaN)(out.match(/^Hour: (-?\\d+(?:\\.\\d+)?)$/m)) <= 23"
    ],
    [
     "The right status: Open from 8 until 20, else Closed",
     "(h => out.split('\\n').includes('Status: ' + (h >= 8 && h < 20 ? 'Open' : 'Closed')))((m => m ? Number(m[1]) : NaN)(out.match(/^Hour: (-?\\d+(?:\\.\\d+)?)$/m)))"
    ],
    [
     "if / else is used",
     "/\\bif\\s*\\(/.test(src) && /\\belse\\b/.test(src)"
    ],
    [
     "\"Table 1: free\" … \"Table <tables>: free\" printed with a loop",
     "(n => n > 0 && out.split('\\n').filter(l => /^Table \\d+: free$/.test(l)).join(',') === Array.from({length: n}, (_, i) => 'Table ' + (i + 1) + ': free').join(','))((m => m ? Number(m[1]) : NaN)(out.match(/^Tables: (-?\\d+(?:\\.\\d+)?)$/m))) && /\\b(for|while|foreach)\\s*\\(/.test(src)"
    ]
   ],
   "hint": "$hour = 14;\necho \"Hour: $hour\\n\";\nif ($hour >= 8 && $hour < 20) {\n  echo \"Status: Open\\n\";\n} else {\n  echo \"Status: Closed\\n\";\n}\nfor ($i = 1; $i <= $tables; $i++) {\n  echo \"Table $i: free\\n\";\n}"
  },
  {
   "after": "Arrays",
   "t": "The menu",
   "goal": "Make an associative array $menu with at least 3 items (name => price). Print \"Menu:\", then one line \"- <name>: <price>\" per item with foreach, then \"Menu items: <count>\" and \"Cheapest: <lowest price>\" (use count and min).",
   "checks": [
    [
     "An associative array $menu with =>",
     "/\\$menu\\s*=\\s*(\\[|array\\s*\\()[\\s\\S]*=>/.test(src)"
    ],
    [
     "\"Menu:\" and at least 3 lines \"- <name>: <price>\"",
     "out.split('\\n').includes('Menu:') && Object.keys(Object.fromEntries((out.match(/^- .+: \\d+(?:\\.\\d+)?$/gm) || []).map(l => { const m = l.match(/^- (.+): (\\d+(?:\\.\\d+)?)$/); return [m[1], Number(m[2])]; }))).length >= 3"
    ],
    [
     "\"Menu items: <count>\" is right",
     "/^Menu items: \\d+$/m.test(out) && (m => m ? Number(m[1]) : NaN)(out.match(/^Menu items: (-?\\d+(?:\\.\\d+)?)$/m)) === Object.keys(Object.fromEntries((out.match(/^- .+: \\d+(?:\\.\\d+)?$/gm) || []).map(l => { const m = l.match(/^- (.+): (\\d+(?:\\.\\d+)?)$/); return [m[1], Number(m[2])]; }))).length"
    ],
    [
     "\"Cheapest: <lowest price>\" is right",
     "/^Cheapest: /m.test(out) && (m => m ? Number(m[1]) : NaN)(out.match(/^Cheapest: (-?\\d+(?:\\.\\d+)?)$/m)) === Math.min(...Object.values(Object.fromEntries((out.match(/^- .+: \\d+(?:\\.\\d+)?$/gm) || []).map(l => { const m = l.match(/^- (.+): (\\d+(?:\\.\\d+)?)$/); return [m[1], Number(m[2])]; }))))"
    ]
   ],
   "hint": "$menu = [\n  \"Coffee\" => $coffeePrice,\n  \"Tea\" => 6,\n  \"Samsa\" => 8,\n];\necho \"Menu:\\n\";\nforeach ($menu as $name => $price) {\n  echo \"- $name: $price\\n\";\n}\necho \"Menu items: \" . count($menu) . \"\\n\";\necho \"Cheapest: \" . min($menu) . \"\\n\";"
  },
  {
   "after": "Functions",
   "t": "Functions take the order",
   "goal": "Write function orderTotal(array $order, array $menu): float, where $order is name => count. Make an $order with at least 2 items from the menu. Print \"Order:\", one line \"<count> x <name>\" per item, then \"Order total: <total>\". Also write function applyDiscount(float $total, int $percent = 10): float and print \"With discount: \" . applyDiscount(<total>).",
   "checks": [
    [
     "function orderTotal(array $order, array $menu): float",
     "/function\\s+orderTotal\\s*\\(\\s*array\\s+\\$\\w+\\s*,\\s*array\\s+\\$\\w+\\s*\\)\\s*:\\s*float/.test(src)"
    ],
    [
     "\"Order:\" and at least 2 lines \"<count> x <name>\" with names from the menu",
     "(m => (l => l.length >= 2 && l.every(x => x[2] in m))((out.split('Order:\\n')[1] || '').split('\\n').map(x => x.match(/^(\\d+) x (.+)$/)).filter(Boolean)))(Object.fromEntries((out.match(/^- .+: \\d+(?:\\.\\d+)?$/gm) || []).map(l => { const m = l.match(/^- (.+): (\\d+(?:\\.\\d+)?)$/); return [m[1], Number(m[2])]; })))"
    ],
    [
     "\"Order total: <total>\" is right",
     "(m => Math.abs((out.split('Order:\\n')[1] || '').split('\\n').map(x => x.match(/^(\\d+) x (.+)$/)).filter(Boolean).reduce((s, x) => s + Number(x[1]) * m[x[2]], 0) - (m => m ? Number(m[1]) : NaN)(out.match(/^Order total: (-?\\d+(?:\\.\\d+)?)$/m))) < 0.01)(Object.fromEntries((out.match(/^- .+: \\d+(?:\\.\\d+)?$/gm) || []).map(l => { const m = l.match(/^- (.+): (\\d+(?:\\.\\d+)?)$/); return [m[1], Number(m[2])]; })))"
    ],
    [
     "applyDiscount with a default of 10 – \"With discount: <total – 10%>\"",
     "/function\\s+applyDiscount\\s*\\([^)]*=\\s*10\\s*\\)/.test(src) && Math.abs((m => m ? Number(m[1]) : NaN)(out.match(/^With discount: (-?\\d+(?:\\.\\d+)?)$/m)) - (m => m ? Number(m[1]) : NaN)(out.match(/^Order total: (-?\\d+(?:\\.\\d+)?)$/m)) * 0.9) < 0.01"
    ]
   ],
   "hint": "function orderTotal(array $order, array $menu): float {\n  $total = 0;\n  foreach ($order as $name => $count) {\n    $total += $menu[$name] * $count;\n  }\n  return $total;\n}\n\nfunction applyDiscount(float $total, int $percent = 10): float {\n  return $total - $total * $percent / 100;\n}\n\n$order = [\"Tea\" => 2, \"Samsa\" => 3];\necho \"Order:\\n\";\nforeach ($order as $name => $count) {\n  echo \"$count x $name\\n\";\n}\n$total = orderTotal($order, $menu);\necho \"Order total: $total\\n\";\necho \"With discount: \" . applyDiscount($total) . \"\\n\";"
  },
  {
   "after": "Object-Oriented PHP",
   "t": "Menu items as objects",
   "goal": "Write a class MenuItem with private properties $name and $price, a constructor, getName(), getPrice() and label() that returns \"<name> (<price>)\". Make an array of at least 3 MenuItem objects from your menu. Print \"Menu objects:\", one label per line, and \"Most expensive: <name>\".",
   "checks": [
    [
     "A class MenuItem with private $name and $price",
     "/class\\s+MenuItem\\b/.test(src) && /private\\s+(\\w+\\s+)?\\$name/.test(src) && /private\\s+(\\w+\\s+)?\\$price/.test(src)"
    ],
    [
     "A constructor and the methods getName, getPrice and label",
     "/__construct\\s*\\(/.test(src) && ['getName', 'getPrice', 'label'].every(f => new RegExp('function\\\\s+' + f + '\\\\s*\\\\(').test(src))"
    ],
    [
     "\"Menu objects:\" and at least 3 lines \"<name> (<price>)\"",
     "(i => i >= 0 && out.split('\\n').slice(i + 1, i + 4).every(x => /^.+ \\(\\d+(\\.\\d+)?\\)$/.test(x)))(out.split('\\n').indexOf('Menu objects:')) && /new\\s+MenuItem\\s*\\(/.test(src)"
    ],
    [
     "\"Most expensive: <name>\" is right",
     "(i => { const r = out.split('\\n').slice(i + 1).map(x => x.match(/^(.+) \\((\\d+(?:\\.\\d+)?)\\)$/)).filter(Boolean); const best = r.reduce((a, b) => Number(b[2]) > Number(a[2]) ? b : a, r[0]); return r.length >= 3 && out.split('\\n').includes('Most expensive: ' + best[1]); })(out.split('\\n').indexOf('Menu objects:'))"
    ]
   ],
   "hint": "class MenuItem {\n  private $name;\n  private $price;\n\n  public function __construct($name, $price) {\n    $this->name = $name;\n    $this->price = $price;\n  }\n\n  public function getName() {\n    return $this->name;\n  }\n\n  public function getPrice() {\n    return $this->price;\n  }\n\n  public function label() {\n    return \"$this->name ($this->price)\";\n  }\n}\n\n$items = [];\nforeach ($menu as $name => $price) {\n  $items[] = new MenuItem($name, $price);\n}\necho \"Menu objects:\\n\";\n$best = $items[0];\nforeach ($items as $item) {\n  echo $item->label() . \"\\n\";\n  if ($item->getPrice() > $best->getPrice()) $best = $item;\n}\necho \"Most expensive: \" . $best->getName() . \"\\n\";"
  },
  {
   "after": "PHP for the Web",
   "t": "Orders from a web form",
   "goal": "Pretend a form was sent: $_GET = [\"table\" => \"3\", \"item\" => \"<b>Tea</b>\"]. Print \"Table from form: <table as a number>\" and \"Item from form: \" with htmlspecialchars. Print your order as JSON: \"JSON: \" . json_encode($order). Print \"Order date: \" . date(\"d.m.Y\"). Finally throw an exception when a table number is bigger than $tables, catch it and print \"Error: <message>\".",
   "checks": [
    [
     "$_GET is used and \"Table from form: 3\"",
     "/\\$_GET/.test(src) && out.split('\\n').includes('Table from form: 3')"
    ],
    [
     "\"Item from form:\" made safe with htmlspecialchars",
     "/htmlspecialchars\\s*\\(/.test(src) && /^Item from form: .*&lt;b&gt;/m.test(out)"
    ],
    [
     "\"JSON: …\" is real JSON made with json_encode",
     "/json_encode\\s*\\(/.test(src) && (m => { try { return m && typeof JSON.parse(m[1]) === 'object'; } catch (e) { return false; } })(out.match(/^JSON: (.+)$/m))"
    ],
    [
     "\"Order date: dd.mm.yyyy\" made with date()",
     "/date\\s*\\(/.test(src) && /^Order date: \\d\\d\\.\\d\\d\\.\\d{4}$/m.test(out)"
    ],
    [
     "throw, try / catch and \"Error: <message>\"",
     "/\\bthrow\\s+new\\b/.test(src) && /\\btry\\s*\\{/.test(src) && /catch\\s*\\(/.test(src) && /^Error: \\S/m.test(out)"
    ]
   ],
   "hint": "$_GET = [\"table\" => \"3\", \"item\" => \"<b>Tea</b>\"];\n$table = (int) $_GET[\"table\"];\necho \"Table from form: $table\\n\";\necho \"Item from form: \" . htmlspecialchars($_GET[\"item\"]) . \"\\n\";\necho \"JSON: \" . json_encode($order) . \"\\n\";\necho \"Order date: \" . date(\"d.m.Y\") . \"\\n\";\ntry {\n  $wanted = 9;\n  if ($wanted > $tables) {\n    throw new Exception(\"table $wanted does not exist\");\n  }\n} catch (Exception $e) {\n  echo \"Error: \" . $e->getMessage() . \"\\n\";\n}"
  }
 ]
};

ECO.projects.ruby = {
 "title": "My Homework Tracker",
 "intro": "You will write a Ruby program that tracks homework. It starts with a few variables and grows with every chapter: text and study hours, progress and study days, a hash of tasks, methods and blocks, homework as objects – and at the end JSON and error handling. Keep everything from the earlier steps: every step adds new lines to the same program.",
 "mode": "ruby",
 "starter": "# My Homework Tracker\n\n# Step 1: write your code here\n\n",
 "steps": [
  {
   "after": "Ruby Basics",
   "t": "Start your tracker",
   "goal": "Create three variables: student_name (text), subjects_count (a whole number bigger than 0) and hours_per_day (a number). Print three lines exactly like this: \"Student: <name>\", \"Subjects: <count>\" and \"Hours per day: <hours>\". Keep these names – later steps use them.",
   "checks": [
    [
     "A variable student_name",
     "/\\bstudent_name\\s*=/.test(src)"
    ],
    [
     "A variable subjects_count",
     "/\\bsubjects_count\\s*=/.test(src)"
    ],
    [
     "A variable hours_per_day",
     "/\\bhours_per_day\\s*=/.test(src)"
    ],
    [
     "The output has the line \"Student: <name>\"",
     "/^Student: \\S.*$/m.test(out)"
    ],
    [
     "The output has the line \"Subjects: <number bigger than 0>\"",
     "/^Subjects: [1-9]\\d*$/m.test(out)"
    ],
    [
     "The output has the line \"Hours per day: <number>\"",
     "/^Hours per day: \\d+(\\.\\d+)?$/m.test(out)"
    ],
    [
     "Your own comment (a line starting with #, besides the \"My Homework Tracker\" and \"Step\" lines)",
     "src.split('\\n').filter(l => /^\\s*#[^{]/.test(l) && !/My Homework Tracker|Step \\d/.test(l)).length >= 1"
    ]
   ],
   "hint": "# Information about me\nstudent_name = \"Malika\"\nsubjects_count = 4\nhours_per_day = 2.5\n\nputs \"Student: #{student_name}\"\nputs \"Subjects: #{subjects_count}\"\nputs \"Hours per day: #{hours_per_day}\""
  },
  {
   "after": "Strings and Numbers",
   "t": "Name and study hours",
   "goal": "Print the name in capital letters (\"Name: <NAME>\"), its first letter (\"Initial: <letter>\") and the study hours of a whole week (\"Hours per week: <hours_per_day × 7>\").",
   "checks": [
    [
     "\"Name: <NAME>\" in capital letters",
     "(s => s && out.split('\\n').includes('Name: ' + s[1].toUpperCase()))(out.match(/^Student: (.*)$/m))"
    ],
    [
     "\"Initial: <first letter of the name>\"",
     "(s => s && out.split('\\n').includes('Initial: ' + s[1][0]))(out.match(/^Student: (.*)$/m))"
    ],
    [
     "\"Hours per week: <hours × 7>\" is right",
     "Math.abs((m => m ? Number(m[1]) : NaN)(out.match(/^Hours per week: (-?\\d+(?:\\.\\d+)?)$/m)) - 7 * (m => m ? Number(m[1]) : NaN)(out.match(/^Hours per day: (-?\\d+(?:\\.\\d+)?)$/m))) < 0.01"
    ],
    [
     "upcase is used",
     "/\\.upcase\\b/.test(src)"
    ]
   ],
   "hint": "puts \"Name: #{student_name.upcase}\"\nputs \"Initial: #{student_name[0]}\"\nputs \"Hours per week: #{hours_per_day * 7}\""
  },
  {
   "after": "Conditions and Loops",
   "t": "Progress and study days",
   "goal": "Create done and total (numbers of finished and all tasks, done is not bigger than total) and print \"Done: <done> of <total>\". Then print \"Status: All done\" when done equals total, \"Status: Almost\" when done is at least half of total, else \"Status: Keep going\". Finally use an iterator (times, upto or each) to print \"Day 1: study\" … \"Day 5: study\".",
   "checks": [
    [
     "\"Done: <done> of <total>\" with done not bigger than total",
     "(m => m && Number(m[1]) <= Number(m[2]))(out.match(/^Done: (\\d+) of (\\d+)$/m))"
    ],
    [
     "The right status",
     "(m => m && out.split('\\n').includes('Status: ' + (m[1] === m[2] ? 'All done' : Number(m[1]) * 2 >= Number(m[2]) ? 'Almost' : 'Keep going')))(out.match(/^Done: (\\d+) of (\\d+)$/m))"
    ],
    [
     "if / elsif / else (or case) is used",
     "(/\\bif\\b/.test(src) && /\\belsif\\b/.test(src)) || /\\bcase\\b/.test(src)"
    ],
    [
     "\"Day 1: study\" … \"Day 5: study\" made with an iterator",
     "out.split('\\n').filter(l => /^Day \\d+: study$/.test(l)).join(',') === [1,2,3,4,5].map(d => 'Day ' + d + ': study').join(',') && /\\.(times|upto|each)\\b/.test(src)"
    ]
   ],
   "hint": "done = 3\ntotal = 5\nputs \"Done: #{done} of #{total}\"\nif done == total\n  puts \"Status: All done\"\nelsif done * 2 >= total\n  puts \"Status: Almost\"\nelse\n  puts \"Status: Keep going\"\nend\n1.upto(5) { |d| puts \"Day #{d}: study\" }"
  },
  {
   "after": "Arrays and Hashes",
   "t": "A hash of tasks",
   "goal": "Make a hash tasks with at least 3 subjects and their minutes (subject => minutes). Print \"Tasks:\", then one line \"- <subject>: <minutes> min\" per task, \"Total time: <sum> min\" and \"Longest: <subject with the most minutes>\" (use sum and max_by).",
   "checks": [
    [
     "A hash tasks",
     "/\\btasks\\s*=\\s*\\{[\\s\\S]*(=>|\\w:)/.test(src)"
    ],
    [
     "\"Tasks:\" and at least 3 lines \"- <subject>: <minutes> min\"",
     "out.split('\\n').includes('Tasks:') && Object.keys(Object.fromEntries((out.match(/^- .+: \\d+ min$/gm) || []).map(l => { const m = l.match(/^- (.+): (\\d+) min$/); return [m[1], Number(m[2])]; }))).length >= 3"
    ],
    [
     "\"Total time: <sum> min\" is right",
     "/^Total time: \\d+ min$/m.test(out) && (m => m ? Number(m[1]) : NaN)(out.match(/^Total time: (-?\\d+(?:\\.\\d+)?) min$/m)) === Object.values(Object.fromEntries((out.match(/^- .+: \\d+ min$/gm) || []).map(l => { const m = l.match(/^- (.+): (\\d+) min$/); return [m[1], Number(m[2])]; }))).reduce((a, b) => a + b, 0)"
    ],
    [
     "\"Longest: <subject>\" is right (max_by)",
     "/max_by/.test(src) && (t => out.split('\\n').includes('Longest: ' + Object.keys(t).reduce((a, b) => t[b] > t[a] ? b : a)))(Object.fromEntries((out.match(/^- .+: \\d+ min$/gm) || []).map(l => { const m = l.match(/^- (.+): (\\d+) min$/); return [m[1], Number(m[2])]; })))"
    ]
   ],
   "hint": "tasks = { \"Maths\" => 40, \"ICT\" => 25, \"English\" => 30 }\nputs \"Tasks:\"\ntasks.each { |subject, minutes| puts \"- #{subject}: #{minutes} min\" }\nputs \"Total time: #{tasks.values.sum} min\"\nputs \"Longest: #{tasks.max_by { |s, m| m }[0]}\""
  },
  {
   "after": "Methods and Blocks",
   "t": "Methods and blocks",
   "goal": "Write def total_minutes(tasks) and print \"Total (method): <result>\". Write def plan(subject, minutes: 30) that returns \"<subject> for <minutes> min\" and print \"Plan: \" + plan(\"Maths\"). Write def each_task(tasks) that calls yield for every subject, and use it with a block to print \"Task: <subject>\" for every task.",
   "checks": [
    [
     "def total_minutes(tasks) and \"Total (method): <total>\"",
     "/def\\s+total_minutes\\b/.test(src) && (m => m && Number(m[1]) === (m => m ? Number(m[1]) : NaN)(out.match(/^Total time: (-?\\d+(?:\\.\\d+)?) min$/m)))(out.match(/^Total \\(method\\): (\\d+)/m))"
    ],
    [
     "def plan(subject, minutes: 30) and \"Plan: Maths for 30 min\"",
     "/def\\s+plan\\s*\\(\\s*\\w+\\s*,\\s*minutes:\\s*30\\s*\\)/.test(src) && out.split('\\n').includes('Plan: Maths for 30 min')"
    ],
    [
     "def each_task uses yield",
     "/def\\s+each_task[\\s\\S]*\\byield\\b/.test(src)"
    ],
    [
     "A line \"Task: <subject>\" for every task",
     "(t => Object.keys(t).length >= 3 && Object.keys(t).every(s => out.split('\\n').includes('Task: ' + s)))(Object.fromEntries((out.match(/^- .+: \\d+ min$/gm) || []).map(l => { const m = l.match(/^- (.+): (\\d+) min$/); return [m[1], Number(m[2])]; })))"
    ]
   ],
   "hint": "def total_minutes(tasks)\n  tasks.values.sum\nend\n\ndef plan(subject, minutes: 30)\n  \"#{subject} for #{minutes} min\"\nend\n\ndef each_task(tasks)\n  tasks.each_key { |subject| yield subject }\nend\n\nputs \"Total (method): #{total_minutes(tasks)}\"\nputs \"Plan: \" + plan(\"Maths\")\neach_task(tasks) { |s| puts \"Task: #{s}\" }"
  },
  {
   "after": "Classes and Objects",
   "t": "Homework as objects",
   "goal": "Write a class Homework with attr_reader :subject, :minutes, an initialize method and a to_s method that returns \"<subject> (<minutes> min)\". Make an array of Homework objects from your tasks hash. Print \"Homework list:\", then puts every object (one per line), then \"Shortest: <subject>\" (use min_by).",
   "checks": [
    [
     "A class Homework with attr_reader :subject, :minutes",
     "/class\\s+Homework\\b/.test(src) && /attr_(reader|accessor)\\s+:subject\\s*,\\s*:minutes/.test(src)"
    ],
    [
     "initialize and to_s methods",
     "/def\\s+initialize\\s*\\(/.test(src) && /def\\s+to_s\\b/.test(src)"
    ],
    [
     "\"Homework list:\" and at least 3 lines \"<subject> (<minutes> min)\"",
     "(i => i >= 0 && out.split('\\n').slice(i + 1, i + 4).every(x => /^.+ \\(\\d+ min\\)$/.test(x)))(out.split('\\n').indexOf('Homework list:')) && /Homework\\.new\\s*\\(/.test(src)"
    ],
    [
     "\"Shortest: <subject>\" is right (min_by)",
     "/min_by/.test(src) && (t => out.split('\\n').includes('Shortest: ' + Object.keys(t).reduce((a, b) => t[b] < t[a] ? b : a)))(Object.fromEntries((out.match(/^- .+: \\d+ min$/gm) || []).map(l => { const m = l.match(/^- (.+): (\\d+) min$/); return [m[1], Number(m[2])]; })))"
    ]
   ],
   "hint": "class Homework\n  attr_reader :subject, :minutes\n\n  def initialize(subject, minutes)\n    @subject = subject\n    @minutes = minutes\n  end\n\n  def to_s\n    \"#{@subject} (#{@minutes} min)\"\n  end\nend\n\nlist = tasks.map { |s, m| Homework.new(s, m) }\nputs \"Homework list:\"\nlist.each { |hw| puts hw }\nputs \"Shortest: #{list.min_by(&:minutes).subject}\""
  },
  {
   "after": "Advanced Ruby",
   "t": "JSON and errors",
   "goal": "Require \"json\" and print \"JSON: \" + tasks.to_json. Print \"Long tasks: <number of tasks with 30 minutes or more>\" (use count or select). Finally try Integer(\"ten\") inside begin, rescue the ArgumentError and print \"Error: <message>\".",
   "checks": [
    [
     "require \"json\" and \"JSON: …\" is real JSON",
     "/require\\s+['\\\"]json['\\\"]/.test(src) && (m => { try { return m && typeof JSON.parse(m[1]) === 'object'; } catch (e) { return false; } })(out.match(/^JSON: (.+)$/m))"
    ],
    [
     "\"Long tasks: <tasks with 30 minutes or more>\" is right",
     "/^Long tasks: \\d+$/m.test(out) && (m => m ? Number(m[1]) : NaN)(out.match(/^Long tasks: (-?\\d+(?:\\.\\d+)?)$/m)) === Object.values(Object.fromEntries((out.match(/^- .+: \\d+ min$/gm) || []).map(l => { const m = l.match(/^- (.+): (\\d+) min$/); return [m[1], Number(m[2])]; }))).filter(m => m >= 30).length"
    ],
    [
     "begin / rescue prints \"Error: <message>\"",
     "/\\bbegin\\b/.test(src) && /\\brescue\\b/.test(src) && /^Error: \\S/m.test(out)"
    ]
   ],
   "hint": "require \"json\"\nputs \"JSON: \" + tasks.to_json\nputs \"Long tasks: #{tasks.count { |s, m| m >= 30 }}\"\nbegin\n  Integer(\"ten\")\nrescue ArgumentError => e\n  puts \"Error: #{e.message}\"\nend"
  }
 ]
};
