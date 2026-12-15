ECO.course('cpp', {
  name: 'C++', icon: '⚙️', run: 'cpp', full: true,
  desc: ['Learn fast, compiled programming with C++.', 'Изучайте быстрое компилируемое программирование на C++.', 'Барномасозии тез ва компилятсияшавандаро бо C++ омӯзед.'],
  lessons: [
    {
      t: ['C++ Introduction', 'Введение в C++', 'Муқаддима ба C++'],
      b: [
        'C++ is a powerful programming language used for games, operating systems, browsers and programs that must be very fast. C++ code is **compiled**: a compiler turns it into a program the computer can run.\n\nTo practise, install a compiler (for example Code::Blocks or VS Code with g++) or use an online C++ compiler. Our editor shows the expected output of each example.',
        'C++ — мощный язык программирования для игр, операционных систем, браузеров и программ, которые должны работать очень быстро. Код на C++ **компилируется**: компилятор превращает его в программу, которую может выполнить компьютер.\n\nДля практики установите компилятор (например, Code::Blocks или VS Code с g++) или используйте онлайн-компилятор C++. Наш редактор показывает ожидаемый результат каждого примера.',
        'C++ забони пуриқтидори барномасозӣ барои бозиҳо, системаҳои амалиётӣ, браузерҳо ва барномаҳое мебошад, ки бояд хеле тез кор кунанд. Коди C++ **компилятсия** мешавад: компилятор онро ба барномае табдил медиҳад, ки компютер иҷро карда метавонад.\n\nБарои машқ компиляторро насб кунед (масалан Code::Blocks ё VS Code бо g++) ё компилятори онлайни C++-ро истифода баред. Муҳаррири мо натиҷаи интизоршавандаи ҳар мисолро нишон медиҳад.'
      ],
      code: '#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << "Hello, ECOCODE!";\n  return 0;\n}',
      out: 'Hello, ECOCODE!',
      q: [['What turns C++ code into a program?', 'Что превращает код C++ в программу?', 'Чӣ коди C++-ро ба барнома табдил медиҳад?'],
        [['A compiler', 'Компилятор', 'Компилятор'], ['A browser', 'Браузер', 'Браузер'], ['A database', 'База данных', 'Пойгоҳи додаҳо']], 0],
      x: [['Every C++ program starts running in this function.', 'Каждая программа на C++ начинает работу с этой функции.', 'Ҳар барномаи C++ кори худро аз ин функсия оғоз мекунад.'], 'int ___() {\n  return 0;\n}', ['main']]
    },
    {
      t: ['Syntax and Output', 'Синтаксис и вывод', 'Синтаксис ва хуруҷ'],
      b: [
        '`#include <iostream>` adds the library for input and output. `using namespace std;` lets us write `cout` instead of `std::cout`. Code runs inside `int main() { }`.\n\n`cout <<` prints text. Every statement ends with a semicolon `;`. Use `endl` or `"\\n"` to start a new line.',
        '`#include <iostream>` подключает библиотеку ввода и вывода. `using namespace std;` позволяет писать `cout` вместо `std::cout`. Код выполняется внутри `int main() { }`.\n\n`cout <<` выводит текст. Каждая инструкция заканчивается точкой с запятой `;`. Для новой строки используйте `endl` или `"\\n"`.',
        '`#include <iostream>` китобхонаи воридот ва хуруҷро пайваст мекунад. `using namespace std;` имкон медиҳад, ки ба ҷои `std::cout` танҳо `cout` нависем. Код дар дохили `int main() { }` иҷро мешавад.\n\n`cout <<` матнро чоп мекунад. Ҳар дастур бо нуқтавергул `;` тамом мешавад. Барои сатри нав `endl` ё `"\\n"`-ро истифода баред.'
      ],
      code: '#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << "Line one" << endl;\n  cout << "Line two\\n";\n  cout << "5 + 3 = " << 5 + 3;\n  return 0;\n}',
      out: 'Line one\nLine two\n5 + 3 = 8',
      q: [['What ends every C++ statement?', 'Чем заканчивается каждая инструкция C++?', 'Ҳар дастури C++ бо чӣ тамом мешавад?'],
        [['A period .', 'Точкой .', 'Нуқта .'], ['A semicolon ;', 'Точкой с запятой ;', 'Нуқтавергул ;'], ['A colon :', 'Двоеточием :', 'Ду нуқта :']], 1],
      x: [['Print text with the output object.', 'Выведите текст объектом вывода.', 'Матнро бо объекти хуруҷ чоп кунед.'], '___ << "Hi";', ['cout']]
    },
    {
      t: ['Comments', 'Комментарии', 'Шарҳҳо'],
      b: [
        'Comments explain code and are ignored by the compiler. A single-line comment starts with `//`. A multi-line comment starts with `/*` and ends with `*/`.\n\nGood comments explain **why** the code does something, not only what it does.',
        'Комментарии поясняют код, компилятор их игнорирует. Однострочный комментарий начинается с `//`. Многострочный начинается с `/*` и заканчивается `*/`.\n\nХорошие комментарии объясняют, **зачем** код что-то делает, а не только что он делает.',
        'Шарҳҳо кодро мефаҳмонанд ва компилятор онҳоро намехонад. Шарҳи яксатра бо `//` оғоз мешавад. Шарҳи бисёрсатра бо `/*` оғоз шуда, бо `*/` тамом мешавад.\n\nШарҳҳои хуб мефаҳмонанд, ки код **барои чӣ** коре мекунад, на танҳо чӣ мекунад.'
      ],
      code: '#include <iostream>\nusing namespace std;\n\nint main() {\n  // This line prints a greeting\n  cout << "Salom!";\n  /* This is a\n     multi-line comment */\n  return 0;\n}',
      out: 'Salom!',
      q: [['How does a single-line comment start?', 'С чего начинается однострочный комментарий?', 'Шарҳи яксатра бо чӣ оғоз мешавад?'],
        ['#', '//', '<!--'], 1],
      x: [['End the multi-line comment.', 'Закройте многострочный комментарий.', 'Шарҳи бисёрсатраро пӯшед.'], '/* my note ___', ['*/']]
    },
    {
      t: ['Variables and Data Types', 'Переменные и типы данных', 'Тағйирёбандаҳо ва навъҳои додаҳо'],
      b: [
        'In C++ every variable has a type that you write before its name. `int` stores whole numbers, `double` decimal numbers, `char` one character in single quotes, `string` text in double quotes, and `bool` stores `true` or `false`.\n\nUse `const` for values that must not change: `const double PI = 3.14;`.',
        'В C++ у каждой переменной есть тип, который пишется перед её именем. `int` хранит целые числа, `double` — дробные, `char` — один символ в одинарных кавычках, `string` — текст в двойных кавычках, `bool` — `true` или `false`.\n\nДля значений, которые не должны меняться, используйте `const`: `const double PI = 3.14;`.',
        'Дар C++ ҳар тағйирёбанда навъ дорад, ки пеш аз номаш навишта мешавад. `int` ададҳои бутун, `double` ададҳои даҳӣ, `char` як аломат дар нохунаки якка, `string` матн дар нохунаки дукарата ва `bool` `true` ё `false`-ро нигоҳ медорад.\n\nБарои қиматҳое, ки набояд тағйир ёбанд, `const`-ро истифода баред: `const double PI = 3.14;`.'
      ],
      code: '#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  int age = 12;\n  double height = 1.52;\n  char grade = \'A\';\n  string name = "Sitora";\n  bool isStudent = true;\n  cout << name << " is " << age << " years old." << endl;\n  cout << "Height: " << height << endl;\n  cout << "Grade: " << grade << endl;\n  cout << "Student: " << isStudent;\n  return 0;\n}',
      out: 'Sitora is 12 years old.\nHeight: 1.52\nGrade: A\nStudent: 1',
      q: [['Which type stores decimal numbers?', 'Какой тип хранит дробные числа?', 'Кадом навъ ададҳои даҳиро нигоҳ медорад?'],
        ['int', 'char', 'double'], 2],
      x: [['Create a whole-number variable.', 'Создайте переменную для целого числа.', 'Тағйирёбанда барои адади бутун созед.'], '___ score = 95;', ['int']]
    },
    {
      t: ['User Input', 'Ввод данных', 'Воридкунии маълумот'],
      b: [
        '`cin >>` reads a value that the user types on the keyboard and stores it in a variable. `cin` stops reading at a space; to read a whole line of text, use `getline(cin, text);`.\n\nRemember the arrows: `cout <<` sends data out, `cin >>` brings data in.',
        '`cin >>` читает значение, которое пользователь вводит с клавиатуры, и сохраняет его в переменной. `cin` прекращает чтение на пробеле; чтобы прочитать всю строку, используйте `getline(cin, text);`.\n\nЗапомните стрелки: `cout <<` отправляет данные наружу, `cin >>` принимает данные.',
        '`cin >>` қиматеро, ки корбар бо клавиатура ворид мекунад, мехонад ва дар тағйирёбанда нигоҳ медорад. `cin` дар фосила хонданро қатъ мекунад; барои хондани тамоми сатр `getline(cin, text);`-ро истифода баред.\n\nТирчаҳоро дар хотир доред: `cout <<` маълумотро берун мефиристад, `cin >>` маълумотро қабул мекунад.'
      ],
      code: '#include <iostream>\nusing namespace std;\n\nint main() {\n  int a, b;\n  cout << "Enter two numbers: ";\n  cin >> a >> b;\n  cout << "Sum: " << a + b;\n  return 0;\n}',
      out: 'Enter two numbers: 4 6\nSum: 10',
      q: [['Which object reads input from the keyboard?', 'Какой объект читает ввод с клавиатуры?', 'Кадом объект воридотро аз клавиатура мехонад?'],
        ['cin', 'cout', 'read'], 0],
      x: [['Read a whole line of text.', 'Прочитайте целую строку текста.', 'Тамоми сатри матнро хонед.'], '___(cin, fullName);', ['getline']]
    },
    {
      t: ['Operators', 'Операторы', 'Амалгарҳо'],
      b: [
        'Arithmetic: `+`, `-`, `*`, `/`, `%` (remainder), `++` and `--`. Be careful: dividing two `int` values gives a whole number: `7 / 2` is `3`.\n\nAssignment shortcuts: `x += 5` means `x = x + 5`. Comparison: `==`, `!=`, `>`, `<`, `>=`, `<=`. Logical: `&&` (and), `||` (or), `!` (not).',
        'Арифметические: `+`, `-`, `*`, `/`, `%` (остаток), `++` и `--`. Осторожно: деление двух `int` даёт целое число: `7 / 2` равно `3`.\n\nСокращённое присваивание: `x += 5` означает `x = x + 5`. Сравнение: `==`, `!=`, `>`, `<`, `>=`, `<=`. Логические: `&&` (и), `||` (или), `!` (не).',
        'Арифметикӣ: `+`, `-`, `*`, `/`, `%` (бақия), `++` ва `--`. Эҳтиёт шавед: тақсими ду `int` адади бутун медиҳад: `7 / 2` ба `3` баробар аст.\n\nНавишти кӯтоҳи бахшидан: `x += 5` маънои `x = x + 5`-ро дорад. Муқоиса: `==`, `!=`, `>`, `<`, `>=`, `<=`. Мантиқӣ: `&&` (ва), `||` (ё), `!` (не).'
      ],
      code: '#include <iostream>\nusing namespace std;\n\nint main() {\n  int x = 7, y = 2;\n  cout << x / y << endl;\n  cout << x % y << endl;\n  cout << 7.0 / 2 << endl;\n  x += 5;\n  cout << x << endl;\n  cout << (x > 10 && y < 5);\n  return 0;\n}',
      out: '3\n1\n3.5\n12\n1',
      q: [['What is 7 / 2 when both are int?', 'Чему равно 7 / 2, если оба числа int?', 'Агар ҳарду int бошанд, 7 / 2 ба чанд баробар аст?'],
        ['3.5', '4', '3'], 2],
      x: [['Add 1 to i.', 'Увеличьте i на 1.', 'Ба i 1 илова кунед.'], 'i___;', ['++']]
    },
    {
      t: ['If...else', 'Условия if...else', 'Шарти if...else'],
      b: [
        'C++ checks conditions with `if`, `else if` and `else`. The condition goes in round brackets, and the code block goes in curly brackets.\n\nA short form is the **ternary operator**: `result = (mark >= 5) ? "Pass" : "Fail";`.',
        'C++ проверяет условия с помощью `if`, `else if` и `else`. Условие пишется в круглых скобках, а блок кода — в фигурных.\n\nКраткая форма — **тернарный оператор**: `result = (mark >= 5) ? "Pass" : "Fail";`.',
        'C++ шартҳоро бо `if`, `else if` ва `else` месанҷад. Шарт дар қавсҳои доирашакл ва блоки код дар қавсҳои фигурӣ навишта мешавад.\n\nШакли кӯтоҳ **амалгари сеҷузъа** аст: `result = (mark >= 5) ? "Pass" : "Fail";`.'
      ],
      code: '#include <iostream>\nusing namespace std;\n\nint main() {\n  int mark = 6;\n  if (mark >= 9) {\n    cout << "Excellent";\n  } else if (mark >= 5) {\n    cout << "Good";\n  } else {\n    cout << "Try again";\n  }\n  return 0;\n}',
      out: 'Good',
      q: [['Where does the condition of if go?', 'Где пишется условие if?', 'Шарти if дар куҷо навишта мешавад?'],
        [['In round brackets ( )', 'В круглых скобках ( )', 'Дар қавсҳои доирашакл ( )'], ['In square brackets [ ]', 'В квадратных скобках [ ]', 'Дар қавсҳои мураббаъ [ ]'], ['After a colon :', 'После двоеточия :', 'Баъд аз ду нуқта :']], 0],
      x: [['Check another condition.', 'Проверьте ещё одно условие.', 'Шарти дигарро санҷед.'], '} else ___ (x > 5) {', ['if']]
    },
    {
      t: ['Switch', 'Switch', 'Switch'],
      b: [
        '`switch` chooses one of many code blocks by the value of a variable. Each option starts with `case value:`. `break` stops the switch, and `default:` runs when no case matches.\n\nIf you forget `break`, the next cases also run.',
        '`switch` выбирает один из многих блоков кода по значению переменной. Каждый вариант начинается с `case значение:`. `break` останавливает switch, а `default:` выполняется, если ни один case не подошёл.\n\nЕсли забыть `break`, выполнятся и следующие варианты.',
        '`switch` аз рӯи қимати тағйирёбанда яке аз бисёр блокҳои кодро интихоб мекунад. Ҳар вариант бо `case қимат:` оғоз мешавад. `break` switch-ро қатъ мекунад ва `default:` вақте иҷро мешавад, ки ягон case мувофиқ наояд.\n\nАгар `break`-ро фаромӯш кунед, вариантҳои навбатӣ низ иҷро мешаванд.'
      ],
      code: '#include <iostream>\nusing namespace std;\n\nint main() {\n  int day = 5;\n  switch (day) {\n    case 1: cout << "Monday"; break;\n    case 5: cout << "Friday"; break;\n    case 6: cout << "Saturday"; break;\n    default: cout << "Another day";\n  }\n  return 0;\n}',
      out: 'Friday',
      q: [['Which part runs if no case matches?', 'Какая часть выполняется, если ни один case не подошёл?', 'Агар ягон case мувофиқ наояд, кадом қисм иҷро мешавад?'],
        ['else', 'default', 'continue'], 1],
      x: [['Stop the switch after a case.', 'Остановите switch после варианта.', 'Баъд аз вариант switch-ро қатъ кунед.'], 'case 2: cout << "Tuesday"; ___;', ['break']]
    },
    {
      t: ['While Loops', 'Цикл while', 'Даври while'],
      b: [
        'A `while` loop repeats a block as long as its condition is true. A `do...while` loop runs the block **once first**, and then checks the condition.\n\nMake sure the condition becomes false at some point, or the program will never stop.',
        'Цикл `while` повторяет блок, пока условие истинно. Цикл `do...while` **сначала один раз** выполняет блок, а затем проверяет условие.\n\nСледите, чтобы условие когда-нибудь стало ложным, иначе программа никогда не остановится.',
        'Даври `while` блокро то даме ки шарт дуруст аст, такрор мекунад. Даври `do...while` блокро **аввал як бор** иҷро карда, баъд шартро месанҷад.\n\nБоварӣ ҳосил кунед, ки шарт рӯзе нодуруст мешавад, вагарна барнома ҳеҷ гоҳ қатъ намешавад.'
      ],
      code: '#include <iostream>\nusing namespace std;\n\nint main() {\n  int i = 1;\n  while (i <= 5) {\n    cout << i << " ";\n    i++;\n  }\n  cout << endl;\n  int n = 10;\n  do {\n    cout << "Runs once: " << n;\n  } while (n < 5);\n  return 0;\n}',
      out: '1 2 3 4 5 \nRuns once: 10',
      q: [['Which loop always runs at least once?', 'Какой цикл всегда выполняется хотя бы один раз?', 'Кадом давр ҳамеша ақаллан як бор иҷро мешавад?'],
        ['while', 'do...while', 'for'], 1],
      x: [['Repeat while i is less than 10.', 'Повторяйте, пока i меньше 10.', 'То даме ки i аз 10 хурд аст, такрор кунед.'], '___ (i < 10) {\n  i++;\n}', ['while']]
    },
    {
      t: ['For Loops', 'Цикл for', 'Даври for'],
      b: [
        'Use a `for` loop when you know how many times to repeat. It has three parts: `for (start; condition; step)`.\n\nLoops can be **nested** (a loop inside a loop). This is useful for tables, like a multiplication table.',
        'Цикл `for` используют, когда известно, сколько раз повторять. У него три части: `for (начало; условие; шаг)`.\n\nЦиклы можно **вкладывать** (цикл внутри цикла). Это удобно для таблиц, например таблицы умножения.',
        'Даври `for`-ро вақте истифода мебаранд, ки маълум аст чанд маротиба такрор кардан лозим. Он се қисм дорад: `for (оғоз; шарт; қадам)`.\n\nДаврҳоро **дар дохили ҳам** гузоштан мумкин аст (давр дар дохили давр). Ин барои ҷадвалҳо, масалан ҷадвали зарб, қулай аст.'
      ],
      code: '#include <iostream>\nusing namespace std;\n\nint main() {\n  for (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= 3; j++) {\n      cout << i * j << "\\t";\n    }\n    cout << endl;\n  }\n  return 0;\n}',
      out: '1\t2\t3\t\n2\t4\t6\t\n3\t6\t9\t',
      q: [['What are the three parts of a for loop?', 'Из каких трёх частей состоит цикл for?', 'Даври for аз кадом се қисм иборат аст?'],
        [['Start, condition, step', 'Начало, условие, шаг', 'Оғоз, шарт, қадам'], ['Input, output, end', 'Ввод, вывод, конец', 'Воридот, хуруҷ, анҷом'], ['Name, type, value', 'Имя, тип, значение', 'Ном, навъ, қимат']], 0],
      x: [['Complete the loop keyword.', 'Допишите ключевое слово цикла.', 'Калимаи калидии даврро пурра кунед.'], '___ (int i = 0; i < 5; i++) {', ['for']]
    },
    {
      t: ['Arrays', 'Массивы', 'Массивҳо'],
      b: [
        'An array stores many values of the same type: `int marks[4] = {9, 7, 10, 8};`. The number in square brackets is the size. Elements are counted from 0, so `marks[0]` is 9.\n\nA `for` loop is the usual way to go through all elements.',
        'Массив хранит много значений одного типа: `int marks[4] = {9, 7, 10, 8};`. Число в квадратных скобках — размер. Элементы нумеруются с 0, поэтому `marks[0]` равно 9.\n\nОбычно все элементы перебирают циклом `for`.',
        'Массив бисёр қиматҳои як навъро нигоҳ медорад: `int marks[4] = {9, 7, 10, 8};`. Адади дохили қавсҳои мураббаъ андоза аст. Унсурҳо аз 0 шумурда мешаванд, бинобар ин `marks[0]` ба 9 баробар аст.\n\nОдатан ҳамаи унсурҳоро бо даври `for` мегузаранд.'
      ],
      code: '#include <iostream>\nusing namespace std;\n\nint main() {\n  int marks[4] = {9, 7, 10, 8};\n  int sum = 0;\n  for (int i = 0; i < 4; i++) {\n    sum += marks[i];\n  }\n  cout << "First mark: " << marks[0] << endl;\n  cout << "Average: " << sum / 4.0;\n  return 0;\n}',
      out: 'First mark: 9\nAverage: 8.5',
      q: [['What is the index of the first element?', 'Какой индекс у первого элемента?', 'Индекси унсури аввал кадом аст?'],
        ['0', '1', '-1'], 0],
      x: [['Read the second element.', 'Прочитайте второй элемент.', 'Унсури дуюмро хонед.'], 'cout << marks[___];', ['1']]
    },
    {
      t: ['Functions', 'Функции', 'Функсияҳо'],
      b: [
        'A function has a return type, a name and parameters: `int add(int a, int b) { return a + b; }`. If it returns nothing, its type is `void`.\n\nA function must be declared before `main()` uses it, or you write a **declaration** (prototype) at the top: `int add(int a, int b);`.',
        'У функции есть тип возвращаемого значения, имя и параметры: `int add(int a, int b) { return a + b; }`. Если функция ничего не возвращает, её тип — `void`.\n\nФункция должна быть объявлена до того, как её использует `main()`, или нужно написать **объявление** (прототип) в начале: `int add(int a, int b);`.',
        'Функсия навъи қимати баргардонидашаванда, ном ва параметрҳо дорад: `int add(int a, int b) { return a + b; }`. Агар функсия ҳеҷ чиз барнагардонад, навъаш `void` аст.\n\nФунксия бояд пеш аз истифода дар `main()` эълон шавад, ё дар аввал **эълон** (прототип) нависед: `int add(int a, int b);`.'
      ],
      code: '#include <iostream>\nusing namespace std;\n\nint add(int a, int b) {\n  return a + b;\n}\n\nvoid greet(string name) {\n  cout << "Salom, " << name << "!" << endl;\n}\n\nint main() {\n  greet("Rustam");\n  cout << add(7, 5);\n  return 0;\n}',
      out: 'Salom, Rustam!\n12',
      q: [['What is the return type of a function that returns nothing?', 'Какой тип у функции, которая ничего не возвращает?', 'Навъи функсияе, ки ҳеҷ чиз барнамегардонад, кадом аст?'],
        ['int', 'void', 'empty'], 1],
      x: [['Return the result.', 'Верните результат.', 'Натиҷаро баргардонед.'], 'int square(int x) {\n  ___ x * x;\n}', ['return']]
    }
  ]
});
