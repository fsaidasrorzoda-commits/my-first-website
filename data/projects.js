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
