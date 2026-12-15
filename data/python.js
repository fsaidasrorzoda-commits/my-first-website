ECO.course('python', {
  name: 'Python', icon: '🐍', run: 'python', full: true,
  desc: ['Learn programming with clear and readable code.', 'Учитесь программировать на понятном коде.', 'Барномасозиро бо коди фаҳмо омӯзед.'],
  lessons: [
    {
      t: ['Python Introduction', 'Введение в Python', 'Муқаддима ба Python'],
      b: [
        'Python is a popular programming language. It is easy to read, so it is great for beginners. Python is used for websites, games, data science, artificial intelligence and automation.\n\n`print()` shows text on the screen. Click "Try it Yourself": the code really runs in your browser. The first run takes a few seconds while Python loads.',
        'Python — популярный язык программирования. Его легко читать, поэтому он отлично подходит новичкам. Python используют для сайтов, игр, анализа данных, искусственного интеллекта и автоматизации.\n\n`print()` выводит текст на экран. Нажмите «Попробуйте сами»: код действительно выполняется в браузере. Первый запуск занимает несколько секунд, пока загружается Python.',
        'Python забони барномасозии маъмул аст. Хондани он осон аст, бинобар ин барои навомӯзон хеле мувофиқ аст. Python барои сомонаҳо, бозиҳо, таҳлили додаҳо, зеҳни сунъӣ ва худкорсозӣ истифода мешавад.\n\n`print()` матнро дар экран нишон медиҳад. «Худатон санҷед»-ро пахш кунед: код воқеан дар браузер иҷро мешавад. Иҷрои аввал то боркунии Python чанд сония мегирад.'
      ],
      code: 'print("Hello, ECOCODE!")\nprint("Python is fun")',
      q: [['Which function shows text on the screen?', 'Какая функция выводит текст на экран?', 'Кадом функсия матнро дар экран нишон медиҳад?'],
        ['show()', 'print()', 'write()'], 1],
      x: [['Show the text Hello.', 'Выведите текст Hello.', 'Матни Hello-ро нишон диҳед.'], '___("Hello")', ['print']]
    },
    {
      t: ['Syntax and Comments', 'Синтаксис и комментарии', 'Синтаксис ва шарҳҳо'],
      b: [
        'Python uses **indentation** (spaces at the start of a line) to show blocks of code. Other languages use curly brackets, but in Python the spaces are required. Use 4 spaces for each level.\n\nA **comment** starts with `#`. Python ignores comments; they are notes for people who read the code.',
        'Python использует **отступы** (пробелы в начале строки), чтобы обозначать блоки кода. В других языках для этого есть фигурные скобки, а в Python отступы обязательны. Используйте 4 пробела на каждый уровень.\n\n**Комментарий** начинается с `#`. Python игнорирует комментарии — это заметки для людей, которые читают код.',
        'Python барои нишон додани блокҳои код **фосилаи аввали сатр**-ро истифода мебарад. Дар забонҳои дигар барои ин қавсҳои фигурӣ ҳастанд, вале дар Python фосилаҳо ҳатмӣ мебошанд. Барои ҳар сатҳ 4 фосила гузоред.\n\n**Шарҳ** бо `#` оғоз мешавад. Python шарҳҳоро намехонад; онҳо ёддоштҳо барои одамоне мебошанд, ки кодро мехонанд.'
      ],
      code: '# This is a comment\nif 5 > 2:\n    print("Five is greater than two")\n    print("This line is in the same block")\nprint("This line is outside the block")',
      q: [['How does Python show a block of code?', 'Как Python обозначает блок кода?', 'Python блоки кодро чӣ тавр нишон медиҳад?'],
        [['With indentation', 'Отступами', 'Бо фосилаи аввали сатр'], ['With curly brackets', 'Фигурными скобками', 'Бо қавсҳои фигурӣ'], ['With semicolons', 'Точками с запятой', 'Бо нуқтавергул']], 0],
      x: [['Which symbol starts a comment?', 'Каким символом начинается комментарий?', 'Шарҳ бо кадом аломат оғоз мешавад?'], '___ my note', ['#']]
    },
    {
      t: ['Variables', 'Переменные', 'Тағйирёбандаҳо'],
      b: [
        'A variable is created the moment you give it a value: `name = "Ali"`. You do not need a special keyword.\n\nRules for names: start with a letter or `_`, use only letters, digits and `_`, and remember that names are case-sensitive. Python programmers write names in **snake_case**: `student_name`.',
        'Переменная создаётся в момент, когда ей присваивают значение: `name = "Ali"`. Специальное ключевое слово не нужно.\n\nПравила имён: начинайте с буквы или `_`, используйте только буквы, цифры и `_` и помните, что регистр важен. Программисты на Python пишут имена в стиле **snake_case**: `student_name`.',
        'Тағйирёбанда ҳамон лаҳзае сохта мешавад, ки ба он қимат медиҳед: `name = "Ali"`. Калимаи калидии махсус лозим нест.\n\nҚоидаҳои ном: бо ҳарф ё `_` оғоз кунед, танҳо ҳарфҳо, рақамҳо ва `_`-ро истифода баред ва дар хотир доред, ки ҳарфҳои калону хурд фарқ доранд. Барномасозони Python номҳоро бо услуби **snake_case** менависанд: `student_name`.'
      ],
      code: 'student_name = "Farrukh"\ngrade = 7\naverage_mark = 8.5\nprint(student_name)\nprint(grade)\nprint(average_mark)\ngrade = 8\nprint("New grade:", grade)',
      q: [['Which variable name is correct?', 'Какое имя переменной правильное?', 'Кадом номи тағйирёбанда дуруст аст?'],
        ['2name', 'my-name', 'my_name'], 2],
      x: [['Give the variable x the value 5.', 'Присвойте переменной x значение 5.', 'Ба тағйирёбандаи x қимати 5 диҳед.'], 'x ___ 5', ['=']]
    },
    {
      t: ['Data Types', 'Типы данных', 'Навъҳои додаҳо'],
      b: [
        'Main data types in Python: `str` (text, `"Hello"`), `int` (whole number, `10`), `float` (decimal number, `3.14`), `bool` (`True` or `False`), `list` (`[1, 2, 3]`) and `dict` (`{"name": "Ali"}`).\n\n`type(x)` shows the type. You can convert types: `int("5")` gives the number 5, `str(10)` gives the text "10".',
        'Основные типы данных Python: `str` (текст, `"Hello"`), `int` (целое число, `10`), `float` (дробное число, `3.14`), `bool` (`True` или `False`), `list` (`[1, 2, 3]`) и `dict` (`{"name": "Ali"}`).\n\n`type(x)` показывает тип. Типы можно преобразовывать: `int("5")` даёт число 5, `str(10)` — текст "10".',
        'Навъҳои асосии додаҳо дар Python: `str` (матн, `"Hello"`), `int` (адади бутун, `10`), `float` (адади даҳӣ, `3.14`), `bool` (`True` ё `False`), `list` (`[1, 2, 3]`) ва `dict` (`{"name": "Ali"}`).\n\n`type(x)` навъро нишон медиҳад. Навъҳоро табдил додан мумкин аст: `int("5")` адади 5 ва `str(10)` матни "10"-ро медиҳад.'
      ],
      code: 'print(type("Hello"))\nprint(type(10))\nprint(type(3.14))\nprint(type(True))\nprint(type([1, 2, 3]))\nnumber = int("25")\nprint(number + 5)',
      q: [['What type is 3.14?', 'Какой тип у 3.14?', '3.14 кадом навъ аст?'],
        ['int', 'float', 'str'], 1],
      x: [['Turn the text "7" into a whole number.', 'Превратите текст "7" в целое число.', 'Матни "7"-ро ба адади бутун табдил диҳед.'], 'n = ___("7")', ['int']]
    },
    {
      t: ['Numbers and Operators', 'Числа и операторы', 'Ададҳо ва амалгарҳо'],
      b: [
        'Python can calculate like a calculator. `+` add, `-` subtract, `*` multiply, `/` divide (always gives a float), `//` whole-number division, `%` remainder, `**` power.\n\nComparison operators give `True` or `False`: `==`, `!=`, `>`, `<`, `>=`, `<=`. Logical operators are written as words: `and`, `or`, `not`.',
        'Python умеет считать как калькулятор. `+` сложение, `-` вычитание, `*` умножение, `/` деление (всегда даёт дробное число), `//` целочисленное деление, `%` остаток, `**` степень.\n\nОператоры сравнения дают `True` или `False`: `==`, `!=`, `>`, `<`, `>=`, `<=`. Логические операторы пишутся словами: `and`, `or`, `not`.',
        'Python мисли ҳисобкунак ҳисоб карда метавонад. `+` ҷамъ, `-` тарҳ, `*` зарб, `/` тақсим (ҳамеша адади даҳӣ медиҳад), `//` тақсими бутун, `%` бақия, `**` дараҷа.\n\nАмалгарҳои муқоиса `True` ё `False` медиҳанд: `==`, `!=`, `>`, `<`, `>=`, `<=`. Амалгарҳои мантиқӣ бо калима навишта мешаванд: `and`, `or`, `not`.'
      ],
      code: 'print(10 + 3)\nprint(10 / 3)\nprint(10 // 3)\nprint(10 % 3)\nprint(2 ** 5)\nprint(7 > 3 and 2 > 5)\nprint(not False)',
      q: [['What is 10 // 3?', 'Чему равно 10 // 3?', '10 // 3 ба чанд баробар аст?'],
        ['3', '3.33', '1'], 0],
      x: [['Calculate 2 to the power of 8.', 'Вычислите 2 в степени 8.', '2-ро ба дараҷаи 8 ҳисоб кунед.'], 'print(2 ___ 8)', ['**']]
    },
    {
      t: ['Strings', 'Строки', 'Сатрҳо'],
      b: [
        'Strings are text in single or double quotes. Join strings with `+` and repeat them with `*`. `len()` gives the length.\n\nUseful methods: `upper()`, `lower()`, `strip()` (removes spaces at the ends), `replace()` and `split()`. **f-strings** put values inside text: `f"I am {age} years old"`. Slicing takes a part: `text[0:4]`.',
        'Строки — это текст в одинарных или двойных кавычках. Строки соединяют знаком `+` и повторяют знаком `*`. `len()` даёт длину.\n\nПолезные методы: `upper()`, `lower()`, `strip()` (убирает пробелы по краям), `replace()` и `split()`. **f-строки** вставляют значения в текст: `f"I am {age} years old"`. Срез берёт часть строки: `text[0:4]`.',
        'Сатрҳо матн дар нохунакҳои якка ё дукарата мебошанд. Сатрҳоро бо `+` мепайванданд ва бо `*` такрор мекунанд. `len()` дарозиро медиҳад.\n\nУсулҳои фоиданок: `upper()`, `lower()`, `strip()` (фосилаҳоро аз канорҳо нест мекунад), `replace()` ва `split()`. **f-сатрҳо** қиматҳоро ба матн мегузоранд: `f"I am {age} years old"`. Буриш қисми сатрро мегирад: `text[0:4]`.'
      ],
      code: 'name = "Zarina"\nage = 12\nprint("Hello, " + name)\nprint(f"{name} is {age} years old")\nprint(name.upper())\nprint(len(name))\nprint(name[0:3])\nprint("ha" * 3)',
      q: [['What does len("ICT") return?', 'Что вернёт len("ICT")?', 'len("ICT") чӣ бармегардонад?'],
        ['2', '4', '3'], 2],
      x: [['Make the text lowercase.', 'Переведите текст в нижний регистр.', 'Матнро бо ҳарфҳои хурд нависед.'], 'print(name.___())', ['lower']]
    },
    {
      t: ['User Input', 'Ввод данных', 'Воридкунии маълумот'],
      b: [
        '`input()` asks the user to type something. The program waits, then returns the text. In our editor, a small window opens where you type the answer.\n\n`input()` always returns a **string**. To do maths, convert it: `age = int(input("Age: "))`.',
        '`input()` просит пользователя что-то ввести. Программа ждёт, а затем возвращает введённый текст. В нашем редакторе откроется маленькое окно, в котором нужно ввести ответ.\n\n`input()` всегда возвращает **строку**. Чтобы считать, преобразуйте её: `age = int(input("Age: "))`.',
        '`input()` аз корбар хоҳиш мекунад, ки чизе ворид кунад. Барнома интизор мешавад ва баъд матни воридшударо бармегардонад. Дар муҳаррири мо равзанаи хурд кушода мешавад, ки дар он ҷавобро ворид мекунед.\n\n`input()` ҳамеша **сатр** бармегардонад. Барои ҳисоб онро табдил диҳед: `age = int(input("Age: "))`.'
      ],
      code: 'name = input("What is your name? ")\nyear = int(input("What year were you born? "))\nprint(f"Hello, {name}!")\nprint(f"In 2030 you will be {2030 - year} years old.")',
      q: [['What type does input() return?', 'Какой тип возвращает input()?', 'input() кадом навъро бармегардонад?'],
        ['int', 'str', 'bool'], 1],
      x: [['Turn the input into a whole number.', 'Преобразуйте ввод в целое число.', 'Воридотро ба адади бутун табдил диҳед.'], 'age = ___(input("Age: "))', ['int']]
    },
    {
      t: ['If...else', 'Условия if...else', 'Шарти if...else'],
      b: [
        'Python makes decisions with `if`, `elif` (else if) and `else`. After the condition you write a colon `:`, and the code inside the block is indented.\n\nYou can join conditions with `and` and `or`.',
        'Python принимает решения с помощью `if`, `elif` (иначе если) и `else`. После условия ставится двоеточие `:`, а код внутри блока пишется с отступом.\n\nУсловия можно объединять с помощью `and` и `or`.',
        'Python бо ёрии `if`, `elif` (вагарна агар) ва `else` қарор қабул мекунад. Баъд аз шарт ду нуқта `:` гузошта мешавад ва коди дохили блок бо фосила навишта мешавад.\n\nШартҳоро бо `and` ва `or` якҷоя кардан мумкин аст.'
      ],
      code: 'mark = 7\nif mark >= 9:\n    print("Excellent")\nelif mark >= 5:\n    print("Good")\nelse:\n    print("Try again")\n\ntemperature = 30\nif temperature > 25 and temperature < 35:\n    print("It is a warm day")',
      q: [['Which word means "else if" in Python?', 'Какое слово означает «иначе если» в Python?', 'Кадом калима дар Python маънои «вагарна агар»-ро дорад?'],
        ['elseif', 'elif', 'else if'], 1],
      x: [['What comes at the end of the if line?', 'Что ставится в конце строки с if?', 'Дар охири сатри if чӣ гузошта мешавад?'], 'if x > 10___\n    print("Big")', [':']]
    },
    {
      t: ['While Loops', 'Цикл while', 'Даври while'],
      b: [
        'A `while` loop repeats its block as long as the condition is `True`. Do not forget to change the variable inside the loop; otherwise the loop never ends.\n\n`break` stops the loop. `continue` skips the rest of the block and goes to the next round.',
        'Цикл `while` повторяет свой блок, пока условие равно `True`. Не забывайте изменять переменную внутри цикла, иначе он никогда не закончится.\n\n`break` останавливает цикл. `continue` пропускает остаток блока и переходит к следующему шагу.',
        'Даври `while` блоки худро то даме ки шарт `True` аст, такрор мекунад. Тағйир додани тағйирёбандаро дар дохили давр фаромӯш накунед, вагарна давр ҳеҷ гоҳ тамом намешавад.\n\n`break` даврро қатъ мекунад. `continue` боқимондаи блокро гузашта, ба қадами навбатӣ мегузарад.'
      ],
      code: 'count = 1\nwhile count <= 5:\n    print("Count:", count)\n    count += 1\n\nn = 0\nwhile True:\n    n += 1\n    if n == 3:\n        break\nprint("Stopped at", n)',
      q: [['When does a while loop stop?', 'Когда останавливается цикл while?', 'Даври while кай қатъ мешавад?'],
        [['When the condition becomes False', 'Когда условие становится False', 'Вақте ки шарт False мешавад'], ['After it has run ten times', 'После десяти повторов подряд', 'Баъд аз даҳ маротиба иҷро шудан'], ['When the loop prints a line', 'Когда цикл выведет строку', 'Вақте ки давр сатр чоп мекунад']], 0],
      x: [['Stop the loop.', 'Остановите цикл.', 'Даврро қатъ кунед.'], 'if n == 3:\n    ___', ['break']]
    },
    {
      t: ['For Loops', 'Цикл for', 'Даври for'],
      b: [
        'A `for` loop goes through every item of a sequence: a list, a string or a `range()`.\n\n`range(5)` gives 0, 1, 2, 3, 4. `range(1, 6)` gives 1 to 5. `range(0, 10, 2)` counts in steps of 2.',
        'Цикл `for` перебирает каждый элемент последовательности: списка, строки или `range()`.\n\n`range(5)` даёт 0, 1, 2, 3, 4. `range(1, 6)` даёт числа от 1 до 5. `range(0, 10, 2)` считает с шагом 2.',
        'Даври `for` ҳар унсури пайдарпайиро мегузарад: рӯйхат, сатр ё `range()`.\n\n`range(5)` 0, 1, 2, 3, 4-ро медиҳад. `range(1, 6)` аз 1 то 5-ро медиҳад. `range(0, 10, 2)` бо қадами 2 мешуморад.'
      ],
      code: 'for i in range(1, 6):\n    print(i, "x 3 =", i * 3)\n\nfor letter in "ICT":\n    print(letter)\n\nfor even in range(0, 10, 2):\n    print(even)',
      q: [['What numbers does range(3) give?', 'Какие числа даёт range(3)?', 'range(3) кадом ададҳоро медиҳад?'],
        ['1, 2, 3', '0, 1, 2', '0, 1, 2, 3'], 1],
      x: [['Loop from 1 to 10.', 'Сделайте цикл от 1 до 10.', 'Давр аз 1 то 10 созед.'], 'for i in range(1, ___):', ['11']]
    },
    {
      t: ['Lists', 'Списки', 'Рӯйхатҳо'],
      b: [
        'A list stores many items in one variable: `fruits = ["apple", "melon", "grape"]`. Items start at index 0; `fruits[-1]` is the last item.\n\nUseful methods: `append()` adds an item, `remove()` deletes one, `sort()` sorts the list, and `len()` counts the items. Use `in` to check if an item is in the list.',
        'Список хранит много элементов в одной переменной: `fruits = ["apple", "melon", "grape"]`. Индексы начинаются с 0; `fruits[-1]` — последний элемент.\n\nПолезные методы: `append()` добавляет элемент, `remove()` удаляет, `sort()` сортирует, а `len()` считает элементы. Оператор `in` проверяет, есть ли элемент в списке.',
        'Рӯйхат бисёр унсурҳоро дар як тағйирёбанда нигоҳ медорад: `fruits = ["apple", "melon", "grape"]`. Индексҳо аз 0 оғоз мешаванд; `fruits[-1]` унсури охирин аст.\n\nУсулҳои фоиданок: `append()` унсур илова мекунад, `remove()` нест мекунад, `sort()` мураттаб мекунад ва `len()` унсурҳоро мешуморад. Бо `in` санҷед, ки унсур дар рӯйхат ҳаст ё не.'
      ],
      code: 'marks = [8, 10, 7, 9]\nmarks.append(6)\nmarks.sort()\nprint(marks)\nprint("Best mark:", marks[-1])\nprint("Number of marks:", len(marks))\nprint("Average:", sum(marks) / len(marks))\nprint(10 in marks)',
      q: [['Which method adds an item to the end of a list?', 'Какой метод добавляет элемент в конец списка?', 'Кадом усул унсурро ба охири рӯйхат илова мекунад?'],
        ['add()', 'push()', 'append()'], 2],
      x: [['Sort the list.', 'Отсортируйте список.', 'Рӯйхатро мураттаб кунед.'], 'marks.___()', ['sort']]
    },
    {
      t: ['Dictionaries', 'Словари', 'Луғатҳо'],
      b: [
        'A dictionary stores data as **key: value** pairs inside curly brackets: `student = {"name": "Ali", "grade": 6}`. Get a value with its key: `student["name"]`.\n\nAdd or change a value with `student["city"] = "Dushanbe"`. Loop through pairs with `for key, value in student.items():`.',
        'Словарь хранит данные в виде пар **ключ: значение** внутри фигурных скобок: `student = {"name": "Ali", "grade": 6}`. Значение получают по ключу: `student["name"]`.\n\nДобавить или изменить значение: `student["city"] = "Dushanbe"`. Перебрать пары: `for key, value in student.items():`.',
        'Луғат маълумотро ҳамчун ҷуфтҳои **калид: қимат** дар дохили қавсҳои фигурӣ нигоҳ медорад: `student = {"name": "Ali", "grade": 6}`. Қиматро бо калидаш мегиранд: `student["name"]`.\n\nИлова ё иваз кардани қимат: `student["city"] = "Dushanbe"`. Гузаштан аз ҷуфтҳо: `for key, value in student.items():`.'
      ],
      code: 'student = {"name": "Nigina", "grade": 6, "mark": 9}\nprint(student["name"])\nstudent["city"] = "Khujand"\nstudent["mark"] = 10\nfor key, value in student.items():\n    print(key, "->", value)',
      q: [['How do you get the value of the key "name"?', 'Как получить значение по ключу "name"?', 'Қимати калиди "name"-ро чӣ тавр мегиранд?'],
        ['student["name"]', 'student(name)', 'student.get[name]'], 0],
      x: [['Loop through keys and values.', 'Переберите ключи и значения.', 'Аз калидҳо ва қиматҳо гузаред.'], 'for k, v in student.___():', ['items']]
    },
    {
      t: ['Functions', 'Функции', 'Функсияҳо'],
      b: [
        'A function is defined with `def`, a name, brackets and a colon. The code inside is indented. Functions can take **parameters** and give back a value with `return`.\n\nParameters can have default values: `def greet(name="friend"):`.',
        'Функция объявляется с помощью `def`, имени, скобок и двоеточия. Код внутри пишется с отступом. Функции принимают **параметры** и возвращают значение с помощью `return`.\n\nУ параметров могут быть значения по умолчанию: `def greet(name="friend"):`.',
        'Функсия бо `def`, ном, қавсҳо ва ду нуқта эълон карда мешавад. Коди дохилӣ бо фосила навишта мешавад. Функсияҳо **параметрҳо** қабул мекунанд ва бо `return` қимат бармегардонанд.\n\nПараметрҳо метавонанд қимати пешфарз дошта бошанд: `def greet(name="friend"):`.'
      ],
      code: 'def greet(name="friend"):\n    print(f"Salom, {name}!")\n\ndef rectangle_area(width, height):\n    return width * height\n\ngreet("Behruz")\ngreet()\nprint(rectangle_area(5, 4))',
      q: [['Which keyword defines a function?', 'Какое ключевое слово объявляет функцию?', 'Кадом калимаи калидӣ функсияро эълон мекунад?'],
        ['function', 'def', 'func'], 1],
      x: [['Send the result back from the function.', 'Верните результат из функции.', 'Натиҷаро аз функсия баргардонед.'], 'def double(x):\n    ___ x * 2', ['return']]
    }
  ]
});
