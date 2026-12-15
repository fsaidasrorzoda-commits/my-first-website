ECO.course('sql', {
  name: 'SQL', icon: '🗄️', run: 'sql', full: true,
  desc: ['Query, filter and organize data in databases.', 'Запрашивайте и упорядочивайте данные в базах.', 'Додаҳоро дар пойгоҳҳо дархост ва мураттаб кунед.'],
  lessons: [
    {
      t: ['SQL Introduction', 'Введение в SQL', 'Муқаддима ба SQL'],
      b: [
        'SQL (Structured Query Language) is used to work with data in **databases**. A database stores data in **tables**, like a spreadsheet: each row is one record, each column is one field.\n\nOur editor has a demo school database with three tables: `Students`, `Courses` and `Enrollments`. Run the example to see all students. The database is restored every time you click Run.',
        'SQL (язык структурированных запросов) используется для работы с данными в **базах данных**. База хранит данные в **таблицах**, как электронная таблица: каждая строка — одна запись, каждый столбец — одно поле.\n\nВ нашем редакторе есть учебная школьная база с тремя таблицами: `Students`, `Courses` и `Enrollments`. Запустите пример, чтобы увидеть всех учеников. База восстанавливается при каждом нажатии «Запустить».',
        'SQL (забони дархостҳои сохторӣ) барои кор бо маълумот дар **пойгоҳҳои додаҳо** истифода мешавад. Пойгоҳ маълумотро дар **ҷадвалҳо** нигоҳ медорад, мисли ҷадвали электронӣ: ҳар сатр як сабт ва ҳар сутун як майдон аст.\n\nДар муҳаррири мо пойгоҳи таълимии мактабӣ бо се ҷадвал ҳаст: `Students`, `Courses` ва `Enrollments`. Мисолро иҷро кунед, то ҳамаи хонандагонро бинед. Пойгоҳ ҳар дафъае ки «Иҷро»-ро пахш мекунед, барқарор мешавад.'
      ],
      code: 'SELECT * FROM Students;',
      q: [['Where does a database store data?', 'Где база данных хранит данные?', 'Пойгоҳи додаҳо маълумотро дар куҷо нигоҳ медорад?'],
        [['In tables', 'В таблицах', 'Дар ҷадвалҳо'], ['In images', 'В изображениях', 'Дар тасвирҳо'], ['In emails', 'В письмах', 'Дар мактубҳо']], 0],
      x: [['Select every column.', 'Выберите все столбцы.', 'Ҳамаи сутунҳоро интихоб кунед.'], 'SELECT ___ FROM Students;', ['*']]
    },
    {
      t: ['SELECT', 'SELECT', 'SELECT'],
      b: [
        '`SELECT` reads data from a table. After `SELECT`, list the columns you want, separated by commas. After `FROM`, write the table name. `*` means all columns.\n\n`SELECT DISTINCT` returns only different values, without repeats.',
        '`SELECT` читает данные из таблицы. После `SELECT` перечислите нужные столбцы через запятую. После `FROM` напишите имя таблицы. `*` означает все столбцы.\n\n`SELECT DISTINCT` возвращает только разные значения, без повторов.',
        '`SELECT` маълумотро аз ҷадвал мехонад. Баъд аз `SELECT` сутунҳои лозимиро бо вергул нависед. Баъд аз `FROM` номи ҷадвалро нависед. `*` маънои ҳамаи сутунҳоро дорад.\n\n`SELECT DISTINCT` танҳо қиматҳои гуногунро, бе такрор, бармегардонад.'
      ],
      code: 'SELECT name, city FROM Students;\n\nSELECT DISTINCT city FROM Students;',
      q: [['Which keyword removes repeated values?', 'Какое ключевое слово убирает повторы?', 'Кадом калимаи калидӣ такрорҳоро нест мекунад?'],
        ['UNIQUE', 'DISTINCT', 'ONLY'], 1],
      x: [['Choose the table to read from.', 'Укажите, из какой таблицы читать.', 'Ҷадвалеро нишон диҳед, ки аз он хонда мешавад.'], 'SELECT name ___ Students;', ['FROM']]
    },
    {
      t: ['WHERE', 'WHERE', 'WHERE'],
      b: [
        '`WHERE` filters rows: only rows that meet the condition are returned. Text values go in single quotes: `WHERE city = \'Dushanbe\'`. Numbers do not need quotes.\n\nOperators: `=`, `<>` (not equal), `>`, `<`, `>=`, `<=`, `BETWEEN 10 AND 12`, `IN (\'Kulob\', \'Khujand\')`.',
        '`WHERE` фильтрует строки: возвращаются только строки, которые соответствуют условию. Текст пишется в одинарных кавычках: `WHERE city = \'Dushanbe\'`. Числа кавычки не требуют.\n\nОператоры: `=`, `<>` (не равно), `>`, `<`, `>=`, `<=`, `BETWEEN 10 AND 12`, `IN (\'Kulob\', \'Khujand\')`.',
        '`WHERE` сатрҳоро филтр мекунад: танҳо сатрҳое, ки ба шарт мувофиқанд, бармегарданд. Матн дар нохунаки якка навишта мешавад: `WHERE city = \'Dushanbe\'`. Ададҳо нохунак намехоҳанд.\n\nАмалгарҳо: `=`, `<>` (нобаробар), `>`, `<`, `>=`, `<=`, `BETWEEN 10 AND 12`, `IN (\'Kulob\', \'Khujand\')`.'
      ],
      code: "SELECT name, score FROM Students\nWHERE score >= 85;",
      q: [['How do you write the text Dushanbe in a condition?', 'Как записать текст Dushanbe в условии?', 'Матни Dushanbe-ро дар шарт чӣ тавр менависанд?'],
        ["'Dushanbe'", 'Dushanbe', '(Dushanbe)'], 0],
      x: [['Filter the rows.', 'Отфильтруйте строки.', 'Сатрҳоро филтр кунед.'], "SELECT * FROM Students ___ age = 12;", ['WHERE']]
    },
    {
      t: ['AND, OR, NOT', 'AND, OR, NOT', 'AND, OR, NOT'],
      b: [
        'Combine conditions in `WHERE`: `AND` needs **all** conditions to be true, `OR` needs **at least one**, and `NOT` reverses a condition.\n\nUse brackets to make the order clear: `WHERE (city = \'Kulob\' OR city = \'Bokhtar\') AND age > 11`.',
        'Условия в `WHERE` можно объединять: для `AND` должны быть истинны **все** условия, для `OR` — **хотя бы одно**, а `NOT` меняет условие на противоположное.\n\nИспользуйте скобки, чтобы порядок был понятен: `WHERE (city = \'Kulob\' OR city = \'Bokhtar\') AND age > 11`.',
        'Шартҳоро дар `WHERE` якҷоя кардан мумкин аст: барои `AND` **ҳамаи** шартҳо бояд дуруст бошанд, барои `OR` **ақаллан яке**, `NOT` бошад шартро баръакс мекунад.\n\nБарои равшан будани тартиб қавсҳоро истифода баред: `WHERE (city = \'Kulob\' OR city = \'Bokhtar\') AND age > 11`.'
      ],
      code: "SELECT name, city, age FROM Students\nWHERE (city = 'Dushanbe' OR city = 'Khujand') AND age >= 12;",
      q: [['Which operator needs only one condition to be true?', 'Для какого оператора достаточно одного истинного условия?', 'Барои кадом амалгар як шарти дуруст кифоя аст?'],
        ['AND', 'NOT', 'OR'], 2],
      x: [['Both conditions must be true.', 'Оба условия должны быть истинны.', 'Ҳарду шарт бояд дуруст бошанд.'], "WHERE age > 11 ___ score > 80", ['AND']]
    },
    {
      t: ['ORDER BY and LIMIT', 'ORDER BY и LIMIT', 'ORDER BY ва LIMIT'],
      b: [
        '`ORDER BY` sorts the result. `ASC` sorts from small to big (the default), `DESC` from big to small. You can sort by several columns: `ORDER BY city, name`.\n\n`LIMIT` returns only the first rows: `LIMIT 3` gives three rows.',
        '`ORDER BY` сортирует результат. `ASC` — от меньшего к большему (по умолчанию), `DESC` — от большего к меньшему. Можно сортировать по нескольким столбцам: `ORDER BY city, name`.\n\n`LIMIT` возвращает только первые строки: `LIMIT 3` даёт три строки.',
        '`ORDER BY` натиҷаро мураттаб мекунад. `ASC` аз хурд ба калон (бо нобаёнӣ), `DESC` аз калон ба хурд. Аз рӯи якчанд сутун мураттаб кардан мумкин аст: `ORDER BY city, name`.\n\n`LIMIT` танҳо сатрҳои аввалро бармегардонад: `LIMIT 3` се сатр медиҳад.'
      ],
      code: 'SELECT name, score FROM Students\nORDER BY score DESC\nLIMIT 3;',
      q: [['Which keyword sorts from big to small?', 'Какое слово сортирует от большего к меньшему?', 'Кадом калима аз калон ба хурд мураттаб мекунад?'],
        ['DESC', 'ASC', 'DOWN'], 0],
      x: [['Sort the students by name.', 'Отсортируйте учеников по имени.', 'Хонандагонро аз рӯи ном мураттаб кунед.'], 'SELECT * FROM Students ___ BY name;', ['ORDER']]
    },
    {
      t: ['LIKE', 'LIKE', 'LIKE'],
      b: [
        '`LIKE` searches for a pattern in text. `%` means "any number of characters" and `_` means "exactly one character".\n\n`\'A%\'` finds values that start with A. `\'%a\'` finds values that end with a. `\'%ur%\'` finds values that contain "ur".',
        '`LIKE` ищет шаблон в тексте. `%` означает «любое количество символов», а `_` — «ровно один символ».\n\n`\'A%\'` находит значения, начинающиеся с A. `\'%a\'` — оканчивающиеся на a. `\'%ur%\'` — содержащие "ur".',
        '`LIKE` дар матн намунаро ҷустуҷӯ мекунад. `%` маънои «ҳар миқдор аломат» ва `_` маънои «маҳз як аломат»-ро дорад.\n\n`\'A%\'` қиматҳоеро меёбад, ки бо A оғоз мешаванд. `\'%a\'` бо a тамом мешаванд. `\'%ur%\'` "ur"-ро доранд.'
      ],
      code: "SELECT name FROM Students\nWHERE name LIKE 'S%' OR name LIKE '%a';",
      q: [['What does % mean in LIKE?', 'Что означает % в LIKE?', '% дар LIKE чӣ маъно дорад?'],
        [['Exactly one character', 'Ровно один символ', 'Маҳз як аломат'], ['Any number of characters', 'Любое количество символов', 'Ҳар миқдор аломат'], ['A number from 0 to 9', 'Цифра от 0 до 9', 'Рақам аз 0 то 9']], 1],
      x: [['Find names that start with B.', 'Найдите имена, начинающиеся с B.', 'Номҳоеро ёбед, ки бо B оғоз мешаванд.'], "WHERE name LIKE '___'", ['B%']]
    },
    {
      t: ['INSERT INTO', 'INSERT INTO', 'INSERT INTO'],
      b: [
        '`INSERT INTO` adds a new row to a table. List the columns, then the values in the same order:\n\n`INSERT INTO Students (name, age, city, score) VALUES (\'Davron\', 11, \'Farkhor\', 77);`\n\nIn the example, we add a student and then select the table to see the new row.',
        '`INSERT INTO` добавляет новую строку в таблицу. Перечислите столбцы, а затем значения в том же порядке:\n\n`INSERT INTO Students (name, age, city, score) VALUES (\'Davron\', 11, \'Farkhor\', 77);`\n\nВ примере мы добавляем ученика, а затем выбираем таблицу, чтобы увидеть новую строку.',
        '`INSERT INTO` ба ҷадвал сатри нав илова мекунад. Сутунҳоро ва баъд қиматҳоро бо ҳамон тартиб нависед:\n\n`INSERT INTO Students (name, age, city, score) VALUES (\'Davron\', 11, \'Farkhor\', 77);`\n\nДар мисол мо хонандаеро илова карда, баъд ҷадвалро интихоб мекунем, то сатри навро бинем.'
      ],
      code: "INSERT INTO Students (name, age, city, score)\nVALUES ('Davron', 11, 'Farkhor', 77);\n\nSELECT * FROM Students;",
      q: [['Which keyword comes before the list of new values?', 'Какое слово стоит перед списком новых значений?', 'Кадом калима пеш аз рӯйхати қиматҳои нав меояд?'],
        ['DATA', 'INTO', 'VALUES'], 2],
      x: [['Add a new row.', 'Добавьте новую строку.', 'Сатри нав илова кунед.'], "___ INTO Courses (title, teacher) VALUES ('Art', 'Karimova');", ['INSERT']]
    },
    {
      t: ['UPDATE', 'UPDATE', 'UPDATE'],
      b: [
        '`UPDATE` changes existing rows. `SET` gives the new values, and `WHERE` chooses which rows to change.\n\n**Be careful:** without `WHERE`, every row in the table is changed!',
        '`UPDATE` изменяет существующие строки. `SET` задаёт новые значения, а `WHERE` выбирает, какие строки менять.\n\n**Осторожно:** без `WHERE` изменятся все строки таблицы!',
        '`UPDATE` сатрҳои мавҷударо тағйир медиҳад. `SET` қиматҳои навро медиҳад ва `WHERE` интихоб мекунад, ки кадом сатрҳо иваз шаванд.\n\n**Эҳтиёт шавед:** бе `WHERE` ҳамаи сатрҳои ҷадвал иваз мешаванд!'
      ],
      code: "UPDATE Students\nSET score = 95\nWHERE name = 'Rustam';\n\nSELECT name, score FROM Students;",
      q: [['What happens if UPDATE has no WHERE?', 'Что будет, если в UPDATE нет WHERE?', 'Агар дар UPDATE WHERE набошад, чӣ мешавад?'],
        [['Nothing changes', 'Ничего не изменится', 'Ҳеҷ чиз иваз намешавад'], ['Only the first row changes', 'Изменится только первая строка', 'Танҳо сатри аввал иваз мешавад'], ['Every row changes', 'Изменятся все строки', 'Ҳамаи сатрҳо иваз мешаванд']], 2],
      x: [['Give the new value.', 'Задайте новое значение.', 'Қимати навро диҳед.'], "UPDATE Students ___ age = 13 WHERE id = 2;", ['SET']]
    },
    {
      t: ['DELETE', 'DELETE', 'DELETE'],
      b: [
        '`DELETE FROM` removes rows from a table. Use `WHERE` to choose which rows to delete.\n\nLike `UPDATE`, a `DELETE` without `WHERE` removes **all** rows. In real databases there is no undo button, so always check your condition first with a `SELECT`.',
        '`DELETE FROM` удаляет строки из таблицы. С помощью `WHERE` выберите, какие строки удалить.\n\nКак и `UPDATE`, `DELETE` без `WHERE` удаляет **все** строки. В настоящих базах нет кнопки отмены, поэтому сначала проверьте условие запросом `SELECT`.',
        '`DELETE FROM` сатрҳоро аз ҷадвал нест мекунад. Бо `WHERE` интихоб кунед, ки кадом сатрҳо нест карда шаванд.\n\nМисли `UPDATE`, `DELETE` бе `WHERE` **ҳамаи** сатрҳоро нест мекунад. Дар пойгоҳҳои воқеӣ тугмаи бекоркунӣ нест, бинобар ин аввал шартро бо `SELECT` санҷед.'
      ],
      code: "DELETE FROM Students\nWHERE score < 70;\n\nSELECT name, score FROM Students;",
      q: [['How do you test which rows will be deleted?', 'Как проверить, какие строки удалятся?', 'Чӣ тавр месанҷанд, ки кадом сатрҳо нест мешаванд?'],
        [['Run SELECT with the same WHERE', 'Выполнить SELECT с тем же WHERE', 'SELECT-ро бо ҳамон WHERE иҷро кардан'], ['Run the DELETE command twice', 'Дважды выполнить команду DELETE', 'Фармони DELETE-ро ду бор иҷро кардан'], ['Delete the WHERE part first', 'Сначала удалить часть WHERE', 'Аввал қисми WHERE-ро нест кардан']], 0],
      x: [['Remove rows from a table.', 'Удалите строки из таблицы.', 'Сатрҳоро аз ҷадвал нест кунед.'], "___ FROM Students WHERE id = 8;", ['DELETE']]
    },
    {
      t: ['COUNT, AVG, MIN, MAX', 'COUNT, AVG, MIN, MAX', 'COUNT, AVG, MIN, MAX'],
      b: [
        'Aggregate functions calculate one value from many rows: `COUNT()` counts rows, `SUM()` adds values, `AVG()` finds the average, `MIN()` and `MAX()` find the smallest and biggest values.\n\nUse `AS` to give the result column a clear name: `SELECT AVG(score) AS average FROM Students;`.',
        'Агрегатные функции вычисляют одно значение по многим строкам: `COUNT()` считает строки, `SUM()` складывает, `AVG()` находит среднее, `MIN()` и `MAX()` — наименьшее и наибольшее значения.\n\nС помощью `AS` дайте столбцу результата понятное имя: `SELECT AVG(score) AS average FROM Students;`.',
        'Функсияҳои ҷамъбастӣ аз бисёр сатрҳо як қимат ҳисоб мекунанд: `COUNT()` сатрҳоро мешуморад, `SUM()` ҷамъ мекунад, `AVG()` миёнаро меёбад, `MIN()` ва `MAX()` хурдтарин ва калонтарин қиматҳоро меёбанд.\n\nБо `AS` ба сутуни натиҷа номи равшан диҳед: `SELECT AVG(score) AS average FROM Students;`.'
      ],
      code: 'SELECT COUNT(*) AS students,\n       ROUND(AVG(score), 1) AS average,\n       MIN(score) AS lowest,\n       MAX(score) AS highest\nFROM Students;',
      q: [['Which function finds the average?', 'Какая функция находит среднее?', 'Кадом функсия миёнаро меёбад?'],
        ['SUM()', 'AVG()', 'MID()'], 1],
      x: [['Count all rows.', 'Посчитайте все строки.', 'Ҳамаи сатрҳоро шуморед.'], 'SELECT ___(*) FROM Students;', ['COUNT']]
    },
    {
      t: ['GROUP BY', 'GROUP BY', 'GROUP BY'],
      b: [
        '`GROUP BY` puts rows with the same value into groups, so aggregate functions work for each group. For example, count students in each city.\n\nTo filter groups, use `HAVING` (not `WHERE`): `HAVING COUNT(*) > 1`.',
        '`GROUP BY` объединяет строки с одинаковым значением в группы, чтобы агрегатные функции считались для каждой группы. Например, количество учеников в каждом городе.\n\nДля фильтрации групп используйте `HAVING` (а не `WHERE`): `HAVING COUNT(*) > 1`.',
        '`GROUP BY` сатрҳоро бо қимати якхела ба гурӯҳҳо ҷамъ мекунад, то функсияҳои ҷамъбастӣ барои ҳар гурӯҳ ҳисоб шаванд. Масалан, шумораи хонандагон дар ҳар шаҳр.\n\nБарои филтри гурӯҳҳо `HAVING`-ро (на `WHERE`) истифода баред: `HAVING COUNT(*) > 1`.'
      ],
      code: 'SELECT city, COUNT(*) AS students, ROUND(AVG(score), 1) AS average\nFROM Students\nGROUP BY city\nORDER BY students DESC;',
      q: [['Which keyword filters groups?', 'Какое слово фильтрует группы?', 'Кадом калима гурӯҳҳоро филтр мекунад?'],
        ['WHERE', 'HAVING', 'FILTER'], 1],
      x: [['Group the rows by city.', 'Сгруппируйте строки по городу.', 'Сатрҳоро аз рӯи шаҳр гурӯҳбандӣ кунед.'], 'SELECT city, COUNT(*) FROM Students ___ BY city;', ['GROUP']]
    },
    {
      t: ['JOIN', 'JOIN', 'JOIN'],
      b: [
        '`JOIN` combines rows from two or more tables using a related column. Our `Enrollments` table connects students and courses: it has `student_id` and `course_id`.\n\n`INNER JOIN` returns rows that have a match in both tables. `LEFT JOIN` returns all rows from the left table, even without a match.',
        '`JOIN` объединяет строки двух или более таблиц по связанному столбцу. Наша таблица `Enrollments` связывает учеников и курсы: в ней есть `student_id` и `course_id`.\n\n`INNER JOIN` возвращает строки, у которых есть совпадение в обеих таблицах. `LEFT JOIN` возвращает все строки левой таблицы, даже без совпадения.',
        '`JOIN` сатрҳои ду ё зиёда ҷадвалро бо сутуни алоқаманд якҷоя мекунад. Ҷадвали `Enrollments`-и мо хонандагон ва курсҳоро мепайвандад: дар он `student_id` ва `course_id` ҳаст.\n\n`INNER JOIN` сатрҳоеро бармегардонад, ки дар ҳарду ҷадвал мувофиқат доранд. `LEFT JOIN` ҳамаи сатрҳои ҷадвали чапро, ҳатто бе мувофиқат, бармегардонад.'
      ],
      code: 'SELECT Students.name, Courses.title\nFROM Enrollments\nINNER JOIN Students ON Enrollments.student_id = Students.id\nINNER JOIN Courses ON Enrollments.course_id = Courses.id\nORDER BY Students.name;',
      q: [['Which JOIN keeps all rows from the left table?', 'Какой JOIN сохраняет все строки левой таблицы?', 'Кадом JOIN ҳамаи сатрҳои ҷадвали чапро нигоҳ медорад?'],
        ['INNER JOIN', 'LEFT JOIN', 'RIGHT ONLY'], 1],
      x: [['Write the word that gives the join condition.', 'Напишите слово, которое задаёт условие соединения.', 'Калимаеро нависед, ки шарти пайвастро медиҳад.'], 'JOIN Courses ___ Enrollments.course_id = Courses.id', ['ON']]
    },
    {
      t: ['CREATE TABLE', 'CREATE TABLE', 'CREATE TABLE'],
      b: [
        '`CREATE TABLE` makes a new table. For each column, give a name and a data type: `INTEGER` (whole numbers), `REAL` (decimal numbers), `TEXT` (text) or `DATE`.\n\n`PRIMARY KEY` marks a column that is unique for every row, usually `id`. `NOT NULL` means the column must always have a value. `DROP TABLE` deletes a whole table.',
        '`CREATE TABLE` создаёт новую таблицу. Для каждого столбца укажите имя и тип данных: `INTEGER` (целые числа), `REAL` (дробные), `TEXT` (текст) или `DATE`.\n\n`PRIMARY KEY` отмечает столбец, уникальный для каждой строки, обычно `id`. `NOT NULL` означает, что значение обязательно. `DROP TABLE` удаляет всю таблицу.',
        '`CREATE TABLE` ҷадвали нав месозад. Барои ҳар сутун ном ва навъи додаҳоро нишон диҳед: `INTEGER` (ададҳои бутун), `REAL` (ададҳои даҳӣ), `TEXT` (матн) ё `DATE`.\n\n`PRIMARY KEY` сутунеро қайд мекунад, ки барои ҳар сатр ягона аст, одатан `id`. `NOT NULL` маънои онро дорад, ки қимат ҳатмист. `DROP TABLE` тамоми ҷадвалро нест мекунад.'
      ],
      code: "CREATE TABLE Books (\n  id INTEGER PRIMARY KEY,\n  title TEXT NOT NULL,\n  author TEXT,\n  pages INTEGER\n);\n\nINSERT INTO Books (title, author, pages) VALUES ('Shahnameh', 'Ferdowsi', 990);\nINSERT INTO Books (title, author, pages) VALUES ('Gulistan', 'Saadi', 250);\n\nSELECT * FROM Books;",
      q: [['Which column property must be unique for every row?', 'Какое свойство столбца должно быть уникальным для каждой строки?', 'Кадом хосияти сутун бояд барои ҳар сатр ягона бошад?'],
        ['NOT NULL', 'PRIMARY KEY', 'FOREIGN KEY'], 1],
      x: [['Create a table.', 'Создайте таблицу.', 'Ҷадвал созед.'], '___ TABLE Pets (id INTEGER, name TEXT);', ['CREATE']]
    }
  ]
});
