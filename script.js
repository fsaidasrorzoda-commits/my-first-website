'use strict';
const courses={
 html:{name:'HTML',icon:'🌐',desc:'Build the structure of web pages.',sections:[['Getting started',[['Introduction','HTML is the language used to structure web pages. It uses elements to describe headings, paragraphs, links, images, and more.','<h1>Hello, ECOCODE!</h1>\n<p>This is my first web page.</p>','Which tag creates the largest heading?',['<h1>','<p>','<img>'],0],['HTML Editors','You can write HTML in Notepad, VS Code, or any plain-text editor. Save the file as index.html and open it in your browser.','<!DOCTYPE html>\n<html>\n<body>\n  <h1>My Website</h1>\n</body>\n</html>','Which extension is used for HTML files?',['.css','.html','.py'],1],['Basic Structure','A standard HTML document contains a doctype declaration, html element, head, and body. Visible page content belongs in the body.','<!DOCTYPE html>\n<html lang="en">\n<head><title>My Page</title></head>\n<body><p>Hello!</p></body>\n</html>','Where does visible page content go?',['<head>','<title>','<body>'],2],['Headings and Paragraphs','Use h1 through h6 for headings, and p for paragraphs. Choose heading levels by meaning, not simply by appearance.','<h1>Main title</h1>\n<h2>Section title</h2>\n<p>A useful paragraph.</p>','Which element creates a paragraph?',['<p>','<h2>','<br>'],0]]],['Page elements',[['Links','Links connect web pages. Use the a element and its href attribute to specify the destination.','<a href="https://example.com">Visit a website</a>','Which attribute specifies a link destination?',['src','href','alt'],1],['Images','Use img to display an image. The src attribute contains the image path, and alt describes the image for accessibility.','<img src="photo.jpg" alt="A mountain landscape" width="250">','What is the purpose of alt text?',['Describe the image','Change its color','Add animation'],0],['Lists','Use ul for unordered lists, ol for ordered lists, and li for each list item.','<ul>\n <li>HTML</li>\n <li>CSS</li>\n</ul>','Which element makes a numbered list?',['<ul>','<ol>','<li>'],1],['Tables','HTML tables organize tabular data into rows and cells. Use table, tr, th, and td.','<table>\n<tr><th>Name</th><th>Score</th></tr>\n<tr><td>Ali</td><td>95</td></tr>\n</table>','Which tag defines a table row?',['<td>','<th>','<tr>'],2],['Forms','Forms collect user input. Common controls include input, label, textarea, select, and button.','<form>\n<label for="name">Name</label>\n<input id="name" name="name">\n<button type="submit">Send</button>\n</form>','Which element creates a text input?',['<input>','<section>','<footer>'],0]]]]},
 css:{name:'CSS',icon:'🎨',desc:'Style websites with layouts, colors and effects.',sections:[['Fundamentals',[['Introduction','CSS controls the appearance of HTML elements: colors, fonts, spacing, and layout.','h1 {\n  color: teal;\n  font-size: 36px;\n}','Which language styles HTML pages?',['SQL','CSS','Python'],1],['Selectors','Selectors identify which HTML elements should receive a style. Use a tag name, .class, or #id.','.card { padding: 20px; }\n#title { color: green; }','Which symbol selects a class?',['.','#','@'],0],['Colors and Backgrounds','Set text colors with color and background colors with background-color. Hex codes and named colors are both supported.','body { background-color: #f0f7f6; }\nh1 { color: #087f70; }','Which property changes text color?',['color','font-size','margin'],0],['Box Model','Every element is laid out using content, padding, border, and margin.','div {\n padding: 16px;\n border: 2px solid teal;\n margin: 20px;\n}','Which property adds space inside a border?',['margin','padding','width'],1]]],['Layout',[['Flexbox','Flexbox is useful for arranging elements in a row or column and aligning them.','.container {\n display: flex;\n gap: 16px;\n justify-content: center;\n}','Which declaration enables Flexbox?',['display: flex','position: flex','flex: true'],0],['Grid','CSS Grid organizes content into rows and columns.','.grid {\n display: grid;\n grid-template-columns: repeat(3, 1fr);\n gap: 16px;\n}','Which property defines grid columns?',['grid-template-columns','font-family','border-radius'],0],['Responsive Design','Media queries let you adjust layouts for different screen widths.','@media (max-width: 600px) {\n .grid { grid-template-columns: 1fr; }\n}','What is used to create breakpoint rules?',['@media','@import','@font-face'],0]]]]},
 javascript:{name:'JavaScript',icon:'⚡',desc:'Make web pages interactive.',sections:[['Basics',[['Introduction','JavaScript adds behavior to websites, such as responding to clicks, changing content, and checking forms.','document.querySelector("h1").textContent = "Hello!";','What does JavaScript mainly add to websites?',['Interactivity','Database tables','Image formats'],0],['Variables','Use let for values that may change and const for values that should not be reassigned.','const name = "ECOCODE";\nlet score = 10;\nscore += 5;\nconsole.log(name, score);','Which keyword declares a reassignable variable?',['const','let','style'],1],['Functions','Functions are reusable blocks of code. They can accept parameters and return results.','function greet(name) {\n return "Hello, " + name;\n}\nconsole.log(greet("student"));','Which keyword defines a function?',['function','className','returning'],0],['Conditions','An if statement runs code only when a condition is true. Use else for the alternative.','const score = 80;\nif (score >= 60) {\n console.log("Passed");\n} else {\n console.log("Try again");\n}','Which keyword introduces an alternative branch?',['for','else','let'],1]]],['Web interaction',[['DOM','The Document Object Model lets JavaScript find and change HTML elements.','document.getElementById("message").textContent = "Updated!";','Which method finds an element by its ID?',['getElementById','fetchStyle','addClass'],0],['Events','Events are actions like clicks or keyboard input. Add event listeners to respond to them.','document.querySelector("button")\n .addEventListener("click", () => alert("Clicked!"));','Which event occurs when a button is pressed?',['load','click','submitOnly'],1],['Arrays','Arrays store ordered collections of values. Array indexes begin at zero.','const languages = ["HTML", "CSS", "JS"];\nconsole.log(languages[0]);','What is the first array index?',['1','-1','0'],2]]]]},
 python:{name:'Python',icon:'🐍',desc:'Learn beginner-friendly programming and logic.',sections:[['Basics',[['Introduction','Python is a general-purpose programming language often used for automation, data science, and web development.','print("Hello, ECOCODE!")','Which function displays text in Python?',['echo()','print()','show()'],1],['Variables','Variables store data. Python infers types from assigned values.','name = "ECOCODE"\nage = 3\nprint(name, age)','Which operator assigns a value?',['=','==','==='],0],['Input and Output','Use input() to read text from a user and print() to display output.','name = input("Your name: ")\nprint("Hello", name)','Which function reads user input?',['scan()','input()','readline()'],1],['Conditions','Python uses indentation to group blocks after if, elif, and else.','score = 75\nif score >= 60:\n    print("Passed")\nelse:\n    print("Try again")','What defines a Python code block?',['Curly braces','Indentation','Semicolons'],1]]],['Next steps',[['Loops','Use for to iterate over a sequence and while to repeat while a condition is true.','for number in range(1, 4):\n    print(number)','Which keyword iterates through a sequence?',['for','when','looping'],0],['Lists','A list stores multiple values and can be changed after creation.','fruits = ["apple", "pear"]\nfruits.append("banana")\nprint(fruits[0])','Which method adds an item to a list?',['push()','append()','insertEnd()'],1],['Functions','Define reusable functions with def. A function can return a value.','def square(number):\n    return number * number\nprint(square(5))','Which keyword defines a Python function?',['function','def','func'],1]]]]},
 cpp:{name:'C++',icon:'⚙️',desc:'Understand compiled programming and algorithms.',sections:[['Basics',[['Introduction','C++ is a compiled language used in systems software, games, and high-performance applications.','#include <iostream>\nint main() {\n std::cout << "Hello, ECOCODE!";\n return 0;\n}','Which function starts a typical C++ program?',['start()','main()','print()'],1],['Variables','C++ variables have explicit types, such as int, double, char, and string.','int age = 15;\ndouble price = 4.5;\nbool active = true;','Which type stores whole numbers?',['int','double','bool'],0],['Input and Output','Use std::cout for output and std::cin for keyboard input.','#include <iostream>\nint main() {\n int age;\n std::cin >> age;\n std::cout << age;\n}','Which object reads standard input?',['std::cin','std::cout','std::endl'],0],['If and Else','Use if and else to make decisions based on conditions.','int score = 80;\nif (score >= 60) {\n std::cout << "Passed";\n} else {\n std::cout << "Failed";\n}','Which operator compares two values for equality?',['=','==','!='],1]]],['Next steps',[['Loops','Use for and while loops to repeat instructions.','for (int i = 1; i <= 5; i++) {\n std::cout << i << " ";\n}','Which loop commonly uses initialization, condition, and update?',['for','if','switch'],0],['Functions','Functions group reusable code and can return a value.','int add(int a, int b) {\n return a + b;\n}','Which keyword sends a result back?',['send','return','output'],1]]]]},
 sql:{name:'SQL',icon:'🗄️',desc:'Query, filter, and organize database records.',sections:[['Query basics',[['Introduction','SQL is a language for working with relational databases. It can retrieve, insert, update, and delete data.','SELECT * FROM students;','Which statement retrieves data?',['SELECT','DELETE','DROP'],0],['SELECT','Use SELECT to choose the columns you want to see from a table.','SELECT name, grade FROM students;','Which symbol means all columns?',['#','*','&'],1],['WHERE','The WHERE clause filters rows that match a condition.','SELECT * FROM students\nWHERE grade >= 90;','Which clause filters rows?',['ORDER BY','WHERE','FROM'],1],['ORDER BY','ORDER BY sorts results ascending (ASC) or descending (DESC).','SELECT name, grade FROM students\nORDER BY grade DESC;','Which keyword sorts highest first?',['ASC','DESC','HIGH'],1]]],['Working with data',[['INSERT','INSERT INTO adds a new row to a table.','INSERT INTO students (name, grade)\nVALUES (\'Sara\', 95);','Which statement adds a row?',['INSERT INTO','SELECT','ORDER BY'],0],['UPDATE','UPDATE changes existing records. Always use an appropriate WHERE clause to avoid changing every row.','UPDATE students\nSET grade = 98\nWHERE id = 1;','What limits which rows are updated?',['WHERE','VALUES','ASC'],0],['COUNT','COUNT is an aggregate function that counts rows or non-null values.','SELECT COUNT(*) FROM students;','Which function counts records?',['SUM','COUNT','SORT'],1]]]]}
};

// Additional ECOCODE starter courses. Each includes introductory lessons and quizzes.
const extraCourseCatalog = [["java", "Java", "☕", "Object-oriented apps and backend services.", "System.out.println(\"Hello, ECOCODE!\");", "Java programs typically start execution in the main method.", "main", "main", "class", "print"], ["csharp", "C#", "🟣", "Build .NET applications and games.", "Console.WriteLine(\"Hello, ECOCODE!\");", "C# is used with .NET for applications, APIs and games.", "Console.WriteLine", "Console.WriteLine", "print", "echo"], ["typescript", "TypeScript", "🔷", "Add types to JavaScript projects.", "let score: number = 95;\nconsole.log(score);", "TypeScript checks types before compiling to JavaScript.", "number", "number", "digit", "integer"], ["php", "PHP", "🐘", "Create server-side web applications.", "<?php\necho \"Hello, ECOCODE!\";", "PHP commonly runs on the server to generate web content.", "echo", "echo", "printline", "console"], ["ruby", "Ruby", "💎", "Write expressive programs and web apps.", "puts \"Hello, ECOCODE!\"", "Ruby is known for readable syntax and is used with Rails.", "puts", "puts", "echo", "printf"], ["go", "Go", "🐹", "Learn simple, efficient backend programming.", "package main\nimport \"fmt\"\nfunc main() { fmt.Println(\"Hello, ECOCODE!\") }", "Go uses packages and functions; main is the entry point for executable programs.", "package", "package", "module", "namespace"], ["rust", "Rust", "🦀", "Explore safe systems programming.", "fn main() { println!(\"Hello, ECOCODE!\"); }", "Rust emphasizes memory safety without a garbage collector.", "fn", "fn", "def", "function"], ["swift", "Swift", "🍎", "Create apps for Apple platforms.", "print(\"Hello, ECOCODE!\")", "Swift is used for iOS, macOS and other Apple-platform apps.", "let", "let", "const", "define"], ["kotlin", "Kotlin", "🟪", "Build modern Android and server apps.", "fun main() { println(\"Hello, ECOCODE!\") }", "Kotlin is a modern language widely used for Android development.", "fun", "fun", "def", "proc"], ["dart", "Dart", "🎯", "Build cross-platform Flutter apps.", "void main() { print(\"Hello, ECOCODE!\"); }", "Dart is used by Flutter to build cross-platform user interfaces.", "main", "main", "start", "run"], ["r", "R", "📊", "Analyze and visualize data.", "numbers <- c(2, 4, 6)\nmean(numbers)", "R is a language for statistics, data analysis and visualization.", "mean", "mean", "avg", "median"], ["bash", "Bash", "⌨️", "Automate command-line tasks.", "echo \"Hello, ECOCODE!\"", "Bash is a shell language used to automate terminal commands.", "echo", "echo", "print", "write"], ["git", "Git", "🌿", "Track code changes and collaborate.", "git status\ngit add .\ngit commit -m \"First commit\"", "Git records snapshots of files so you can review and restore changes.", "git status", "git status", "git run", "git start"], ["react", "React", "⚛️", "Build reusable UI components.", "function Welcome() { return <h1>Hello, ECOCODE!</h1>; }", "React is a JavaScript UI library built around components.", "component", "component", "database", "terminal"], ["nodejs", "Node.js", "🟢", "Run JavaScript outside the browser.", "console.log(\"Hello from Node.js!\");", "Node.js runs JavaScript on servers and in command-line tools.", "JavaScript", "JavaScript", "Python", "SQL"], ["json", "JSON", "🧩", "Structure data for web APIs.", "{\"course\": \"ECOCODE\", \"level\": \"beginner\"}", "JSON is a text format for exchanging structured data.", "key", "key", "tag", "selector"], ["mongodb", "MongoDB", "🍃", "Work with document databases.", "db.students.find({ grade: { $gte: 90 } })", "MongoDB stores flexible document-shaped records.", "find", "find", "select", "queryAll"], ["bootstrap", "Bootstrap", "🅱️", "Build responsive layouts quickly.", "<button class=\"btn btn-primary\">Start</button>", "Bootstrap provides ready-made CSS classes and components.", "btn", "btn", "button-primary", "classButton"], ["tailwind", "Tailwind CSS", "🌬️", "Style interfaces with utility classes.", "<div class=\"p-4 rounded-lg bg-teal-100\">Hello!</div>", "Tailwind CSS uses small utility classes to compose designs.", "p-4", "p-4", "padding:4", "pad4"], ["docker", "Docker", "🐳", "Package applications in containers.", "docker build -t ecocode .\ndocker run ecocode", "Docker packages apps with their dependencies in containers.", "docker run", "docker run", "docker open", "docker startapp"], ["linux", "Linux", "🐧", "Learn essential terminal commands.", "pwd\nls -la\nmkdir projects", "Linux command-line tools help navigate and manage files.", "pwd", "pwd", "cd..", "ls -pwd"], ["pandas", "Pandas", "🐼", "Work with tabular Python data.", "import pandas as pd\ndf = pd.DataFrame({\"score\": [90, 95]})\nprint(df.mean())", "Pandas DataFrames store and analyze table-like data.", "DataFrame", "DataFrame", "TableRow", "Sheet"], ["vue", "Vue", "💚", "Build reactive web interfaces.", "<script setup>\nconst title = \"ECOCODE\"\n</script>\n<template><h1>{{ title }}</h1></template>", "Vue is a JavaScript framework for building user interfaces.", "template", "template", "database", "terminal"], ["postgresql", "PostgreSQL", "🐚", "Explore relational databases.", "SELECT name FROM students WHERE score > 80;", "PostgreSQL is an open-source relational database using SQL.", "SELECT", "SELECT", "FIND", "PICK"]];

function positionedQuiz(answers, correct, position) {
  const options = [...answers];
  options.splice(position, 0, correct);
  return [options, position];
}

extraCourseCatalog.forEach(([id, name, icon, desc, example, explanation, , correct, wrong1, wrong2], index) => {
  const sections = [["Start here", [
    ["Introduction", explanation, example, `Which term is associated with ${name}?`,
      ...positionedQuiz([wrong1, wrong2], correct, index % 3)],
    ["Hello World", `A first ${name} example helps you explore its syntax. Read the sample carefully and identify its main parts.`, example,
      `Why is it useful to start with a small first ${name} example?`,
      ...positionedQuiz(
        ["It teaches every feature at once.", "It proves a larger project will work without testing."],
        "It lets you check your setup and focus on basic syntax.", (index + 1) % 3
      )],
    ["Practice", `Try changing the values in the example. Make one small change at a time, then check the result using an appropriate ${name} environment.`, example,
      "What is a good first practice habit?",
      ...positionedQuiz(["Change everything at once", "Copy without reading"], "Change one thing and test", (index + 2) % 3)]
  ]]];
  courses[id] = { name, icon, desc, sections };
});

const translations = {
  en: {
    skip: "Skip to content", brandHome: "ECOCODE home", mainMenu: "Toggle main menu", mainNavigation: "Main navigation",
    home: "Home", courses: "Courses", playground: "Playground", about: "About", coach: "Code Coach",
    searchPlaceholder: "Search lessons...", searchLabel: "Search lessons", interfaceLanguage: "Interface language", shortcuts: "Course shortcuts",
    heroEyebrow: "THE CREATIVE CODING ACADEMY", heroTitle: "Code your ideas.", heroAccent: "Create anything.",
    heroDescription: "Discover 30 coding technologies with guided lessons, interactive quizzes, a live playground and your own learning journey.",
    explore: "Explore courses", tryPlayground: "Try the playground", askCoach: "Ask Code Coach", lessons: "Lessons", free: "Free", forever: "Forever",
    demoGreeting: "Hello, developer!", demoWelcome: "Welcome to ECOCODE.", demoButton: "Start learning",
    codeOutput: "🌱 Your coding journey starts here.", floatingBadge: "✦ Learn • Build • Create",
    choosePath: "CHOOSE YOUR PATH", courseHeading: "Explore our courses",
    courseIntro: "Explore web development, software engineering, data, mobile apps and developer tools. Start anywhere.",
    filterLabel: "Find your next skill", filterPlaceholder: "Search 30 technologies...", filterAria: "Filter courses",
    coursesShown: "{count} courses shown", courseMeta: "{count} lessons · Beginner friendly", startCourse: "Start {name} →",
    learnDoing: "LEARN BY DOING", howHeading: "How ECOCODE works",
    readTitle: "Read simple lessons", readDescription: "Clear explanations, examples, and real-world tips.",
    practiceTitle: "Practice coding", practiceDescription: "Experiment with code and preview HTML, CSS and JavaScript.",
    quizTitle: "Test your knowledge", quizDescription: "Take short quizzes and track completed lessons.",
    mission: "OUR MISSION", missionTitle: "Programming education for everyone.",
    missionDescription: "ECOCODE is a free learning project built to help students, teachers, and curious beginners learn programming through practice. Start small, stay curious, and keep building.",
    startToday: "Start learning today", footerSlogan: "Learn. Practice. Create.", footerEducation: "Free programming education",
    footerCourses: "Course pages:",
    allLessons: "All lessons", closeLessons: "Close lessons menu", console: "Console",
    searchHeading: "Search results", emptySearch: "Enter a lesson topic to search.", searchCount: "{count} result(s) for “{term}”",
    noResults: "No lessons found. Try a different keyword."
  },
  ru: {
    skip: "Перейти к содержанию", brandHome: "Главная ECOCODE", mainMenu: "Открыть или закрыть главное меню", mainNavigation: "Главная навигация",
    home: "Главная", courses: "Курсы", playground: "Песочница", about: "О проекте", coach: "Помощник по коду",
    searchPlaceholder: "Поиск уроков...", searchLabel: "Поиск уроков", interfaceLanguage: "Язык интерфейса", shortcuts: "Быстрый переход к курсам",
    heroEyebrow: "АКАДЕМИЯ ТВОРЧЕСКОГО ПРОГРАММИРОВАНИЯ", heroTitle: "Воплощайте идеи в коде.", heroAccent: "Создавайте что угодно.",
    heroDescription: "Изучайте 30 технологий программирования с пошаговыми уроками, интерактивными тестами и редактором кода. Учитесь в своём темпе.",
    explore: "Посмотреть курсы", tryPlayground: "Открыть песочницу", askCoach: "Спросить помощника", lessons: "Уроков", free: "Бесплатно", forever: "Навсегда",
    demoGreeting: "Привет, разработчик!", demoWelcome: "Добро пожаловать в ECOCODE.", demoButton: "Начать обучение",
    codeOutput: "🌱 Ваше знакомство с программированием начинается здесь.", floatingBadge: "✦ Учитесь • Практикуйтесь • Создавайте",
    choosePath: "ВЫБЕРИТЕ НАПРАВЛЕНИЕ", courseHeading: "Наши курсы",
    courseIntro: "Изучайте веб-разработку, создание программ, работу с данными, мобильные приложения и инструменты разработчика. Начните с любой темы.",
    filterLabel: "Найдите нужную тему", filterPlaceholder: "Поиск по 30 технологиям...", filterAria: "Фильтр курсов",
    coursesShown: "Показано курсов: {count}", courseMeta: "{count} {unit} · Для начинающих", startCourse: "Начать курс {name} →",
    learnDoing: "УЧИТЕСЬ НА ПРАКТИКЕ", howHeading: "Как устроен ECOCODE",
    readTitle: "Читайте простые уроки", readDescription: "Понятные объяснения, примеры и практические советы.",
    practiceTitle: "Пишите код", practiceDescription: "Экспериментируйте с HTML, CSS и JavaScript и сразу смотрите результат.",
    quizTitle: "Проверяйте знания", quizDescription: "Проходите короткие тесты и отмечайте пройденные уроки.",
    mission: "НАША МИССИЯ", missionTitle: "Программирование доступно каждому.",
    missionDescription: "ECOCODE — бесплатный проект для школьников, преподавателей и всех, кто хочет научиться программировать на практике. Начинайте с простого, задавайте вопросы и создавайте свои проекты.",
    startToday: "Начать обучение", footerSlogan: "Учитесь. Практикуйтесь. Создавайте.", footerEducation: "Бесплатное обучение программированию",
    footerCourses: "Страницы курсов:",
    allLessons: "Все уроки", closeLessons: "Закрыть список уроков", console: "Консоль",
    searchHeading: "Результаты поиска", emptySearch: "Введите тему урока для поиска.", searchCount: "Результатов по запросу «{term}»: {count}",
    noResults: "Уроки не найдены. Попробуйте другое слово."
  },
  tg: {
    skip: "Гузаштан ба муҳтаво", brandHome: "Саҳифаи асосии ECOCODE", mainMenu: "Кушодан ё бастани менюи асосӣ", mainNavigation: "Менюи асосӣ",
    home: "Асосӣ", courses: "Курсҳо", playground: "Машқгоҳ", about: "Дар бораи лоиҳа", coach: "Ёвари коднависӣ",
    searchPlaceholder: "Ҷустуҷӯи дарсҳо...", searchLabel: "Ҷустуҷӯи дарсҳо", interfaceLanguage: "Забони интерфейс", shortcuts: "Гузариши зуд ба курсҳо",
    heroEyebrow: "АКАДЕМИЯИ БАРНОМАСОЗИИ ЭҶОДӢ", heroTitle: "Ғояҳои худро бо код амалӣ кунед.", heroAccent: "Ҳар чизе хоҳед, созед.",
    heroDescription: "Бо дарсҳои қадам ба қадам, санҷишҳои интерактивӣ ва машқгоҳи коднависӣ 30 технологияро омӯзед. Бо суръати худ пеш равед.",
    explore: "Дидани курсҳо", tryPlayground: "Кушодани машқгоҳ", askCoach: "Аз ёвар пурсед", lessons: "Дарс", free: "Ройгон", forever: "Ҳамеша",
    demoGreeting: "Салом, барномасоз!", demoWelcome: "Хуш омадед ба ECOCODE.", demoButton: "Оғози омӯзиш",
    codeOutput: "🌱 Роҳи шумо ба барномасозӣ аз ҳамин ҷо оғоз мешавад.", floatingBadge: "✦ Омӯзед • Машқ кунед • Эҷод кунед",
    choosePath: "САМТИ ХУДРО ИНТИХОБ КУНЕД", courseHeading: "Курсҳои мо",
    courseIntro: "Сохтани сомонаҳо ва барномаҳо, кор бо додаҳо, барномаҳои мобилӣ ва абзорҳои барномасозиро омӯзед. Аз мавзӯи дилхоҳ оғоз кунед.",
    filterLabel: "Мавзӯи дилхоҳро ёбед", filterPlaceholder: "Ҷустуҷӯ дар 30 технология...", filterAria: "Филтри курсҳо",
    coursesShown: "{count} курс нишон дода шуд", courseMeta: "{count} дарс · Барои навомӯзон", startCourse: "Оғози курси {name} →",
    learnDoing: "БО МАШҚ ОМӮЗЕД", howHeading: "ECOCODE чӣ гуна кор мекунад",
    readTitle: "Дарсҳои сода хонед", readDescription: "Шарҳҳои фаҳмо, намунаҳо ва маслиҳатҳои амалӣ.",
    practiceTitle: "Коднависиро машқ кунед", practiceDescription: "HTML, CSS ва JavaScript-ро санҷед ва натиҷаро фавран бинед.",
    quizTitle: "Дониши худро бисанҷед", quizDescription: "Аз санҷишҳои кӯтоҳ гузаред ва дарсҳои анҷомдодаро қайд кунед.",
    mission: "ҲАДАФИ МО", missionTitle: "Омӯзиши барномасозӣ барои ҳама.",
    missionDescription: "ECOCODE лоиҳаи ройгон барои хонандагон, омӯзгорон ва навомӯзон аст. Барномасозиро бо машқ омӯзед. Аз кори сода сар кунед, савол диҳед ва лоиҳаҳои худро созед.",
    startToday: "Имрӯз омӯзишро оғоз кунед", footerSlogan: "Омӯзед. Машқ кунед. Эҷод кунед.", footerEducation: "Омӯзиши ройгони барномасозӣ",
    footerCourses: "Саҳифаҳои курсҳо:",
    allLessons: "Ҳамаи дарсҳо", closeLessons: "Бастани рӯйхати дарсҳо", console: "Консол",
    searchHeading: "Натиҷаҳои ҷустуҷӯ", emptySearch: "Барои ҷустуҷӯ мавзӯи дарсро ворид кунед.", searchCount: "Барои «{term}» {count} натиҷа ёфт шуд",
    noResults: "Дарс ёфт нашуд. Калимаи дигарро санҷед."
  }
};

const courseDescriptions = {
  html: ["Создавайте структуру веб-страниц.", "Сохтори саҳифаҳои вебро созед."],
  css: ["Оформляйте сайты с помощью макетов, цветов и эффектов.", "Сомонаҳоро бо тарҳ, ранг ва эффектҳо оро диҳед."],
  javascript: ["Делайте веб-страницы интерактивными.", "Саҳифаҳои вебро интерактивӣ кунед."],
  python: ["Освойте программирование и логику с нуля.", "Асосҳои барномасозӣ ва мантиқро омӯзед."],
  cpp: ["Разберитесь в компилируемых программах и алгоритмах.", "Барномаҳои компилятсияшаванда ва алгоритмҳоро омӯзед."],
  sql: ["Запрашивайте, фильтруйте и упорядочивайте данные.", "Додаҳоро дархост, филтр ва мураттаб кунед."],
  java: ["Создавайте объектно-ориентированные приложения и серверные службы.", "Барномаҳои объектгаро ва хадамоти серверӣ созед."],
  csharp: ["Создавайте приложения и игры на .NET.", "Дар .NET барномаҳо ва бозиҳо созед."],
  typescript: ["Добавляйте типы в проекты на JavaScript.", "Ба лоиҳаҳои JavaScript навъҳои додаҳоро илова кунед."],
  php: ["Разрабатывайте серверную часть веб-приложений.", "Қисми серверии веббарномаҳоро созед."],
  ruby: ["Пишите выразительные программы и веб-приложения.", "Барномаҳо ва веббарномаҳои хонданбоб нависед."],
  go: ["Изучайте простое и эффективное программирование серверов.", "Барномасозии сода ва самараноки серверҳоро омӯзед."],
  rust: ["Изучайте безопасное системное программирование.", "Барномасозии бехатари системавиро омӯзед."],
  swift: ["Создавайте приложения для платформ Apple.", "Барои платформаҳои Apple барномаҳо созед."],
  kotlin: ["Создавайте современные Android- и серверные приложения.", "Барномаҳои муосири Android ва серверӣ созед."],
  dart: ["Создавайте кроссплатформенные приложения на Flutter.", "Бо Flutter барномаҳои бисёрплатформа созед."],
  r: ["Анализируйте и визуализируйте данные.", "Додаҳоро таҳлил ва ба таври аёнӣ нишон диҳед."],
  bash: ["Автоматизируйте задачи командной строки.", "Корҳои сатри фармонро худкор кунед."],
  git: ["Отслеживайте изменения кода и работайте вместе.", "Тағйироти кодро пайгирӣ кунед ва якҷо кор кунед."],
  react: ["Создавайте переиспользуемые компоненты интерфейса.", "Қисмҳои такроран истифодашавандаи интерфейсро созед."],
  nodejs: ["Запускайте JavaScript вне браузера.", "JavaScript-ро берун аз браузер иҷро кунед."],
  json: ["Структурируйте данные для веб-API.", "Додаҳоро барои веб-API сохторбандӣ кунед."],
  mongodb: ["Работайте с документными базами данных.", "Бо пойгоҳҳои додаҳои ҳуҷҷатӣ кор кунед."],
  bootstrap: ["Быстро создавайте адаптивные макеты.", "Тарҳҳои мутобиқшавандаро зуд созед."],
  tailwind: ["Оформляйте интерфейсы с помощью служебных классов.", "Интерфейсҳоро бо синфҳои ёрирасон оро диҳед."],
  docker: ["Упаковывайте приложения в контейнеры.", "Барномаҳоро дар контейнерҳо ҷойгир кунед."],
  linux: ["Изучайте основные команды терминала.", "Фармонҳои асосии терминалро омӯзед."],
  pandas: ["Работайте с табличными данными в Python.", "Бо додаҳои ҷадвалӣ дар Python кор кунед."],
  vue: ["Создавайте реактивные веб-интерфейсы.", "Веб-интерфейсҳои реактивӣ созед."],
  postgresql: ["Изучайте реляционные базы данных.", "Пойгоҳҳои додаҳои релятсиониро омӯзед."]
};

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const esc = value => String(value).replace(/[&<>"']/g, character => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[character]);
const lessons = Object.fromEntries(Object.entries(courses).map(([id, course]) => [
  id, course.sections.flatMap(([section, items]) => items.map(([title, body, code, question, answers, correct]) => (
    { section, title, body, code, question, answers, correct }
  )))
]));

function readStorage(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}

function readObject(key) {
  try {
    const value = JSON.parse(readStorage(key));
    return value && typeof value === "object" && !Array.isArray(value) ? value : {};
  } catch { return {}; }
}

const progress = readObject("ecocode-progress");
const savedLanguage = readStorage("ecocode-language");
let language = Object.hasOwn(translations, savedLanguage) ? savedLanguage : "en";
let activeSearchTerm = null;
const russianPlurals = new Intl.PluralRules("ru");

function t(key, values = {}) {
  return (translations[language][key] ?? translations.en[key]).replace(/\{(\w+)\}/g, (match, name) => values[name] ?? match);
}

function translatedDescription(id) {
  if (language === "en") return courses[id].desc;
  return courseDescriptions[id]?.[language === "ru" ? 0 : 1] ?? courses[id].desc;
}

function applyTranslations() {
  document.documentElement.lang = language;
  $$("[data-i18n]").forEach(element => {
    const { i18n, i18nCount: count, i18nCourse } = element.dataset;
    const unit = { one: "урок", few: "урока", many: "уроков" }[russianPlurals.select(Number(count))];
    const value = i18n === "courseDescription"
      ? translatedDescription(i18nCourse)
      : t(i18n, { count, unit, name: courses[i18nCourse]?.name });
    if (element.textContent !== value) element.textContent = value;
  });
  for (const [attribute, name] of [["data-i18n-placeholder", "placeholder"], ["data-i18n-aria-label", "aria-label"]]) {
    $$("[" + attribute + "]").forEach(element => element.setAttribute(name, t(element.getAttribute(attribute))));
  }
  if (!$("#globalSearchHint").hidden) showSearchHint();
}

function filterCatalog() {
  const query = $("#catalogFilter").value.trim().toLowerCase();
  let count = 0;
  $$("#courseGrid .course-card").forEach(card => {
    const id = card.dataset.courseId;
    const course = courses[id];
    const match = [id, course.name, course.desc, translatedDescription(id)]
      .some(value => value.toLowerCase().includes(query));
    card.hidden = !match;
    if (match) count++;
  });
  const countLabel = $("#catalogCount");
  countLabel.dataset.i18nCount = count;
  countLabel.textContent = t("coursesShown", { count });
}

$("#courseStrip").innerHTML = Object.entries(courses).map(([id, course]) => (
  `<a href="#course/${id}/0" data-course-id="${id}">${esc(course.name)}</a>`
)).join("");
$("#courseGrid").innerHTML = Object.entries(courses).map(([id, course]) => (
  `<article class="course-card" data-course-id="${id}">
    <div class="course-icon" aria-hidden="true">${esc(course.icon)}</div>
    <h3>${esc(course.name)}</h3>
    <p data-i18n="courseDescription" data-i18n-course="${id}">${esc(course.desc)}</p>
    <div class="course-meta" data-i18n="courseMeta" data-i18n-count="${lessons[id].length}"></div>
    <a class="btn primary" href="#course/${id}/0" data-i18n="startCourse" data-i18n-course="${id}"></a>
  </article>`
)).join("");

function setMainMenu(open) {
  $("#mainNav").classList.toggle("open", open);
  $("#menuBtn").setAttribute("aria-expanded", String(open));
}

function setSidebar(open) {
  $("#sidebar").classList.toggle("open", open);
  $("#openSidebar").setAttribute("aria-expanded", String(open));
}

function updateCurrentCourse(id) {
  $$("#courseStrip a").forEach(link => {
    const active = link.dataset.courseId === id;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

function showView(selector) {
  $$(".view").forEach(view => view.classList.toggle("hidden", "#" + view.id !== selector));
  window.scrollTo({ top: 0, behavior: "instant" });
}

function route() {
  const activeElement = document.activeElement;
  const focusWasInMenu = $("#mainNav.open")?.contains(activeElement) || $("#sidebar.open")?.contains(activeElement);
  setMainMenu(false);
  setSidebar(false);
  $("#globalSearchHint").hidden = true;
  activeSearchTerm = null;

  let hash;
  try {
    hash = decodeURIComponent(location.hash.slice(1)) || "home";
  } catch {
    history.replaceState(history.state, "", "#home");
    hash = "home";
  }

  const [, courseId, lessonNumber] = hash.split("/");
  const isLesson = hash.startsWith("course/") && Object.hasOwn(lessons, courseId);
  updateCurrentCourse(isLesson ? courseId : null);

  if (isLesson) {
    const number = Math.trunc(Number(lessonNumber) || 0);
    renderLesson(courseId, Math.min(Math.max(number, 0), lessons[courseId].length - 1));
    showView("#lessonView");
  } else if (hash === "playground") {
    showView("#playgroundView");
    runCode();
  } else if (hash === "tutor") {
    showView("#tutorView");
  } else if (hash.startsWith("search/")) {
    activeSearchTerm = hash.slice(7);
    showView("#searchView");
    renderSearch(activeSearchTerm);
  } else {
    if (hash.startsWith("course/")) {
      history.replaceState(history.state, "", "#courses");
      hash = "courses";
    }
    showView("#homeView");
    if (hash === "courses" || hash === "about") {
      const section = document.getElementById(hash);
      const top = window.scrollY + section.getBoundingClientRect().top - $(".topbar").offsetHeight;
      window.scrollTo({ top, behavior: "auto" });
    }
  }

  if (focusWasInMenu) $("#main").focus({ preventScroll: true });
}

function updateLessonProgress(id, index) {
  const ls = lessons[id];
  const done = ls.filter((_, number) => progress[`${id}:${number}`]).length;
  $("#progressBar").style.width = `${Math.round(done / ls.length * 100)}%`;
  $("#progressLabel").textContent = `${done} of ${ls.length} lessons complete`;

  $$("#lessonLinks a").forEach((link, number) => link.classList.toggle("done", Boolean(progress[`${id}:${number}`])));
  const completed = Boolean(progress[`${id}:${index}`]);
  const button = $("#completeLesson");
  button.setAttribute("aria-pressed", String(completed));
  button.textContent = completed ? "Completed ✓ (click to undo)" : "Mark as complete ✓";
}

const buttonTimers = new WeakMap();
function temporaryButtonText(button, text, original, duration = 2000) {
  clearTimeout(buttonTimers.get(button));
  button.textContent = text;
  buttonTimers.set(button, setTimeout(() => { button.textContent = original; }, duration));
}

function renderLesson(id, index) {
  const course = courses[id];
  const ls = lessons[id];
  const lesson = ls[index];
  $("#sidebarTitle").textContent = course.name + " Tutorial";
  $("#breadcrumbs").textContent = `Courses / ${course.name} / ${lesson.title}`;

  let lastSection = "";
  $("#lessonLinks").innerHTML = ls.map((item, number) => {
    const section = item.section !== lastSection ? `<div class="sidebar-group">${esc(item.section)}</div>` : "";
    lastSection = item.section;
    const current = number === index ? ' class="lesson-link active" aria-current="page"' : ' class="lesson-link"';
    return `${section}<a${current} href="#course/${id}/${number}">${esc(item.title)}</a>`;
  }).join("");

  $("#lessonContent").innerHTML = `<h1>${esc(course.name)} ${esc(lesson.title)}</h1>
    <p>${esc(lesson.body)}</p>
    <h2>Example</h2><p>Study this example and try changing it yourself.</p>
    <div class="example"><h3>Code example</h3><pre><code>${esc(lesson.code)}</code></pre>
      <div class="example-actions">
        <button class="btn subtle" type="button" id="copyExample">Copy code</button>
        ${["html", "css", "javascript"].includes(id) ? '<button class="btn primary" type="button" id="tryExample">Try it yourself →</button>' : ""}
      </div>
    </div>
    <div class="tip"><strong>Practice tip:</strong> Type the example yourself instead of only copying it. Small changes help you understand the code.</div>
    <div class="quiz"><h3>🧠 Quick quiz</h3><p>${esc(lesson.question)}</p>
      <div id="quizOptions">${lesson.answers.map((answer, number) => `<label><input type="radio" name="quiz" value="${number}"> ${esc(answer)}</label>`).join("")}</div>
      <button class="btn primary" type="button" id="checkQuiz">Check answer</button>
      <div class="quiz-result" id="quizResult" role="status"></div>
    </div>`;

  const copy = $("#copyExample");
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(lesson.code);
      temporaryButtonText(copy, "Copied ✓", "Copy code");
    } catch {
      temporaryButtonText(copy, "Select and copy the code", "Copy code");
    }
  };
  const tryButton = $("#tryExample");
  if (tryButton) tryButton.onclick = () => tryExample(id, lesson.code);

  $("#checkQuiz").onclick = () => {
    const choice = $('input[name="quiz"]:checked');
    const correct = choice && Number(choice.value) === lesson.correct;
    const result = $("#quizResult");
    result.textContent = !choice ? "Choose an answer first." : correct
      ? "Correct! Great work 🎉" : `Not quite. The correct answer is: ${lesson.answers[lesson.correct]}`;
    result.style.color = correct ? "#087f70" : "#b34a3c";
  };

  $("#completeLesson").onclick = () => {
    const key = `${id}:${index}`;
    if (progress[key]) delete progress[key];
    else progress[key] = true;
    try { localStorage.setItem("ecocode-progress", JSON.stringify(progress)); } catch {}
    updateLessonProgress(id, index);
  };
  updateLessonProgress(id, index);

  $("#prevLesson").disabled = index === 0;
  $("#nextLesson").disabled = index === ls.length - 1;
  $("#prevLesson").onclick = () => location.hash = `course/${id}/${index - 1}`;
  $("#nextLesson").onclick = () => location.hash = `course/${id}/${index + 1}`;
  $("#lessonSearch").value = "";
}

$("#lessonSearch").addEventListener("input", event => {
  const query = event.target.value.toLowerCase().trim();
  $$("#lessonLinks a").forEach(link => { link.hidden = !link.textContent.toLowerCase().includes(query); });
});

$("#menuBtn").onclick = () => setMainMenu(!$("#mainNav").classList.contains("open"));
$("#openSidebar").onclick = () => {
  setSidebar(true);
  $("#closeSidebar").focus();
};
$("#closeSidebar").onclick = () => {
  setSidebar(false);
  $("#openSidebar").focus();
};
document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  if ($("#sidebar").classList.contains("open")) $("#closeSidebar").click();
  else if ($("#mainNav").classList.contains("open")) {
    setMainMenu(false);
    $("#menuBtn").focus();
  }
});

$(".skip").addEventListener("click", event => {
  event.preventDefault();
  $("#main").focus({ preventScroll: true });
});
document.addEventListener("click", event => {
  if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const link = event.target.closest('a[href^="#"]');
  if (link && link.hash === location.hash) {
    event.preventDefault();
    route();
  }
});

function renderSearch(term) {
  const query = term.trim().toLowerCase();
  $("#searchResults").replaceChildren();
  if (!query) {
    $("#searchSummary").textContent = t("emptySearch");
    return;
  }

  const matches = Object.entries(lessons).flatMap(([id, ls]) => ls.map((lesson, index) => ({ id, index, lesson })))
    .filter(({ id, lesson }) => [id, courses[id].name, lesson.title, lesson.body]
      .some(value => value.toLowerCase().includes(query)));

  $("#searchSummary").textContent = t("searchCount", { count: matches.length, term });
  $("#searchResults").innerHTML = matches.length ? matches.map(({ id, index, lesson }) => {
    const snippet = lesson.body.length > 130 ? lesson.body.slice(0, 130).trimEnd() + "…" : lesson.body;
    return `<a class="search-item" href="#course/${id}/${index}">
      <strong>${esc(courses[id].name)} — ${esc(lesson.title)}</strong><small>${esc(snippet)}</small>
    </a>`;
  }).join("") : `<p>${esc(t("noResults"))}</p>`;
}

function showSearchHint() {
  const hint = $("#globalSearchHint");
  hint.hidden = false;
  hint.textContent = t("emptySearch");
}

$("#globalSearch").addEventListener("input", () => { $("#globalSearchHint").hidden = true; });
$("#globalSearch").addEventListener("keydown", event => {
  if (event.key !== "Enter" || event.isComposing) return;
  const term = event.target.value.trim();
  if (!term) {
    showSearchHint();
    return;
  }
  const hash = "#search/" + encodeURIComponent(term);
  if (location.hash === hash) route();
  else location.hash = hash;
});

$("#language").value = language;
$("#language").addEventListener("change", event => {
  language = event.target.value;
  try { localStorage.setItem("ecocode-language", language); } catch {}
  applyTranslations();
  filterCatalog();
  if (activeSearchTerm !== null) renderSearch(activeSearchTerm);
});
$("#catalogFilter").addEventListener("input", filterCatalog);

const starter = {
  html: '<h1>Hello, ECOCODE! 👋</h1>\n<p>Change this text and press Run.</p>\n<button onclick="sayHello()">Click me</button>',
  css: 'body {\n  font-family: Arial, sans-serif;\n  padding: 24px;\n  background: #f0fbf8;\n}\nh1 { color: #087f70; }\nbutton { padding: 10px 16px; }',
  js: 'function sayHello() {\n  alert("Welcome to ECOCODE!");\n}'
};
const cssDemo = `<style>
  :where(body) { font-family: Arial, sans-serif; padding: 24px; }
  :where(.grid) { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
  :where(.card) { background: #e9f9f3; border-radius: 6px; }
</style>
<h1 id="title">CSS example</h1>
<div class="container">
  <article class="card">First card</article>
  <article class="card">Second card</article>
</div>
<div class="grid">
  <article class="card">One</article>
  <article class="card">Two</article>
  <article class="card">Three</article>
</div>`;
const javascriptDemo = '<h1>JavaScript example</h1>\n<p id="message">Ready to run.</p>\n<button type="button">Click me</button>';
const editors = { html: $("#htmlEditor"), css: $("#cssEditor"), js: $("#jsEditor") };

function readEditors() {
  return Object.fromEntries(Object.entries(editors).map(([key, editor]) => [key, editor.value]));
}

function writeEditors(code) {
  Object.entries(editors).forEach(([key, editor]) => { editor.value = code[key]; });
}

function tryExample(id, code) {
  const examples = {
    html: { html: code, css: starter.css, js: "" },
    css: { html: cssDemo, css: code, js: "" },
    javascript: { html: javascriptDemo, css: starter.css, js: code }
  };
  writeEditors(examples[id]);
  if (location.hash === "#playground") route();
  else location.hash = "playground";
}

// Preview output crosses the sandbox only as bounded text.
function capturePreviewOutput(runId) {
  let sent = 0;
  function stringify(value) {
    if (typeof value === "string") return value.slice(0, 2000);
    if (value instanceof Error) return (value.name + ": " + value.message).slice(0, 2000);
    try {
      const json = JSON.stringify(value);
      if (json !== undefined) return json.slice(0, 2000);
    } catch {}
    try { return String(value).slice(0, 2000); } catch { return "[value]"; }
  }
  function send(level, values) {
    if (sent++ >= 100) return;
    parent.postMessage({
      type: "ecocode-preview-output",
      runId,
      level,
      text: values.slice(0, 12).map(stringify).join(" ").slice(0, 2000)
    }, "*");
  }

  for (const level of ["log", "info", "warn", "error"]) {
    const original = console[level].bind(console);
    console[level] = (...values) => {
      original(...values);
      send(level, values);
    };
  }
  window.addEventListener("error", event => {
    if (event.message) {
      send("error", [event.message + (event.lineno ? " (line " + event.lineno + ")" : "")]);
    }
  });
  window.addEventListener("unhandledrejection", event => {
    send("error", ["Unhandled promise rejection:", event.reason]);
  });
}

const preview = $("#preview");
const consoleOutput = $("#previewConsole");
let previewRun = 0;

function buildDocument(previewScript = "") {
  const { html, css, js } = readEditors();
  return `<!doctype html>
<html lang="en"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
${previewScript}<style>${css.replace(/<\/style/gi, "<\\/style")}</style></head>
<body>${html}<script>${js.replace(/<\/script/gi, "<\\/script")}<\/script></body></html>`;
}

function runCode() {
  previewRun++;
  consoleOutput.replaceChildren();
  const bootstrap = `<script>(${capturePreviewOutput.toString()})(${previewRun});<\/script>`;
  preview.srcdoc = buildDocument(bootstrap);
}

window.addEventListener("message", event => {
  const data = event.data;
  if (event.source !== preview.contentWindow || event.origin !== "null" ||
      data?.type !== "ecocode-preview-output" || data.runId !== previewRun ||
      !["log", "info", "warn", "error"].includes(data.level) || typeof data.text !== "string" ||
      consoleOutput.children.length >= 100) return;

  const line = document.createElement("span");
  if (data.level === "error") line.className = "console-error";
  const prefix = { log: "", info: "", warn: "Warning: ", error: "Error: " }[data.level];
  line.textContent = prefix + data.text.slice(0, 2000) + "\n";
  consoleOutput.append(line);
  consoleOutput.scrollTop = consoleOutput.scrollHeight;
});

$("#runCode").onclick = runCode;
$("#resetCode").onclick = () => { writeEditors(starter); runCode(); };
$("#downloadCode").onclick = () => {
  const blob = new Blob([buildDocument()], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "ecocode-project.html";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
$("#saveCode").onclick = () => {
  try {
    localStorage.setItem("ecocode-code-lab", JSON.stringify(readEditors()));
    temporaryButtonText($("#saveCode"), "Saved ✓", "Save locally");
  } catch {
    alert("Browser storage is unavailable. Use Download HTML instead.");
  }
};
const savedCode = readObject("ecocode-code-lab");
writeEditors(Object.keys(editors).every(key => typeof savedCode[key] === "string") ? savedCode : starter);

// Code Coach runs offline using a fixed set of suggested answers.
const coachKnowledge = [
  { terms: ["error", "errors", "bug", "bugs", "debug", "debugging", "fix", "fixes", "fixing"], answer: "Debugging checklist:\n1. Read the exact error message.\n2. Check spelling and brackets.\n3. Open browser Developer Tools → Console.\n4. Test the smallest part of the code.\n5. Compare the result with what you expected.\n\nShare the exact error text for a more specific explanation." },
  { terms: ["quiz", "quizzes", "practice", "practices", "exercise", "exercises"], answer: "Practice challenge: Create an HTML page with one heading, two paragraphs, and a button. Use CSS to color the heading and JavaScript to show a message when the button is clicked. Test it in Code Lab." },
  { terms: ["flexbox", "flex"], answer: "CSS Flexbox arranges items in a row or column.\n\n.container { display: flex; gap: 16px; justify-content: center; }\n\nTry changing justify-content to space-between." },
  { terms: ["html", "heading", "headings", "paragraph", "paragraphs"], answer: "HTML gives a page its structure. Example:\n\n<h1>My first page</h1>\n<p>Hello from ECOCODE!</p>\n\nPaste this into the HTML Code Lab and press Run." },
  { terms: ["css", "style", "styles", "color", "colors"], answer: "CSS controls appearance. Example:\n\nh1 { color: teal; font-size: 36px; }\n\nPut this in the CSS Code Lab editor, then click Run." },
  { terms: ["javascript", "js", "function", "functions"], answer: 'JavaScript adds behavior. Example:\n\nfunction greet() { alert("Hello, ECOCODE!"); }\n\nCall greet() from a button click. Check the browser console for errors.' },
  { terms: ["python"], answer: 'Python is a beginner-friendly language. Example:\n\nname = "ECOCODE"\nprint("Hello", name)\n\nPython needs a Python interpreter; the current browser Code Lab runs only HTML, CSS and JavaScript.' },
  { terms: ["c++", "cpp"], answer: 'C++ is a compiled programming language. Example:\n\n#include <iostream>\nint main() { std::cout << "Hello ECOCODE!"; }\n\nCompile with a C++ compiler; this browser Code Lab cannot compile C++ yet.' },
  { terms: ["sql", "database", "databases"], answer: "SQL queries databases. Example:\n\nSELECT name FROM students WHERE score >= 80;\n\nThis reads names from rows meeting the condition. A SQL database engine is required to execute it." }
];

function coachAnswer(question) {
  const words = new Set(question.toLowerCase().match(/c\+\+(?![\p{L}\p{N}_])|[\p{L}\p{N}_]+/gu) ?? []);
  const topic = coachKnowledge.find(item => item.terms.some(word => words.has(word)));
  return topic?.answer ?? "I am an offline study helper with a limited set of topics. Try asking about HTML, CSS, JavaScript, Python, C++, SQL, flexbox, debugging, or practice exercises. A connected AI tutor is planned for a future version.";
}

const coachChat = $("#coachChat");
const coachWelcome = coachChat.firstElementChild.cloneNode(true);
function coachMessage(message, role) {
  const element = document.createElement("div");
  element.className = "coach-msg " + role;
  element.textContent = message;
  coachChat.append(element);
  coachChat.scrollTop = coachChat.scrollHeight;
}

$("#coachForm").addEventListener("submit", event => {
  event.preventDefault();
  const input = $("#coachInput");
  const question = input.value.trim();
  if (!question) return;
  coachMessage(question, "user");
  coachMessage(coachAnswer(question), "bot");
  input.value = "";
});
$("#clearCoach").onclick = () => {
  coachChat.replaceChildren(coachWelcome.cloneNode(true));
  coachChat.scrollTop = 0;
};

$("#year").textContent = new Date().getFullYear();
applyTranslations();
filterCatalog();
window.addEventListener("hashchange", route);
route();
