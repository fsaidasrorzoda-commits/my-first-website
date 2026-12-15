ECO.course('javascript', {
  name: 'JavaScript', icon: '⚡', run: 'web', full: true,
  desc: ['Make web pages interactive.', 'Делайте веб-страницы интерактивными.', 'Саҳифаҳои вебро интерактивӣ кунед.'],
  lessons: [
    {
      t: ['JavaScript Introduction', 'Введение в JavaScript', 'Муқаддима ба JavaScript'],
      b: [
        'JavaScript is the programming language of the web. HTML gives structure, CSS gives style, and JavaScript gives **behavior**: it can react to clicks, change text, check forms and much more.\n\nJavaScript code is written inside a `<script>` element or in a separate `.js` file. Click "Try it Yourself" and press the button in the result.',
        'JavaScript — язык программирования веба. HTML даёт структуру, CSS — оформление, а JavaScript — **поведение**: он реагирует на нажатия, меняет текст, проверяет формы и многое другое.\n\nКод JavaScript пишут внутри элемента `<script>` или в отдельном файле `.js`. Нажмите «Попробуйте сами» и нажмите кнопку в результате.',
        'JavaScript забони барномасозии веб аст. HTML сохтор, CSS ороиш ва JavaScript **рафтор** медиҳад: он ба пахшкунӣ ҷавоб медиҳад, матнро иваз мекунад, формаҳоро месанҷад ва ғайра.\n\nКоди JavaScript дар дохили элементи `<script>` ё дар файли алоҳидаи `.js` навишта мешавад. «Худатон санҷед»-ро пахш кунед ва тугмаро дар натиҷа пахш кунед.'
      ],
      code: '<h2 id="demo">Hello!</h2>\n<button onclick="changeText()">Click me</button>\n<script>\n  function changeText() {\n    document.getElementById("demo").innerHTML = "JavaScript changed this text!";\n  }\n</script>',
      q: [['What does JavaScript add to a web page?', 'Что JavaScript добавляет веб-странице?', 'JavaScript ба саҳифаи веб чӣ илова мекунад?'],
        [['Behavior', 'Поведение', 'Рафтор'], ['Structure', 'Структуру', 'Сохтор'], ['Fonts', 'Шрифты', 'Ҳарфҳо']], 0],
      x: [['Which element holds JavaScript code in HTML?', 'Какой элемент содержит код JavaScript в HTML?', 'Кадом элемент дар HTML коди JavaScript-ро дорад?'], '<___>\n  console.log("Hi");\n</script>', ['script']]
    },
    {
      t: ['JavaScript Output', 'Вывод в JavaScript', 'Хуруҷ дар JavaScript'],
      b: [
        'JavaScript can show data in different ways:\n\n`console.log()` writes to the console; programmers use it to test code. In our editor, the console is shown under the result. `element.innerHTML` changes the HTML inside an element. `document.write()` writes into the page, but it is only used for testing.',
        'JavaScript может выводить данные разными способами:\n\n`console.log()` пишет в консоль; программисты используют её для проверки кода. В нашем редакторе консоль показана под результатом. `element.innerHTML` меняет HTML внутри элемента. `document.write()` пишет прямо в страницу, но его используют только для проверки.',
        'JavaScript маълумотро бо роҳҳои гуногун нишон дода метавонад:\n\n`console.log()` ба консол менависад; барномасозон онро барои санҷиши код истифода мебаранд. Дар муҳаррири мо консол зери натиҷа нишон дода мешавад. `element.innerHTML` HTML-и дохили элементро иваз мекунад. `document.write()` бевосита ба саҳифа менависад, вале танҳо барои санҷиш истифода мешавад.'
      ],
      code: '<p id="result"></p>\n<script>\n  console.log("This goes to the console");\n  console.log(5 + 7);\n  document.getElementById("result").innerHTML = "5 + 7 = " + (5 + 7);\n</script>',
      q: [['Which method writes to the console?', 'Какой метод пишет в консоль?', 'Кадом усул ба консол менависад?'],
        ['console.log()', 'print()', 'console.write()'], 0],
      x: [['Print the word Hello to the console.', 'Выведите слово Hello в консоль.', 'Калимаи Hello-ро ба консол бароред.'], 'console.___("Hello");', ['log']]
    },
    {
      t: ['Variables', 'Переменные', 'Тағйирёбандаҳо'],
      b: [
        'Variables are containers for storing data. Use `let` for values that can change and `const` for values that should not change. (Old code also uses `var`.)\n\nVariable names can contain letters, digits, `_` and `$`, but cannot start with a digit. Names are case-sensitive: `age` and `Age` are different variables.',
        'Переменные — это контейнеры для хранения данных. Используйте `let` для значений, которые меняются, и `const` для значений, которые меняться не должны. (В старом коде встречается `var`.)\n\nИмена переменных могут содержать буквы, цифры, `_` и `$`, но не могут начинаться с цифры. Регистр важен: `age` и `Age` — разные переменные.',
        'Тағйирёбандаҳо контейнерҳо барои нигоҳ доштани маълумот мебошанд. Барои қиматҳое, ки тағйир меёбанд, `let` ва барои қиматҳое, ки набояд тағйир ёбанд, `const`-ро истифода баред. (Дар коди кӯҳна `var` низ дучор мешавад.)\n\nНоми тағйирёбанда метавонад ҳарфҳо, рақамҳо, `_` ва `$` дошта бошад, вале бо рақам оғоз шуда наметавонад. Ҳарфҳои калону хурд фарқ доранд: `age` ва `Age` тағйирёбандаҳои гуногунанд.'
      ],
      code: '<script>\n  const school = "Adolat";\n  let students = 25;\n  console.log(school, students);\n  students = students + 3;\n  console.log("Now there are " + students + " students");\n</script>',
      q: [['Which keyword makes a variable that should not change?', 'Какое ключевое слово создаёт переменную, которая не должна меняться?', 'Кадом калимаи калидӣ тағйирёбандаеро месозад, ки набояд тағйир ёбад?'],
        ['let', 'const', 'change'], 1],
      x: [['Create a variable that can change.', 'Создайте переменную, которая может меняться.', 'Тағйирёбандаеро созед, ки тағйир ёфта метавонад.'], '___ score = 10;', ['let', 'var']]
    },
    {
      t: ['Data Types', 'Типы данных', 'Навъҳои додаҳо'],
      b: [
        'JavaScript has several data types. A **string** is text in quotes: `"Hello"`. A **number** can be whole or decimal: `15`, `3.5`. A **boolean** is `true` or `false`. An **array** is a list: `[1, 2, 3]`. An **object** stores named values: `{name: "Ali", age: 12}`. `undefined` means a variable has no value yet.\n\nUse `typeof` to check the type of a value.',
        'В JavaScript несколько типов данных. **Строка** — текст в кавычках: `"Hello"`. **Число** бывает целым или дробным: `15`, `3.5`. **Логический тип** — `true` или `false`. **Массив** — список: `[1, 2, 3]`. **Объект** хранит именованные значения: `{name: "Ali", age: 12}`. `undefined` означает, что у переменной ещё нет значения.\n\nОператор `typeof` показывает тип значения.',
        'JavaScript якчанд навъи додаҳо дорад. **Сатр** матн дар нохунак аст: `"Hello"`. **Адад** бутун ё даҳӣ мешавад: `15`, `3.5`. **Мантиқӣ** `true` ё `false` аст. **Массив** рӯйхат аст: `[1, 2, 3]`. **Объект** қиматҳои номдорро нигоҳ медорад: `{name: "Ali", age: 12}`. `undefined` маънои онро дорад, ки тағйирёбанда ҳанӯз қимат надорад.\n\nБо `typeof` навъи қиматро санҷед.'
      ],
      code: '<script>\n  let name = "Madina";\n  let age = 12;\n  let isStudent = true;\n  let marks = [9, 10, 8];\n  console.log(typeof name);\n  console.log(typeof age);\n  console.log(typeof isStudent);\n  console.log(marks);\n</script>',
      q: [['What type is the value true?', 'Какой тип у значения true?', 'Қимати true кадом навъ аст?'],
        ['string', 'number', 'boolean'], 2],
      x: [['Check the type of x.', 'Проверьте тип x.', 'Навъи x-ро санҷед.'], 'console.log(___ x);', ['typeof']]
    },
    {
      t: ['Operators', 'Операторы', 'Амалгарҳо'],
      b: [
        'Arithmetic operators: `+` add, `-` subtract, `*` multiply, `/` divide, `%` remainder, `**` power, `++` add one.\n\nComparison operators return `true` or `false`: `===` equal (value and type), `!==` not equal, `>`, `<`, `>=`, `<=`. Logical operators: `&&` (and), `||` (or), `!` (not).\n\nThe `+` operator also joins strings: `"Hi " + "Ali"`.',
        'Арифметические операторы: `+` сложение, `-` вычитание, `*` умножение, `/` деление, `%` остаток, `**` степень, `++` увеличение на один.\n\nОператоры сравнения возвращают `true` или `false`: `===` равно (значение и тип), `!==` не равно, `>`, `<`, `>=`, `<=`. Логические операторы: `&&` (и), `||` (или), `!` (не).\n\nОператор `+` также соединяет строки: `"Hi " + "Ali"`.',
        'Амалгарҳои арифметикӣ: `+` ҷамъ, `-` тарҳ, `*` зарб, `/` тақсим, `%` бақия, `**` дараҷа, `++` як илова кардан.\n\nАмалгарҳои муқоиса `true` ё `false` бармегардонанд: `===` баробар (қимат ва навъ), `!==` нобаробар, `>`, `<`, `>=`, `<=`. Амалгарҳои мантиқӣ: `&&` (ва), `||` (ё), `!` (не).\n\nАмалгари `+` сатрҳоро низ мепайвандад: `"Hi " + "Ali"`.'
      ],
      code: '<script>\n  let a = 17;\n  let b = 5;\n  console.log(a + b);\n  console.log(a % b);\n  console.log(2 ** 3);\n  console.log(a > b && b > 1);\n  console.log("Hi " + "Ali");\n</script>',
      q: [['What is 17 % 5?', 'Чему равно 17 % 5?', '17 % 5 ба чанд баробар аст?'],
        ['3', '2', '3.4'], 1],
      x: [['Check that x equals 10 (value and type).', 'Проверьте, что x равно 10 (значение и тип).', 'Санҷед, ки x ба 10 баробар аст (қимат ва навъ).'], 'if (x ___ 10) { }', ['===']]
    },
    {
      t: ['Strings', 'Строки', 'Сатрҳо'],
      b: [
        'A string is text. Useful properties and methods: `length` (number of characters), `toUpperCase()`, `toLowerCase()`, `includes("word")`, `slice(start, end)` and `replace("old", "new")`.\n\nCharacters are counted from 0, so `text[0]` is the first character.',
        'Строка — это текст. Полезные свойства и методы: `length` (количество символов), `toUpperCase()`, `toLowerCase()`, `includes("word")`, `slice(start, end)` и `replace("old", "new")`.\n\nСимволы считаются с 0, поэтому `text[0]` — первый символ.',
        'Сатр матн аст. Хосиятҳо ва усулҳои фоиданок: `length` (шумораи аломатҳо), `toUpperCase()`, `toLowerCase()`, `includes("word")`, `slice(start, end)` ва `replace("old", "new")`.\n\nАломатҳо аз 0 шумурда мешаванд, бинобар ин `text[0]` аломати аввал аст.'
      ],
      code: '<script>\n  let text = "ECOCODE Academy";\n  console.log(text.length);\n  console.log(text.toUpperCase());\n  console.log(text.includes("Code"));\n  console.log(text.slice(0, 7));\n  console.log(text[0]);\n</script>',
      q: [['Which property gives the number of characters?', 'Какое свойство даёт количество символов?', 'Кадом хосият шумораи аломатҳоро медиҳад?'],
        ['size', 'count', 'length'], 2],
      x: [['Make the text uppercase.', 'Переведите текст в верхний регистр.', 'Матнро бо ҳарфҳои калон нависед.'], 'text.___()', ['toUpperCase']]
    },
    {
      t: ['If...else', 'Условия if...else', 'Шарти if...else'],
      b: [
        'Conditions let a program make decisions. `if` runs code when a condition is true. `else` runs when it is false. `else if` checks a new condition.\n\nThe condition goes in round brackets and the code goes in curly brackets: `if (mark >= 5) { ... }`.',
        'Условия позволяют программе принимать решения. `if` выполняет код, если условие истинно. `else` — если оно ложно. `else if` проверяет новое условие.\n\nУсловие пишется в круглых скобках, а код — в фигурных: `if (mark >= 5) { ... }`.',
        'Шартҳо ба барнома имкон медиҳанд, ки қарор қабул кунад. `if` кодро ҳангоми дуруст будани шарт иҷро мекунад. `else` ҳангоми нодуруст будани он. `else if` шарти навро месанҷад.\n\nШарт дар қавсҳои доирашакл ва код дар қавсҳои фигурӣ навишта мешавад: `if (mark >= 5) { ... }`.'
      ],
      code: '<p id="msg"></p>\n<script>\n  let mark = 8;\n  let text;\n  if (mark >= 9) {\n    text = "Excellent!";\n  } else if (mark >= 5) {\n    text = "Good job.";\n  } else {\n    text = "Try again.";\n  }\n  document.getElementById("msg").innerHTML = text;\n  console.log(text);\n</script>',
      q: [['Which part runs when the condition is false?', 'Какая часть выполняется, когда условие ложно?', 'Кадом қисм ҳангоми нодуруст будани шарт иҷро мешавад?'],
        ['if', 'else', 'then'], 1],
      x: [['Complete the condition keyword.', 'Допишите ключевое слово условия.', 'Калимаи калидии шартро пурра кунед.'], '___ (age >= 18) {\n  console.log("Adult");\n}', ['if']]
    },
    {
      t: ['Loops', 'Циклы', 'Даврҳо'],
      b: [
        'Loops repeat code. A `for` loop has three parts: start, condition and step: `for (let i = 0; i < 5; i++)`.\n\nA `while` loop repeats as long as a condition is true. Be careful: if the condition never becomes false, the loop never stops. `break` stops a loop early; `continue` skips to the next round.',
        'Циклы повторяют код. Цикл `for` состоит из трёх частей: начало, условие и шаг: `for (let i = 0; i < 5; i++)`.\n\nЦикл `while` повторяется, пока условие истинно. Будьте внимательны: если условие никогда не станет ложным, цикл не остановится. `break` досрочно останавливает цикл, `continue` переходит к следующему шагу.',
        'Даврҳо кодро такрор мекунанд. Даври `for` се қисм дорад: оғоз, шарт ва қадам: `for (let i = 0; i < 5; i++)`.\n\nДаври `while` то даме ки шарт дуруст аст, такрор мешавад. Эҳтиёт шавед: агар шарт ҳеҷ гоҳ нодуруст нашавад, давр қатъ намешавад. `break` даврро пеш аз вақт қатъ мекунад, `continue` ба қадами навбатӣ мегузарад.'
      ],
      code: '<script>\n  for (let i = 1; i <= 5; i++) {\n    console.log("Lesson " + i);\n  }\n  let n = 3;\n  while (n > 0) {\n    console.log("Countdown: " + n);\n    n--;\n  }\n</script>',
      q: [['How many times does for (let i = 0; i < 3; i++) run?', 'Сколько раз выполнится for (let i = 0; i < 3; i++)?', 'for (let i = 0; i < 3; i++) чанд маротиба иҷро мешавад?'],
        ['2', '3', '4'], 1],
      x: [['Stop the loop early.', 'Досрочно остановите цикл.', 'Даврро пеш аз вақт қатъ кунед.'], 'if (i === 5) { ___; }', ['break']]
    },
    {
      t: ['Functions', 'Функции', 'Функсияҳо'],
      b: [
        'A function is a block of code that does a task. You write it once and use it many times. It can take **parameters** (inputs) and `return` a result.\n\nYou can also write a short **arrow function**: `const double = x => x * 2;`.',
        'Функция — это блок кода, который выполняет задачу. Её пишут один раз и используют много раз. Она может принимать **параметры** (входные данные) и возвращать результат с помощью `return`.\n\nМожно также написать короткую **стрелочную функцию**: `const double = x => x * 2;`.',
        'Функсия блоки кодест, ки вазифаеро иҷро мекунад. Онро як бор навишта, бисёр маротиба истифода мебаранд. Он метавонад **параметрҳо** (маълумоти воридотӣ) қабул кунад ва бо `return` натиҷа баргардонад.\n\nИнчунин **функсияи тирчадори** кӯтоҳ навиштан мумкин аст: `const double = x => x * 2;`.'
      ],
      code: '<script>\n  function area(width, height) {\n    return width * height;\n  }\n  console.log(area(4, 5));\n  console.log(area(10, 2));\n\n  const greet = name => "Hello, " + name + "!";\n  console.log(greet("Zarina"));\n</script>',
      q: [['Which keyword sends a result back from a function?', 'Какое ключевое слово возвращает результат из функции?', 'Кадом калимаи калидӣ натиҷаро аз функсия бармегардонад?'],
        ['return', 'send', 'output'], 0],
      x: [['Declare a function.', 'Объявите функцию.', 'Функсияро эълон кунед.'], '___ sayHi() {\n  console.log("Hi");\n}', ['function']]
    },
    {
      t: ['Arrays', 'Массивы', 'Массивҳо'],
      b: [
        'An array stores many values in one variable: `let fruits = ["apple", "pear", "grape"];`. Items are counted from 0, so `fruits[0]` is "apple".\n\nUseful methods: `push()` adds to the end, `pop()` removes the last item, `length` gives the number of items, and `forEach()` runs code for every item.',
        'Массив хранит много значений в одной переменной: `let fruits = ["apple", "pear", "grape"];`. Элементы нумеруются с 0, поэтому `fruits[0]` — это "apple".\n\nПолезные методы: `push()` добавляет в конец, `pop()` удаляет последний элемент, `length` даёт количество элементов, а `forEach()` выполняет код для каждого элемента.',
        'Массив бисёр қиматҳоро дар як тағйирёбанда нигоҳ медорад: `let fruits = ["apple", "pear", "grape"];`. Унсурҳо аз 0 шумурда мешаванд, бинобар ин `fruits[0]` "apple" аст.\n\nУсулҳои фоиданок: `push()` ба охир илова мекунад, `pop()` унсури охиринро нест мекунад, `length` шумораи унсурҳоро медиҳад ва `forEach()` барои ҳар унсур кодро иҷро мекунад.'
      ],
      code: '<script>\n  let subjects = ["Math", "ICT", "English"];\n  console.log(subjects[1]);\n  subjects.push("History");\n  console.log(subjects.length);\n  subjects.forEach(function (item) {\n    console.log("I study " + item);\n  });\n</script>',
      q: [['What is the index of the first item?', 'Какой индекс у первого элемента?', 'Индекси унсури аввал кадом аст?'],
        ['1', '-1', '0'], 2],
      x: [['Add "Art" to the end of the array.', 'Добавьте "Art" в конец массива.', '"Art"-ро ба охири массив илова кунед.'], 'subjects.___("Art");', ['push']]
    },
    {
      t: ['Objects', 'Объекты', 'Объектҳо'],
      b: [
        'An object groups related data as **key: value** pairs: `let student = {name: "Ali", grade: 6};`. Read a value with a dot: `student.name`, or with brackets: `student["grade"]`.\n\nObjects can also contain functions, called **methods**. Inside a method, `this` means the object itself.',
        'Объект группирует связанные данные в виде пар **ключ: значение**: `let student = {name: "Ali", grade: 6};`. Значение читают через точку — `student.name` — или в квадратных скобках — `student["grade"]`.\n\nОбъекты могут содержать и функции, которые называются **методами**. Внутри метода `this` означает сам объект.',
        'Объект маълумоти ба ҳам алоқамандро ҳамчун ҷуфтҳои **калид: қимат** гурӯҳ мекунад: `let student = {name: "Ali", grade: 6};`. Қиматро бо нуқта — `student.name` — ё бо қавсҳои мураббаъ — `student["grade"]` — мехонанд.\n\nОбъектҳо метавонанд функсияҳо низ дошта бошанд, ки **усулҳо** номида мешаванд. Дар дохили усул `this` худи объектро ифода мекунад.'
      ],
      code: '<script>\n  let student = {\n    name: "Ali",\n    grade: 6,\n    marks: [9, 8, 10],\n    hello: function () {\n      return "Hi, I am " + this.name;\n    }\n  };\n  console.log(student.name);\n  console.log(student["grade"]);\n  console.log(student.hello());\n</script>',
      q: [['How do you read the "name" value from student?', 'Как прочитать значение "name" из student?', 'Қимати "name"-ро аз student чӣ тавр мехонанд?'],
        ['student.name', 'student->name', 'student(name)'], 0],
      x: [['Inside a method, which word means the object itself?', 'Какое слово внутри метода означает сам объект?', 'Дар дохили усул кадом калима худи объектро ифода мекунад?'], 'return ___.name;', ['this']]
    },
    {
      t: ['DOM and Events', 'DOM и события', 'DOM ва рӯйдодҳо'],
      b: [
        'The **DOM** (Document Object Model) is how JavaScript sees the HTML page. Find elements with `document.getElementById()` or `document.querySelector()`, then change their text, style or attributes.\n\n**Events** are actions such as a click or a key press. `element.addEventListener("click", function)` runs a function when the event happens.',
        '**DOM** (объектная модель документа) — это то, как JavaScript видит HTML-страницу. Находите элементы с помощью `document.getElementById()` или `document.querySelector()`, а затем меняйте их текст, стиль или атрибуты.\n\n**События** — это действия, например нажатие мышью или клавиши. `element.addEventListener("click", function)` запускает функцию, когда событие происходит.',
        '**DOM** (модели объектии ҳуҷҷат) ин тарзи дидани саҳифаи HTML аз ҷониби JavaScript аст. Элементҳоро бо `document.getElementById()` ё `document.querySelector()` ёбед ва баъд матн, услуб ё атрибутҳои онҳоро иваз кунед.\n\n**Рӯйдодҳо** амалҳо мебошанд, масалан пахш кардани муш ё тугма. `element.addEventListener("click", function)` ҳангоми рух додани рӯйдод функсияро иҷро мекунад.'
      ],
      code: '<h2 id="counter">0</h2>\n<button id="plus">+1</button>\n<button id="color">Change color</button>\n<script>\n  let count = 0;\n  const counter = document.getElementById("counter");\n  document.getElementById("plus").addEventListener("click", function () {\n    count++;\n    counter.textContent = count;\n  });\n  document.querySelector("#color").addEventListener("click", function () {\n    counter.style.color = "green";\n  });\n</script>',
      q: [['Which method runs a function when an event happens?', 'Какой метод запускает функцию при событии?', 'Кадом усул ҳангоми рӯйдод функсияро иҷро мекунад?'],
        ['addEventListener', 'getElementById', 'console.log'], 0],
      x: [['Find the element with id="title".', 'Найдите элемент с id="title".', 'Элементро бо id="title" ёбед.'], 'document.___("title")', ['getElementById']]
    }
  ]
});
