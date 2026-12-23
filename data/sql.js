ECO.course("sql", {
 "name": "SQL",
 "icon": "🗄️",
 "run": "sql",
 "full": true,
 "desc": [
  "Learn SQL from the first SELECT to joins, views and window functions – and build a real school library database.",
  "Изучите SQL: от первого SELECT до JOIN, представлений и оконных функций – и создайте базу данных школьной библиотеки.",
  "SQL-ро аз аввалин SELECT то JOIN, VIEW ва функсияҳои равзанагӣ омӯзед ва пойгоҳи додаҳои китобхонаи мактабро созед."
 ],
 "lessons": [
  {
   "t": "SQL Introduction",
   "ch": "SQL Basics",
   "b": "**SQL** (Structured Query Language) is the language we use to talk to a **database**. Banks, shops, schools, Instagram and Telegram all keep their data in databases – and SQL is how they read and change it.\n\n## What is a database?\nA database keeps data in **tables**. A table looks like a sheet in Excel:\n- every **column** has a name and a type (name, age, city …)\n- every **row** is one record (one student, one product …)\n\n## Our practice database\nIn ECOCODE every SQL example runs on a small school database with three tables:\n- `Students` – id, name, age, city, score\n- `Courses` – id, title, teacher\n- `Enrollments` – student_id, course_id (which student studies which course)\n\n## Your first query\n```sql\nSELECT * FROM Students;\n```\nThis means: \"show **all** columns (`*`) from the table `Students`\".\n\n> SQL keywords are not case-sensitive: `select` works like `SELECT`. We write them in capitals so they are easy to see.",
   "code": "SELECT * FROM Students;",
   "ex": [
    [
     "Look at the other tables",
     "SELECT * FROM Courses;\nSELECT * FROM Enrollments;"
    ],
    [
     "Ask the database a small question",
     "SELECT 2 + 3 AS answer;"
    ]
   ],
   "x": [
    "Show all columns from the table Courses.",
    "SELECT ___ FROM Courses;",
    [
     "*"
    ]
   ],
   "xs": [
    [
     "Finish the query that reads the Students table.",
     "SELECT * ___ Students;",
     [
      "FROM",
      "from"
     ]
    ]
   ],
   "q": [
    "In a database table, what is one row?",
    [
     "The name of one column in the table",
     "One record, for example one student",
     "The whole database with all tables"
    ],
    1
   ]
  },
  {
   "t": "SQL Syntax",
   "ch": "SQL Basics",
   "b": "## A statement\nAn SQL command is called a **statement**. Most statements are made of keywords and names:\n\n```sql\nSELECT name, city FROM Students;\n```\n\n- `SELECT` – which columns you want\n- `FROM` – which table to read\n\n## Rules to remember\n- End each statement with a **semicolon** `;` – then you can run many statements together.\n- Text values go in **single quotes**: `'Dushanbe'`\n- Numbers have no quotes: `12`\n- Spaces and new lines do not matter, so long queries can be split into many lines.\n\n## Comments\n```sql\n-- this is a one-line comment\n/* this comment\n   can be many lines */\n```\nThe database ignores comments. Use them to explain your query.",
   "code": "-- Show names and cities\nSELECT name, city\nFROM Students;",
   "ex": [
    [
     "Two statements in one run",
     "SELECT title FROM Courses;\nSELECT name FROM Students;"
    ],
    [
     "A comment in the middle",
     "SELECT name /* the student */, score\nFROM Students;"
    ]
   ],
   "x": [
    "Which symbol ends an SQL statement?",
    "SELECT name FROM Students___",
    [
     ";"
    ]
   ],
   "xs": [
    [
     "Write a one-line comment.",
     "___ show all courses\nSELECT * FROM Courses;",
     [
      "--"
     ]
    ]
   ],
   "q": [
    "How do we write the text value Khujand in SQL?",
    [
     "(Khujand)",
     "#Khujand#",
     "'Khujand'"
    ],
    2
   ]
  },
  {
   "t": "SELECT",
   "ch": "SQL Basics",
   "b": "## Choose the columns\n`SELECT` decides which columns appear in the result:\n\n```sql\nSELECT column1, column2 FROM table_name;\n```\n\nWrite the column names separated by commas. They appear in the same order you write them.\n\n```sql\nSELECT score, name FROM Students;\n```\n\n## Calculations in SELECT\nYou can calculate new values for every row:\n\n```sql\nSELECT name, score + 5 FROM Students;\n```\n\n## SELECT *\n`*` means \"all columns\". It is quick for exploring, but in real programs it is better to list only the columns you need.",
   "code": "SELECT name, age FROM Students;",
   "ex": [
    [
     "Change the order of columns",
     "SELECT city, name, score FROM Students;"
    ],
    [
     "Bonus points for everyone",
     "SELECT name, score, score + 5 FROM Students;"
    ]
   ],
   "x": [
    "Show only the title and teacher columns.",
    "SELECT title, ___ FROM Courses;",
    [
     "teacher"
    ]
   ],
   "xs": [
    [
     "Show the name and the age of every student.",
     "SELECT name___ age FROM Students;",
     [
      ","
     ]
    ]
   ],
   "q": [
    "What does SELECT name, city FROM Students; return?",
    [
     "Two columns, name and city, for every student",
     "Only the first student with all of the columns",
     "Every column except the name and city columns"
    ],
    0
   ]
  },
  {
   "t": "SELECT DISTINCT",
   "ch": "SQL Basics",
   "b": "## Remove repeated values\nMany students live in the same city. This query shows Dushanbe three times:\n\n```sql\nSELECT city FROM Students;\n```\n\n`DISTINCT` shows each different value only once:\n\n```sql\nSELECT DISTINCT city FROM Students;\n```\n\n## DISTINCT with many columns\nWith two columns, a row is removed only when **both** values repeat:\n\n```sql\nSELECT DISTINCT city, age FROM Students;\n```\n\n## Count different values\n```sql\nSELECT COUNT(DISTINCT city) FROM Students;\n```",
   "code": "SELECT DISTINCT city FROM Students;",
   "ex": [
    [
     "Different ages",
     "SELECT DISTINCT age FROM Students;"
    ],
    [
     "How many different cities?",
     "SELECT COUNT(DISTINCT city) AS cities FROM Students;"
    ]
   ],
   "x": [
    "Show every city only once.",
    "SELECT ___ city FROM Students;",
    [
     "DISTINCT",
     "distinct"
    ]
   ],
   "xs": [
    [
     "Count the different ages.",
     "SELECT COUNT(DISTINCT ___) FROM Students;",
     [
      "age"
     ]
    ]
   ],
   "q": [
    "What does DISTINCT do?",
    [
     "It sorts the rows of the result by name",
     "It removes repeated rows from the result",
     "It deletes repeated rows from the table"
    ],
    1
   ]
  },
  {
   "t": "WHERE",
   "ch": "SQL Basics",
   "b": "## Filter rows\n`WHERE` keeps only the rows that match a condition:\n\n```sql\nSELECT * FROM Students WHERE city = 'Dushanbe';\n```\n\n## Comparison operators\n| Operator | Meaning |\n|---|---|\n| `=` | equal |\n| `<>` or `!=` | not equal |\n| `>` `<` | greater / less |\n| `>=` `<=` | greater or equal / less or equal |\n\n```sql\nSELECT name, score FROM Students WHERE score >= 90;\n```\n\n> Text needs quotes (`'Kulob'`), numbers do not (`12`).",
   "code": "SELECT name, score FROM Students WHERE score >= 90;",
   "ex": [
    [
     "Students from one city",
     "SELECT name FROM Students WHERE city = 'Khujand';"
    ],
    [
     "Everyone except 12-year-olds",
     "SELECT name, age FROM Students WHERE age <> 12;"
    ]
   ],
   "x": [
    "Show students older than 12.",
    "SELECT name FROM Students WHERE age ___ 12;",
    [
     ">"
    ]
   ],
   "xs": [
    [
     "Show the students who live in Kulob.",
     "SELECT name FROM Students ___ city = 'Kulob';",
     [
      "WHERE",
      "where"
     ]
    ]
   ],
   "q": [
    "Which operator means \"not equal\" in SQL?",
    [
     "=!",
     "><",
     "<>"
    ],
    2
   ]
  },
  {
   "t": "ORDER BY",
   "ch": "SQL Basics",
   "b": "## Sort the result\n`ORDER BY` sorts the rows:\n\n```sql\nSELECT name, score FROM Students ORDER BY score;\n```\n\n- `ASC` – from small to big (A → Z). This is the default.\n- `DESC` – from big to small (Z → A).\n\n```sql\nSELECT name, score FROM Students ORDER BY score DESC;\n```\n\n## Sort by many columns\n```sql\nSELECT name, city, score FROM Students\nORDER BY city ASC, score DESC;\n```\nFirst the rows are sorted by city. Rows with the same city are then sorted by score.\n\n## Order of the clauses\n`SELECT … FROM … WHERE … ORDER BY …` – `ORDER BY` always comes after `WHERE`.",
   "code": "SELECT name, score FROM Students ORDER BY score DESC;",
   "ex": [
    [
     "Names from A to Z",
     "SELECT name FROM Students ORDER BY name;"
    ],
    [
     "Sort by city, then by score",
     "SELECT name, city, score FROM Students ORDER BY city, score DESC;"
    ],
    [
     "Filter and sort",
     "SELECT name, score FROM Students WHERE city = 'Dushanbe' ORDER BY score DESC;"
    ]
   ],
   "x": [
    "Sort the students from the highest score to the lowest.",
    "SELECT name, score FROM Students ORDER BY score ___;",
    [
     "DESC",
     "desc"
    ]
   ],
   "xs": [
    [
     "Sort the courses by title.",
     "SELECT title FROM Courses ___ title;",
     [
      "ORDER BY",
      "order by"
     ]
    ]
   ],
   "q": [
    "What is the default sort order of ORDER BY?",
    [
     "ASC, from small to big",
     "DESC, from big to small",
     "Random, a new order each time"
    ],
    0
   ]
  },
  {
   "t": "AND, OR, NOT",
   "ch": "Filtering and Functions",
   "b": "## Combine conditions\n- `AND` – **both** conditions must be true\n- `OR` – **at least one** condition must be true\n- `NOT` – turns true into false\n\n```sql\nSELECT name FROM Students WHERE city = 'Dushanbe' AND score > 90;\nSELECT name FROM Students WHERE city = 'Kulob' OR city = 'Bokhtar';\nSELECT name FROM Students WHERE NOT city = 'Dushanbe';\n```\n\n## Use brackets\n`AND` is checked before `OR`. Use brackets to make your meaning clear:\n\n```sql\nSELECT name FROM Students\nWHERE (city = 'Kulob' OR city = 'Khujand') AND score > 80;\n```",
   "code": "SELECT name, city, score FROM Students\nWHERE city = 'Dushanbe' AND score > 90;",
   "ex": [
    [
     "OR",
     "SELECT name, city FROM Students WHERE city = 'Kulob' OR city = 'Bokhtar';"
    ],
    [
     "Brackets change the result",
     "SELECT name, city, score FROM Students\nWHERE (city = 'Kulob' OR city = 'Khujand') AND score > 80;"
    ],
    [
     "NOT",
     "SELECT name, city FROM Students WHERE NOT city = 'Dushanbe';"
    ]
   ],
   "x": [
    "Show students who are 12 years old AND have a score above 85.",
    "SELECT name FROM Students WHERE age = 12 ___ score > 85;",
    [
     "AND",
     "and"
    ]
   ],
   "xs": [
    [
     "Show students from Kulob or from Khujand.",
     "SELECT name FROM Students WHERE city = 'Kulob' ___ city = 'Khujand';",
     [
      "OR",
      "or"
     ]
    ]
   ],
   "q": [
    "When is a condition with AND true?",
    [
     "When at least one part is true",
     "Only when both parts are true",
     "When both parts are false"
    ],
    1
   ]
  },
  {
   "t": "IN and BETWEEN",
   "ch": "Filtering and Functions",
   "b": "## IN – one of a list\nInstead of many `OR`s, write a list:\n\n```sql\nSELECT name, city FROM Students\nWHERE city IN ('Kulob', 'Khujand', 'Bokhtar');\n```\n\n`NOT IN` keeps rows that are **not** in the list.\n\n## BETWEEN – inside a range\n```sql\nSELECT name, score FROM Students WHERE score BETWEEN 80 AND 95;\n```\n\n`BETWEEN` includes both ends: 80 and 95 are inside the range. It works with numbers, text and dates.",
   "code": "SELECT name, city FROM Students WHERE city IN ('Kulob', 'Khujand');",
   "ex": [
    [
     "NOT IN",
     "SELECT name, city FROM Students WHERE city NOT IN ('Dushanbe');"
    ],
    [
     "BETWEEN",
     "SELECT name, score FROM Students WHERE score BETWEEN 80 AND 95 ORDER BY score;"
    ],
    [
     "Names from A to M",
     "SELECT name FROM Students WHERE name BETWEEN 'A' AND 'M';"
    ]
   ],
   "x": [
    "Show students whose age is 11 or 13.",
    "SELECT name, age FROM Students WHERE age ___ (11, 13);",
    [
     "IN",
     "in"
    ]
   ],
   "xs": [
    [
     "Show scores from 60 to 80.",
     "SELECT name, score FROM Students WHERE score BETWEEN 60 ___ 80;",
     [
      "AND",
      "and"
     ]
    ]
   ],
   "q": [
    "Does score BETWEEN 80 AND 95 include a score of 95?",
    [
     "No, the ends are not included",
     "Only when the score is exactly 80",
     "Yes, both ends are included"
    ],
    2
   ]
  },
  {
   "t": "LIKE and Wildcards",
   "ch": "Filtering and Functions",
   "b": "## Search in text\n`LIKE` finds text that matches a **pattern**:\n\n| Wildcard | Meaning |\n|---|---|\n| `%` | any number of characters (also zero) |\n| `_` | exactly one character |\n\n```sql\nSELECT name FROM Students WHERE name LIKE 'S%';   -- starts with S\nSELECT name FROM Students WHERE name LIKE '%a';   -- ends with a\nSELECT name FROM Students WHERE name LIKE '%ru%'; -- contains ru\nSELECT name FROM Students WHERE name LIKE '_li';  -- 3 letters, ends with li\n```\n\n> In our database (SQLite) `LIKE` does not care about capital letters: `'s%'` also finds Sitora.",
   "code": "SELECT name FROM Students WHERE name LIKE 'S%';",
   "ex": [
    [
     "Names that end with a",
     "SELECT name FROM Students WHERE name LIKE '%a';"
    ],
    [
     "Names that contain \"ru\"",
     "SELECT name FROM Students WHERE name LIKE '%ru%';"
    ],
    [
     "NOT LIKE",
     "SELECT title FROM Courses WHERE title NOT LIKE '%s';"
    ]
   ],
   "x": [
    "Find names that start with the letter M.",
    "SELECT name FROM Students WHERE name LIKE 'M___';",
    [
     "%"
    ]
   ],
   "xs": [
    [
     "Find cities that contain \"ul\".",
     "SELECT DISTINCT city FROM Students WHERE city ___ '%ul%';",
     [
      "LIKE",
      "like"
     ]
    ]
   ],
   "q": [
    "Which pattern finds text that ENDS with \"ov\"?",
    [
     "'%ov'",
     "'ov%'",
     "'_ov_'"
    ],
    0
   ]
  },
  {
   "t": "NULL Values",
   "ch": "Filtering and Functions",
   "b": "## What is NULL?\n`NULL` means **\"no value\"** – the value is unknown or missing. It is not zero and not empty text.\n\n## Test for NULL\nYou cannot use `=` with NULL. Use `IS NULL` and `IS NOT NULL`:\n\n```sql\nSELECT * FROM Pets WHERE owner IS NULL;\n```\n\n## Replace NULL\n`COALESCE(a, b)` gives the first value that is not NULL:\n\n```sql\nSELECT name, COALESCE(owner, 'nobody') FROM Pets;\n```\n\n> The examples below first create a small table `Pets` with some missing values.",
   "code": "CREATE TABLE Pets (name TEXT, owner TEXT);\nINSERT INTO Pets VALUES ('Rex', 'Ali'), ('Mimi', NULL), ('Tom', 'Zarina');\nSELECT * FROM Pets WHERE owner IS NULL;",
   "ex": [
    [
     "IS NOT NULL",
     "CREATE TABLE Pets (name TEXT, owner TEXT);\nINSERT INTO Pets VALUES ('Rex', 'Ali'), ('Mimi', NULL), ('Tom', 'Zarina');\nSELECT name FROM Pets WHERE owner IS NOT NULL;"
    ],
    [
     "= NULL never works",
     "CREATE TABLE Pets (name TEXT, owner TEXT);\nINSERT INTO Pets VALUES ('Rex', 'Ali'), ('Mimi', NULL);\nSELECT name FROM Pets WHERE owner = NULL;   -- no rows!"
    ],
    [
     "COALESCE",
     "CREATE TABLE Pets (name TEXT, owner TEXT);\nINSERT INTO Pets VALUES ('Rex', 'Ali'), ('Mimi', NULL);\nSELECT name, COALESCE(owner, 'nobody') AS owner FROM Pets;"
    ]
   ],
   "x": [
    "Find pets that have no owner.",
    "SELECT name FROM Pets WHERE owner IS ___;",
    [
     "NULL",
     "null"
    ]
   ],
   "xs": [
    [
     "Find pets that have an owner.",
     "SELECT name FROM Pets WHERE owner IS ___ NULL;",
     [
      "NOT",
      "not"
     ]
    ]
   ],
   "q": [
    "Which condition correctly finds missing values?",
    [
     "owner = NULL",
     "owner IS NULL",
     "owner == NULL"
    ],
    1
   ]
  },
  {
   "t": "LIMIT and OFFSET",
   "ch": "Filtering and Functions",
   "b": "## Only the first rows\n`LIMIT` gives only a certain number of rows:\n\n```sql\nSELECT name, score FROM Students ORDER BY score DESC LIMIT 3;\n```\nThis is the \"top 3\" query.\n\n## Skip rows\n`OFFSET` skips rows before it starts:\n\n```sql\nSELECT name FROM Students ORDER BY name LIMIT 3 OFFSET 3;\n```\nThis shows rows 4, 5 and 6 – useful for pages (page 1, page 2 …).\n\n> Other databases write it differently: SQL Server uses `TOP 3`, Oracle uses `FETCH FIRST 3 ROWS ONLY`.",
   "code": "SELECT name, score FROM Students ORDER BY score DESC LIMIT 3;",
   "ex": [
    [
     "The lowest score",
     "SELECT name, score FROM Students ORDER BY score LIMIT 1;"
    ],
    [
     "Page 2 (3 rows per page)",
     "SELECT name FROM Students ORDER BY name LIMIT 3 OFFSET 3;"
    ]
   ],
   "x": [
    "Show only the first 2 courses.",
    "SELECT title FROM Courses ___ 2;",
    [
     "LIMIT",
     "limit"
    ]
   ],
   "xs": [
    [
     "Skip the first 4 students.",
     "SELECT name FROM Students ORDER BY id LIMIT 4 ___ 4;",
     [
      "OFFSET",
      "offset"
     ]
    ]
   ],
   "q": [
    "How do you get the 3 best scores?",
    [
     "ORDER BY score ASC LIMIT 3",
     "LIMIT 3 WHERE score is the best",
     "ORDER BY score DESC LIMIT 3"
    ],
    2
   ]
  },
  {
   "t": "Aliases",
   "ch": "Filtering and Functions",
   "b": "## Give a new name\n`AS` gives a column or table a temporary name – an **alias**:\n\n```sql\nSELECT name AS student, score AS points FROM Students;\n```\n\nAliases make results easy to read, especially for calculated columns:\n\n```sql\nSELECT name, score * 10 AS percent FROM Students;\n```\n\n## Table aliases\nA short name for a table saves typing (very useful in joins later):\n\n```sql\nSELECT s.name, s.city FROM Students AS s;\n```\n\nIf the alias has a space, put it in double quotes: `AS \"Student name\"`.",
   "code": "SELECT name AS student, score AS points FROM Students;",
   "ex": [
    [
     "Alias for a calculation",
     "SELECT name, score / 10.0 AS mark_10 FROM Students;"
    ],
    [
     "Alias with a space",
     "SELECT title AS \"Course name\", teacher AS \"Teacher\" FROM Courses;"
    ],
    [
     "Table alias",
     "SELECT s.name, s.city FROM Students AS s WHERE s.age = 13;"
    ]
   ],
   "x": [
    "Call the column name \"pupil\".",
    "SELECT name ___ pupil FROM Students;",
    [
     "AS",
     "as"
    ]
   ],
   "xs": [
    [
     "Use the short name c for the table Courses.",
     "SELECT c.title FROM Courses AS ___;",
     [
      "c"
     ]
    ]
   ],
   "q": [
    "Does an alias change the column name in the table?",
    [
     "No, it changes only the name in the result",
     "Yes, the table column gets the new name",
     "Yes, but only until the database restarts"
    ],
    0
   ]
  },
  {
   "t": "Text Functions",
   "ch": "Filtering and Functions",
   "b": "## Change text\n| Function | Result |\n|---|---|\n| `UPPER(text)` | capital letters |\n| `LOWER(text)` | small letters |\n| `LENGTH(text)` | number of characters |\n| `SUBSTR(text, start, count)` | part of the text |\n| `REPLACE(text, old, new)` | replace a part |\n| `TRIM(text)` | remove spaces at the ends |\n\n## Join text\n`||` joins text together (in SQLite and PostgreSQL):\n\n```sql\nSELECT name || ' from ' || city AS info FROM Students;\n```\n\n> MySQL uses `CONCAT(a, b)` instead of `||`.",
   "code": "SELECT UPPER(name), LENGTH(name) FROM Students;",
   "ex": [
    [
     "Join text",
     "SELECT name || ' from ' || city AS info FROM Students;"
    ],
    [
     "The first 3 letters",
     "SELECT name, SUBSTR(name, 1, 3) AS short FROM Students;"
    ],
    [
     "Replace part of the text",
     "SELECT title, REPLACE(title, 'ICT', 'Computer Science') AS new_title FROM Courses;"
    ]
   ],
   "x": [
    "Show every city in capital letters.",
    "SELECT ___(city) FROM Students;",
    [
     "UPPER",
     "upper"
    ]
   ],
   "xs": [
    [
     "Show how many letters each name has.",
     "SELECT name, ___(name) FROM Students;",
     [
      "LENGTH",
      "length"
     ]
    ]
   ],
   "q": [
    "What does LOWER('SQL') return?",
    [
     "'SQL'",
     "'sql'",
     "3"
    ],
    1
   ]
  },
  {
   "t": "Number Functions",
   "ch": "Filtering and Functions",
   "b": "## Maths in SQL\nYou can use `+ - * /` and `%` (remainder) in queries.\n\n| Function | Result |\n|---|---|\n| `ROUND(x, n)` | round to n digits |\n| `ABS(x)` | number without minus |\n| `MAX(a, b)` / `MIN(a, b)` | the bigger / smaller of two |\n\n## Integer division\nIn SQLite `7 / 2` gives `3`, because both numbers are whole numbers. Write `7 / 2.0` to get `3.5`.\n\n```sql\nSELECT 7 / 2, 7 / 2.0, 7 % 2;\n```",
   "code": "SELECT name, score, ROUND(score / 10.0, 1) AS mark FROM Students;",
   "ex": [
    [
     "Integer and decimal division",
     "SELECT 7 / 2 AS whole, 7 / 2.0 AS decimal, 7 % 2 AS remainder;"
    ],
    [
     "Even ids",
     "SELECT id, name FROM Students WHERE id % 2 = 0;"
    ],
    [
     "How far from 100?",
     "SELECT name, 100 - score AS missing, ABS(score - 80) AS distance_from_80 FROM Students;"
    ]
   ],
   "x": [
    "Round the number to 1 digit after the point.",
    "SELECT ___(score / 7.0, 1) FROM Students;",
    [
     "ROUND",
     "round"
    ]
   ],
   "xs": [
    [
     "Show the remainder of id divided by 3.",
     "SELECT id ___ 3 FROM Students;",
     [
      "%"
     ]
    ]
   ],
   "q": [
    "In SQLite, what is the result of 9 / 2?",
    [
     "4.5",
     "5",
     "4"
    ],
    2
   ]
  },
  {
   "t": "CASE",
   "ch": "Filtering and Functions",
   "b": "## if … then … else in SQL\n`CASE` chooses a value by condition:\n\n```sql\nSELECT name, score,\n  CASE\n    WHEN score >= 90 THEN 'Excellent'\n    WHEN score >= 70 THEN 'Good'\n    ELSE 'Needs help'\n  END AS level\nFROM Students;\n```\n\n- The first `WHEN` that is true wins.\n- `ELSE` is used when no `WHEN` is true. Without `ELSE` the result is `NULL`.\n- Always finish with `END`.",
   "code": "SELECT name, score,\n  CASE\n    WHEN score >= 90 THEN 'Excellent'\n    WHEN score >= 70 THEN 'Good'\n    ELSE 'Needs help'\n  END AS level\nFROM Students;",
   "ex": [
    [
     "CASE with one column",
     "SELECT name, city,\n  CASE city WHEN 'Dushanbe' THEN 'Capital' ELSE 'Region' END AS place\nFROM Students;"
    ],
    [
     "CASE in ORDER BY",
     "SELECT name, city FROM Students\nORDER BY CASE WHEN city = 'Kulob' THEN 0 ELSE 1 END, name;"
    ]
   ],
   "x": [
    "Finish the CASE expression.",
    "SELECT name, CASE WHEN age >= 13 THEN 'teen' ELSE 'child' ___ FROM Students;",
    [
     "END",
     "end"
    ]
   ],
   "xs": [
    [
     "Add the value for the other rows.",
     "SELECT name, CASE WHEN score > 80 THEN 'top' ___ 'other' END FROM Students;",
     [
      "ELSE",
      "else"
     ]
    ]
   ],
   "q": [
    "What does CASE return when no WHEN is true and there is no ELSE?",
    [
     "NULL",
     "0",
     "An error message"
    ],
    0
   ]
  },
  {
   "t": "COUNT, SUM and AVG",
   "ch": "Grouping Data",
   "b": "## Aggregate functions\nThese functions take **many rows** and return **one value**:\n\n| Function | Result |\n|---|---|\n| `COUNT(*)` | number of rows |\n| `COUNT(column)` | number of values that are not NULL |\n| `SUM(column)` | total |\n| `AVG(column)` | average |\n\n```sql\nSELECT COUNT(*) AS students, SUM(score) AS total, AVG(score) AS average\nFROM Students;\n```\n\n## With WHERE\n`WHERE` filters first, then the function counts:\n\n```sql\nSELECT COUNT(*) FROM Students WHERE city = 'Dushanbe';\n```",
   "code": "SELECT COUNT(*) AS students, SUM(score) AS total, ROUND(AVG(score), 1) AS average\nFROM Students;",
   "ex": [
    [
     "Count with a condition",
     "SELECT COUNT(*) AS from_dushanbe FROM Students WHERE city = 'Dushanbe';"
    ],
    [
     "How many enrollments?",
     "SELECT COUNT(*) AS enrollments FROM Enrollments;"
    ]
   ],
   "x": [
    "Count all students.",
    "SELECT ___(*) FROM Students;",
    [
     "COUNT",
     "count"
    ]
   ],
   "xs": [
    [
     "Show the average score.",
     "SELECT ___(score) FROM Students;",
     [
      "AVG",
      "avg"
     ]
    ]
   ],
   "q": [
    "What does SUM(score) return?",
    [
     "The number of the scores",
     "The total of all scores",
     "The biggest of the scores"
    ],
    1
   ]
  },
  {
   "t": "MIN and MAX",
   "ch": "Grouping Data",
   "b": "## The smallest and the biggest\n```sql\nSELECT MIN(score) AS lowest, MAX(score) AS highest FROM Students;\n```\n\n`MIN` and `MAX` also work with text (alphabet order) and dates.\n\n## Who has the best score?\nAn aggregate gives the value, but not the name. To get the whole row, sort and take one:\n\n```sql\nSELECT name, score FROM Students ORDER BY score DESC LIMIT 1;\n```\n\nLater you will learn another way with a **subquery**.",
   "code": "SELECT MIN(score) AS lowest, MAX(score) AS highest FROM Students;",
   "ex": [
    [
     "Youngest and oldest age",
     "SELECT MIN(age) AS youngest, MAX(age) AS oldest FROM Students;"
    ],
    [
     "First and last name in the alphabet",
     "SELECT MIN(name), MAX(name) FROM Students;"
    ],
    [
     "The best student",
     "SELECT name, score FROM Students ORDER BY score DESC LIMIT 1;"
    ]
   ],
   "x": [
    "Show the highest score.",
    "SELECT ___(score) FROM Students;",
    [
     "MAX",
     "max"
    ]
   ],
   "xs": [
    [
     "Show the lowest age.",
     "SELECT ___(age) FROM Students;",
     [
      "MIN",
      "min"
     ]
    ]
   ],
   "q": [
    "What does MAX(name) return?",
    [
     "The longest name in the whole table",
     "The name of the best student",
     "The name that comes last in the alphabet"
    ],
    2
   ]
  },
  {
   "t": "GROUP BY",
   "ch": "Grouping Data",
   "b": "## One result per group\n`GROUP BY` puts rows with the same value into **groups**. Then an aggregate function works on each group:\n\n```sql\nSELECT city, COUNT(*) AS students\nFROM Students\nGROUP BY city;\n```\n\nResult: one row for each city.\n\n## Many functions at once\n```sql\nSELECT city, COUNT(*), ROUND(AVG(score), 1), MAX(score)\nFROM Students\nGROUP BY city;\n```\n\n## Rule\nEvery column in `SELECT` must be either in `GROUP BY` or inside an aggregate function.",
   "code": "SELECT city, COUNT(*) AS students\nFROM Students\nGROUP BY city;",
   "ex": [
    [
     "Average score in each city",
     "SELECT city, ROUND(AVG(score), 1) AS average\nFROM Students\nGROUP BY city\nORDER BY average DESC;"
    ],
    [
     "Students of each age",
     "SELECT age, COUNT(*) AS students, MAX(score) AS best\nFROM Students\nGROUP BY age;"
    ],
    [
     "How many courses does each student take?",
     "SELECT student_id, COUNT(*) AS courses\nFROM Enrollments\nGROUP BY student_id;"
    ]
   ],
   "x": [
    "Count students in every city.",
    "SELECT city, COUNT(*) FROM Students ___ city;",
    [
     "GROUP BY",
     "group by"
    ]
   ],
   "xs": [
    [
     "Show the best score of each age group.",
     "SELECT age, ___(score) FROM Students GROUP BY age;",
     [
      "MAX",
      "max"
     ]
    ]
   ],
   "q": [
    "SELECT city, COUNT(*) FROM Students GROUP BY city returns…",
    [
     "One row for every different city",
     "One row for every student",
     "One single row with a number"
    ],
    0
   ]
  },
  {
   "t": "HAVING",
   "ch": "Grouping Data",
   "b": "## Filter the groups\n`WHERE` filters **rows** before grouping. `HAVING` filters **groups** after grouping:\n\n```sql\nSELECT city, COUNT(*) AS students\nFROM Students\nGROUP BY city\nHAVING COUNT(*) >= 2;\n```\n\n## WHERE and HAVING together\n```sql\nSELECT city, AVG(score)\nFROM Students\nWHERE age >= 12\nGROUP BY city\nHAVING AVG(score) > 70;\n```\n\n## The full order\n`SELECT … FROM … WHERE … GROUP BY … HAVING … ORDER BY … LIMIT …`",
   "code": "SELECT city, COUNT(*) AS students\nFROM Students\nGROUP BY city\nHAVING COUNT(*) >= 2;",
   "ex": [
    [
     "Cities with a high average",
     "SELECT city, ROUND(AVG(score), 1) AS average\nFROM Students\nGROUP BY city\nHAVING AVG(score) > 80;"
    ],
    [
     "WHERE, GROUP BY and HAVING",
     "SELECT city, COUNT(*) AS older_students\nFROM Students\nWHERE age >= 12\nGROUP BY city\nHAVING COUNT(*) > 1;"
    ],
    [
     "Students who take 3 or more courses",
     "SELECT student_id, COUNT(*) AS courses\nFROM Enrollments\nGROUP BY student_id\nHAVING COUNT(*) >= 3;"
    ]
   ],
   "x": [
    "Keep only groups with more than 1 student.",
    "SELECT city, COUNT(*) FROM Students GROUP BY city ___ COUNT(*) > 1;",
    [
     "HAVING",
     "having"
    ]
   ],
   "xs": [
    [
     "Which keyword filters rows BEFORE grouping?",
     "SELECT city, COUNT(*) FROM Students ___ score > 60 GROUP BY city;",
     [
      "WHERE",
      "where"
     ]
    ]
   ],
   "q": [
    "What is the difference between WHERE and HAVING?",
    [
     "WHERE filters groups, HAVING filters rows",
     "WHERE filters rows, HAVING filters groups",
     "There is no difference between them"
    ],
    1
   ]
  },
  {
   "t": "Data Types",
   "ch": "Tables and Design",
   "b": "## Every column has a type\nThe type says what kind of value the column keeps.\n\n| Type | For | Example |\n|---|---|---|\n| `INTEGER` | whole numbers | 12, -5 |\n| `REAL` | decimal numbers | 3.75 |\n| `TEXT` | text | 'Ali' |\n| `DATE` | dates (stored as text in SQLite) | '2026-09-01' |\n| `BOOLEAN` | true / false (1 / 0 in SQLite) | 1 |\n\n## Other databases\nMySQL and PostgreSQL have more exact types: `VARCHAR(50)` (text up to 50 characters), `DECIMAL(10,2)` (money), `TIMESTAMP` and more. The idea is the same.\n\n## typeof()\nSQLite can tell you the type of a value:\n\n```sql\nSELECT typeof(12), typeof(3.5), typeof('hi'), typeof(NULL);\n```",
   "code": "SELECT typeof(12), typeof(3.5), typeof('hi'), typeof(NULL);",
   "ex": [
    [
     "Types of our columns",
     "SELECT name, typeof(name), age, typeof(age) FROM Students LIMIT 2;"
    ],
    [
     "CAST changes the type",
     "SELECT CAST('42' AS INTEGER) + 1 AS number, CAST(7 AS REAL) / 2 AS half;"
    ]
   ],
   "x": [
    "Which type keeps whole numbers?",
    "CREATE TABLE T (pages ___);",
    [
     "INTEGER",
     "integer",
     "INT",
     "int"
    ]
   ],
   "xs": [
    [
     "Which type keeps text?",
     "CREATE TABLE T (title ___);",
     [
      "TEXT",
      "text",
      "VARCHAR(100)"
     ]
    ]
   ],
   "q": [
    "Which type is best for a price like 12.50?",
    [
     "TEXT (or VARCHAR)",
     "DATE (or TIME)",
     "REAL (or DECIMAL)"
    ],
    2
   ]
  },
  {
   "t": "CREATE TABLE",
   "ch": "Tables and Design",
   "b": "## Make a new table\n```sql\nCREATE TABLE Books (\n  id INTEGER PRIMARY KEY,\n  title TEXT,\n  author TEXT,\n  pages INTEGER\n);\n```\n\n- the table name comes after `CREATE TABLE`\n- inside the brackets: `column_name TYPE`, separated by commas\n\n## Only if it does not exist\n```sql\nCREATE TABLE IF NOT EXISTS Books (...);\n```\nThis does not give an error when the table is already there.\n\n## Copy a table from a query\n```sql\nCREATE TABLE TopStudents AS\nSELECT name, score FROM Students WHERE score >= 90;\n```",
   "code": "CREATE TABLE Books (\n  id INTEGER PRIMARY KEY,\n  title TEXT,\n  author TEXT,\n  pages INTEGER\n);\nINSERT INTO Books (title, author, pages) VALUES ('Shahnameh', 'Ferdowsi', 990);\nSELECT * FROM Books;",
   "ex": [
    [
     "IF NOT EXISTS",
     "CREATE TABLE IF NOT EXISTS Students (id INTEGER);\nSELECT COUNT(*) AS still_8_students FROM Students;"
    ],
    [
     "A table from a query",
     "CREATE TABLE TopStudents AS\nSELECT name, score FROM Students WHERE score >= 90;\nSELECT * FROM TopStudents;"
    ]
   ],
   "x": [
    "Create a table called Teachers.",
    "___ TABLE Teachers (id INTEGER, name TEXT);",
    [
     "CREATE",
     "create"
    ]
   ],
   "xs": [
    [
     "Do not give an error if the table already exists.",
     "CREATE TABLE IF NOT ___ Teachers (id INTEGER);",
     [
      "EXISTS",
      "exists"
     ]
    ]
   ],
   "q": [
    "What separates the columns inside CREATE TABLE ( … )?",
    [
     "Commas",
     "Semicolons",
     "New lines only"
    ],
    0
   ]
  },
  {
   "t": "Constraints",
   "ch": "Tables and Design",
   "b": "## Rules for the data\n**Constraints** stop wrong data from getting into a table:\n\n| Constraint | Rule |\n|---|---|\n| `PRIMARY KEY` | a unique id for each row |\n| `NOT NULL` | the value cannot be empty |\n| `UNIQUE` | no two rows with the same value |\n| `DEFAULT x` | value x when nothing is given |\n| `CHECK (condition)` | the value must pass the condition |\n\n```sql\nCREATE TABLE Users (\n  id INTEGER PRIMARY KEY,\n  login TEXT NOT NULL UNIQUE,\n  age INTEGER CHECK (age >= 7),\n  role TEXT DEFAULT 'student'\n);\n```\n\n## AUTOINCREMENT\nIn SQLite an `INTEGER PRIMARY KEY` gets the next number automatically when you do not give an id. MySQL writes `AUTO_INCREMENT`, PostgreSQL uses `SERIAL`.",
   "code": "CREATE TABLE Users (\n  id INTEGER PRIMARY KEY,\n  login TEXT NOT NULL UNIQUE,\n  age INTEGER CHECK (age >= 7),\n  role TEXT DEFAULT 'student'\n);\nINSERT INTO Users (login, age) VALUES ('ali12', 12);\nINSERT INTO Users (login, age, role) VALUES ('saidova', 30, 'teacher');\nSELECT * FROM Users;",
   "ex": [
    [
     "UNIQUE stops a copy",
     "CREATE TABLE Users (id INTEGER PRIMARY KEY, login TEXT UNIQUE);\nINSERT INTO Users (login) VALUES ('ali12');\nINSERT INTO Users (login) VALUES ('ali12');   -- error!"
    ],
    [
     "CHECK stops a wrong value",
     "CREATE TABLE Users (id INTEGER PRIMARY KEY, age INTEGER CHECK (age >= 7));\nINSERT INTO Users (age) VALUES (3);   -- error!"
    ]
   ],
   "x": [
    "The login must never be empty.",
    "CREATE TABLE U (login TEXT NOT ___);",
    [
     "NULL",
     "null"
    ]
   ],
   "xs": [
    [
     "Give the column a value when none is given.",
     "CREATE TABLE U (role TEXT ___ 'student');",
     [
      "DEFAULT",
      "default"
     ]
    ]
   ],
   "q": [
    "Which constraint makes sure no two rows have the same email?",
    [
     "DEFAULT",
     "UNIQUE",
     "NOT NULL"
    ],
    1
   ]
  },
  {
   "t": "Primary and Foreign Keys",
   "ch": "Tables and Design",
   "b": "## Primary key\nA **primary key** is a column that identifies each row. It is unique and never NULL – like a passport number.\n\n## Foreign key\nA **foreign key** is a column that points to the primary key of **another** table. It connects tables:\n\n```sql\nCREATE TABLE Marks (\n  id INTEGER PRIMARY KEY,\n  student_id INTEGER REFERENCES Students(id),\n  mark INTEGER\n);\n```\n\n`Marks.student_id` must be an id from `Students`.\n\n## Why many tables?\nInstead of writing the student name again in every mark, we keep the name **once** in `Students` and only the number in `Marks`. This is called **normalization** – less repeated data, fewer mistakes.\n\n> In SQLite, foreign keys are checked only after `PRAGMA foreign_keys = ON;`.",
   "code": "PRAGMA foreign_keys = ON;\nCREATE TABLE Marks (\n  id INTEGER PRIMARY KEY,\n  student_id INTEGER REFERENCES Students(id),\n  mark INTEGER\n);\nINSERT INTO Marks (student_id, mark) VALUES (1, 9), (2, 10), (1, 8);\nSELECT * FROM Marks;",
   "ex": [
    [
     "A wrong student id is not allowed",
     "PRAGMA foreign_keys = ON;\nCREATE TABLE Marks (student_id INTEGER REFERENCES Students(id), mark INTEGER);\nINSERT INTO Marks VALUES (99, 7);   -- error! there is no student 99"
    ],
    [
     "Our Enrollments table connects two tables",
     "SELECT * FROM Enrollments LIMIT 5;"
    ]
   ],
   "x": [
    "Point the column to the Courses table.",
    "CREATE TABLE Lessons (course_id INTEGER ___ Courses(id));",
    [
     "REFERENCES",
     "references"
    ]
   ],
   "xs": [
    [
     "Which key identifies each row of a table?",
     "CREATE TABLE T (id INTEGER ___ KEY);",
     [
      "PRIMARY",
      "primary"
     ]
    ]
   ],
   "q": [
    "What does a foreign key do?",
    [
     "It makes the column text upper case",
     "It sorts the table by the key column",
     "It links a row to a row in another table"
    ],
    2
   ]
  },
  {
   "t": "ALTER TABLE",
   "ch": "Tables and Design",
   "b": "## Change a table\n`ALTER TABLE` changes a table that already exists.\n\n## Add a column\n```sql\nALTER TABLE Students ADD COLUMN phone TEXT;\n```\nOld rows get `NULL` (or the `DEFAULT` value) in the new column.\n\n## Rename\n```sql\nALTER TABLE Students RENAME COLUMN score TO points;\nALTER TABLE Courses RENAME TO Subjects;\n```\n\n## Remove a column\n```sql\nALTER TABLE Students DROP COLUMN phone;\n```",
   "code": "ALTER TABLE Students ADD COLUMN phone TEXT DEFAULT 'none';\nSELECT name, phone FROM Students LIMIT 3;",
   "ex": [
    [
     "Rename a column",
     "ALTER TABLE Students RENAME COLUMN score TO points;\nSELECT name, points FROM Students LIMIT 3;"
    ],
    [
     "Rename a table",
     "ALTER TABLE Courses RENAME TO Subjects;\nSELECT * FROM Subjects;"
    ]
   ],
   "x": [
    "Add a new column email.",
    "ALTER TABLE Students ___ COLUMN email TEXT;",
    [
     "ADD",
     "add"
    ]
   ],
   "xs": [
    [
     "Which command changes an existing table?",
     "___ TABLE Courses ADD COLUMN room INTEGER;",
     [
      "ALTER",
      "alter"
     ]
    ]
   ],
   "q": [
    "What value do old rows get in a new column without DEFAULT?",
    [
     "NULL",
     "0",
     "An empty text ''"
    ],
    0
   ]
  },
  {
   "t": "DROP and DELETE Tables",
   "ch": "Tables and Design",
   "b": "## DROP TABLE\n`DROP TABLE` deletes the whole table – the structure and all data:\n\n```sql\nDROP TABLE Enrollments;\n```\n\n`DROP TABLE IF EXISTS` does not give an error when the table is not there.\n\n## Empty a table but keep it\n```sql\nDELETE FROM Enrollments;\n```\nIn MySQL and PostgreSQL there is also `TRUNCATE TABLE Enrollments;` – a fast way to empty a table.\n\n> ⚠️ In a real database there is no \"undo\". Always think twice (and make a backup) before `DROP`!",
   "code": "DROP TABLE Enrollments;\nSELECT name FROM sqlite_master WHERE type = 'table';",
   "ex": [
    [
     "DROP TABLE IF EXISTS",
     "DROP TABLE IF EXISTS Homework;\nSELECT 'no error' AS result;"
    ],
    [
     "Empty the table, keep the structure",
     "DELETE FROM Enrollments;\nSELECT COUNT(*) AS rows_left FROM Enrollments;"
    ]
   ],
   "x": [
    "Delete the table Courses completely.",
    "___ TABLE Courses;",
    [
     "DROP",
     "drop"
    ]
   ],
   "xs": [
    [
     "Do not give an error if the table is missing.",
     "DROP TABLE IF ___ Homework;",
     [
      "EXISTS",
      "exists"
     ]
    ]
   ],
   "q": [
    "What is the difference between DROP TABLE and DELETE FROM?",
    [
     "DROP removes rows, DELETE removes the table",
     "DROP removes the table, DELETE removes rows",
     "They do exactly the same thing in SQL"
    ],
    1
   ]
  },
  {
   "t": "INSERT INTO",
   "ch": "Changing Data",
   "b": "## Add new rows\n```sql\nINSERT INTO Students (name, age, city, score)\nVALUES ('Jamshed', 12, 'Hisor', 77);\n```\n\n- list the columns, then the values in the **same order**\n- columns you skip get `NULL` or their `DEFAULT`\n- the `id` (INTEGER PRIMARY KEY) is filled automatically\n\n## Many rows at once\n```sql\nINSERT INTO Courses (title, teacher) VALUES\n  ('History', 'Sharipov'),\n  ('Art', 'Yusupova');\n```\n\n## Copy rows from a query\n```sql\nINSERT INTO Courses (title, teacher)\nSELECT 'Robotics', 'Saidova';\n```",
   "code": "INSERT INTO Students (name, age, city, score)\nVALUES ('Jamshed', 12, 'Hisor', 77);\nSELECT * FROM Students;",
   "ex": [
    [
     "Many rows at once",
     "INSERT INTO Courses (title, teacher) VALUES\n  ('History', 'Sharipov'),\n  ('Art', 'Yusupova');\nSELECT * FROM Courses;"
    ],
    [
     "Skip some columns",
     "INSERT INTO Students (name) VALUES ('Parvina');\nSELECT * FROM Students WHERE name = 'Parvina';"
    ]
   ],
   "x": [
    "Add a new course.",
    "___ INTO Courses (title, teacher) VALUES ('Music', 'Olimov');",
    [
     "INSERT",
     "insert"
    ]
   ],
   "xs": [
    [
     "Finish the command.",
     "INSERT INTO Courses (title, teacher) ___ ('Biology', 'Hakimova');",
     [
      "VALUES",
      "values"
     ]
    ]
   ],
   "q": [
    "What does a skipped column (without DEFAULT) get after INSERT?",
    [
     "0",
     "The value of the row before",
     "NULL"
    ],
    2
   ]
  },
  {
   "t": "UPDATE",
   "ch": "Changing Data",
   "b": "## Change existing rows\n```sql\nUPDATE Students\nSET score = 90\nWHERE name = 'Behruz';\n```\n\n- `SET` – which columns get which new values\n- `WHERE` – which rows to change\n\n## Many columns, calculations\n```sql\nUPDATE Students SET score = score + 5, city = 'Dushanbe' WHERE id = 3;\n```\n\n> ⚠️ **Never forget WHERE!** `UPDATE Students SET score = 0;` changes **every** student.",
   "code": "UPDATE Students\nSET score = 90\nWHERE name = 'Behruz';\nSELECT name, score FROM Students WHERE name = 'Behruz';",
   "ex": [
    [
     "Bonus for one city",
     "UPDATE Students SET score = score + 5 WHERE city = 'Kulob';\nSELECT name, city, score FROM Students WHERE city = 'Kulob';"
    ],
    [
     "Two columns at once",
     "UPDATE Courses SET title = 'Informatics', teacher = 'Saidov' WHERE id = 1;\nSELECT * FROM Courses;"
    ],
    [
     "Without WHERE every row changes",
     "UPDATE Students SET age = age + 1;\nSELECT name, age FROM Students;"
    ]
   ],
   "x": [
    "Give the new value.",
    "UPDATE Students ___ score = 100 WHERE id = 8;",
    [
     "SET",
     "set"
    ]
   ],
   "xs": [
    [
     "Change only the student with id 2.",
     "UPDATE Students SET city = 'Dushanbe' ___ id = 2;",
     [
      "WHERE",
      "where"
     ]
    ]
   ],
   "q": [
    "What happens with UPDATE Students SET score = 0; (no WHERE)?",
    [
     "Every student gets the score 0",
     "Only the first student gets 0",
     "Nothing changes in the table"
    ],
    0
   ]
  },
  {
   "t": "DELETE",
   "ch": "Changing Data",
   "b": "## Remove rows\n```sql\nDELETE FROM Students WHERE id = 7;\n```\n\n## Remove many rows\n```sql\nDELETE FROM Students WHERE score < 60;\n```\n\n## Check first!\nA good habit: first run a `SELECT` with the same `WHERE`. If the rows are right, change `SELECT *` to `DELETE`:\n\n```sql\nSELECT * FROM Students WHERE score < 60;   -- check\nDELETE FROM Students WHERE score < 60;     -- then delete\n```\n\n> ⚠️ `DELETE FROM Students;` without WHERE removes **all** rows.",
   "code": "DELETE FROM Students WHERE id = 7;\nSELECT id, name FROM Students;",
   "ex": [
    [
     "Delete by a condition",
     "DELETE FROM Students WHERE score < 70;\nSELECT name, score FROM Students;"
    ],
    [
     "How many rows were deleted?",
     "DELETE FROM Enrollments WHERE course_id = 4;\nSELECT changes() AS deleted_rows;"
    ]
   ],
   "x": [
    "Delete the course with id 4.",
    "___ FROM Courses WHERE id = 4;",
    [
     "DELETE",
     "delete"
    ]
   ],
   "xs": [
    [
     "Delete students younger than 12.",
     "DELETE ___ Students WHERE age < 12;",
     [
      "FROM",
      "from"
     ]
    ]
   ],
   "q": [
    "What is a safe habit before running DELETE?",
    [
     "Run the DELETE two times to be sure",
     "Run a SELECT with the same WHERE first",
     "Always delete without any WHERE"
    ],
    1
   ]
  },
  {
   "t": "Transactions",
   "ch": "Changing Data",
   "b": "## All or nothing\nA **transaction** groups many changes into one. Either **all** of them happen, or **none**.\n\nExample: sending money. You must take 100 from Ali **and** give 100 to Zarina. If the second step fails, the first must be cancelled.\n\n```sql\nBEGIN TRANSACTION;\nUPDATE Wallets SET money = money - 100 WHERE name = 'Ali';\nUPDATE Wallets SET money = money + 100 WHERE name = 'Zarina';\nCOMMIT;\n```\n\n- `BEGIN` – start\n- `COMMIT` – save all changes\n- `ROLLBACK` – cancel all changes since BEGIN",
   "code": "CREATE TABLE Wallets (name TEXT, money INTEGER);\nINSERT INTO Wallets VALUES ('Ali', 500), ('Zarina', 200);\nBEGIN TRANSACTION;\nUPDATE Wallets SET money = money - 100 WHERE name = 'Ali';\nUPDATE Wallets SET money = money + 100 WHERE name = 'Zarina';\nCOMMIT;\nSELECT * FROM Wallets;",
   "ex": [
    [
     "ROLLBACK cancels the changes",
     "CREATE TABLE Wallets (name TEXT, money INTEGER);\nINSERT INTO Wallets VALUES ('Ali', 500), ('Zarina', 200);\nBEGIN;\nUPDATE Wallets SET money = 0;\nROLLBACK;\nSELECT * FROM Wallets;"
    ]
   ],
   "x": [
    "Save all changes of the transaction.",
    "BEGIN; UPDATE Wallets SET money = 0 WHERE name = 'Ali'; ___;",
    [
     "COMMIT",
     "commit"
    ]
   ],
   "xs": [
    [
     "Cancel all changes of the transaction.",
     "BEGIN; DELETE FROM Wallets; ___;",
     [
      "ROLLBACK",
      "rollback"
     ]
    ]
   ],
   "q": [
    "What does ROLLBACK do?",
    [
     "Saves all changes since BEGIN",
     "Starts a brand new transaction",
     "Cancels all changes since BEGIN"
    ],
    2
   ]
  },
  {
   "t": "SQL Joins",
   "ch": "Joins",
   "b": "## Data in many tables\n`Enrollments` only has numbers: student 1 studies course 2. To see **names**, we must connect three tables. This is what a **JOIN** does.\n\n## The idea\nA join puts rows of two tables side by side when a condition is true:\n\n```sql\nSELECT Students.name, Enrollments.course_id\nFROM Students\nJOIN Enrollments ON Students.id = Enrollments.student_id;\n```\n\n`ON` tells SQL how the tables are connected – usually the foreign key equals the primary key.\n\n## Types of joins\n| Join | Result |\n|---|---|\n| `INNER JOIN` | only rows that match in both tables |\n| `LEFT JOIN` | all rows of the left table + matches |\n| `RIGHT JOIN` | all rows of the right table + matches |\n| `FULL JOIN` | all rows of both tables |",
   "code": "SELECT Students.name, Enrollments.course_id\nFROM Students\nJOIN Enrollments ON Students.id = Enrollments.student_id;",
   "ex": [
    [
     "With table aliases (shorter)",
     "SELECT s.name, e.course_id\nFROM Students AS s\nJOIN Enrollments AS e ON s.id = e.student_id;"
    ]
   ],
   "x": [
    "Which keyword gives the join condition?",
    "SELECT * FROM Students JOIN Enrollments ___ Students.id = Enrollments.student_id;",
    [
     "ON",
     "on"
    ]
   ],
   "xs": [
    [
     "Connect the two tables.",
     "SELECT * FROM Courses ___ Enrollments ON Courses.id = Enrollments.course_id;",
     [
      "JOIN",
      "join",
      "INNER JOIN",
      "inner join"
     ]
    ]
   ],
   "q": [
    "Why do we need JOIN?",
    [
     "To combine data from two or more tables",
     "To make one table smaller and faster",
     "To join two queries into one long text"
    ],
    0
   ]
  },
  {
   "t": "INNER JOIN",
   "ch": "Joins",
   "b": "## Only matching rows\n`INNER JOIN` (or just `JOIN`) returns rows that have a match in **both** tables:\n\n```sql\nSELECT c.title, e.student_id\nFROM Courses AS c\nINNER JOIN Enrollments AS e ON c.id = e.course_id;\n```\n\nStudents who take no course do not appear. Courses that nobody takes do not appear.\n\n## Join + WHERE + ORDER BY\nAfter the join you can use everything you know:\n\n```sql\nSELECT c.title, e.student_id\nFROM Courses AS c\nJOIN Enrollments AS e ON c.id = e.course_id\nWHERE c.title = 'ICT'\nORDER BY e.student_id;\n```",
   "code": "SELECT c.title, e.student_id\nFROM Courses AS c\nINNER JOIN Enrollments AS e ON c.id = e.course_id\nORDER BY c.title;",
   "ex": [
    [
     "Only the ICT course",
     "SELECT c.title, e.student_id\nFROM Courses AS c\nJOIN Enrollments AS e ON c.id = e.course_id\nWHERE c.title = 'ICT';"
    ],
    [
     "How many students in each course?",
     "SELECT c.title, COUNT(*) AS students\nFROM Courses AS c\nJOIN Enrollments AS e ON c.id = e.course_id\nGROUP BY c.title\nORDER BY students DESC;"
    ]
   ],
   "x": [
    "Write the full name of the normal join.",
    "SELECT * FROM Courses ___ JOIN Enrollments ON Courses.id = Enrollments.course_id;",
    [
     "INNER",
     "inner"
    ]
   ],
   "xs": [
    [
     "Use the short name e for Enrollments.",
     "SELECT * FROM Courses AS c JOIN Enrollments AS e ON c.id = ___.course_id;",
     [
      "e"
     ]
    ]
   ],
   "q": [
    "Does INNER JOIN show a student who takes no course?",
    [
     "Yes, with NULL in the course columns",
     "No, only rows with a match appear",
     "Yes, but only at the end of the result"
    ],
    1
   ]
  },
  {
   "t": "LEFT JOIN",
   "ch": "Joins",
   "b": "## Keep all rows on the left\n`LEFT JOIN` returns **all** rows of the first (left) table. When there is no match, the right side is `NULL`:\n\n```sql\nSELECT s.name, e.course_id\nFROM Students AS s\nLEFT JOIN Enrollments AS e ON s.id = e.student_id;\n```\n\nBehruz (id 7) takes no course – he still appears, with `NULL`.\n\n## Find rows without a match\nA very useful trick:\n\n```sql\nSELECT s.name\nFROM Students AS s\nLEFT JOIN Enrollments AS e ON s.id = e.student_id\nWHERE e.student_id IS NULL;\n```\n\n## RIGHT and FULL JOIN\n`RIGHT JOIN` keeps all rows of the right table. `FULL JOIN` keeps all rows of both. (SQLite 3.39+ supports them; many people simply swap the tables and use LEFT JOIN.)",
   "code": "SELECT s.name, e.course_id\nFROM Students AS s\nLEFT JOIN Enrollments AS e ON s.id = e.student_id;",
   "ex": [
    [
     "Students without any course",
     "SELECT s.name\nFROM Students AS s\nLEFT JOIN Enrollments AS e ON s.id = e.student_id\nWHERE e.student_id IS NULL;"
    ],
    [
     "Count courses, also zero",
     "SELECT s.name, COUNT(e.course_id) AS courses\nFROM Students AS s\nLEFT JOIN Enrollments AS e ON s.id = e.student_id\nGROUP BY s.id\nORDER BY courses;"
    ]
   ],
   "x": [
    "Keep every student, even without a course.",
    "SELECT s.name FROM Students AS s ___ JOIN Enrollments AS e ON s.id = e.student_id;",
    [
     "LEFT",
     "left"
    ]
   ],
   "xs": [
    [
     "Find rows with no match.",
     "SELECT s.name FROM Students AS s LEFT JOIN Enrollments AS e ON s.id = e.student_id WHERE e.student_id IS ___;",
     [
      "NULL",
      "null"
     ]
    ]
   ],
   "q": [
    "In a LEFT JOIN, what do right-table columns show when there is no match?",
    [
     "0",
     "The left-table values",
     "NULL"
    ],
    2
   ]
  },
  {
   "t": "Joining Three Tables",
   "ch": "Joins",
   "b": "## Chain the joins\nTo see **student name + course title**, go through `Enrollments`:\n\n```sql\nSELECT s.name, c.title\nFROM Students AS s\nJOIN Enrollments AS e ON s.id = e.student_id\nJOIN Courses AS c ON c.id = e.course_id;\n```\n\nEach `JOIN … ON …` adds one more table.\n\n## Ask real questions\nWhich teacher teaches Ali?\n\n```sql\nSELECT c.teacher\nFROM Students AS s\nJOIN Enrollments AS e ON s.id = e.student_id\nJOIN Courses AS c ON c.id = e.course_id\nWHERE s.name = 'Ali';\n```",
   "code": "SELECT s.name, c.title\nFROM Students AS s\nJOIN Enrollments AS e ON s.id = e.student_id\nJOIN Courses AS c ON c.id = e.course_id\nORDER BY s.name;",
   "ex": [
    [
     "Ali's teachers",
     "SELECT c.teacher\nFROM Students AS s\nJOIN Enrollments AS e ON s.id = e.student_id\nJOIN Courses AS c ON c.id = e.course_id\nWHERE s.name = 'Ali';"
    ],
    [
     "Average score in each course",
     "SELECT c.title, ROUND(AVG(s.score), 1) AS average\nFROM Courses AS c\nJOIN Enrollments AS e ON c.id = e.course_id\nJOIN Students AS s ON s.id = e.student_id\nGROUP BY c.title;"
    ]
   ],
   "x": [
    "Add the Courses table to the chain.",
    "SELECT s.name, c.title FROM Students AS s JOIN Enrollments AS e ON s.id = e.student_id ___ Courses AS c ON c.id = e.course_id;",
    [
     "JOIN",
     "join"
    ]
   ],
   "xs": [
    [
     "Connect courses to enrollments.",
     "SELECT * FROM Enrollments AS e JOIN Courses AS c ON c.id = e.___;",
     [
      "course_id"
     ]
    ]
   ],
   "q": [
    "To show student names with course titles, how many tables do you need here?",
    [
     "Three: Students, Enrollments, Courses",
     "Two: only Students and Courses",
     "One: only the Enrollments table"
    ],
    0
   ]
  },
  {
   "t": "Self Join and Cross Join",
   "ch": "Joins",
   "b": "## Self join\nA table can be joined **with itself**. Use two different aliases:\n\n```sql\nSELECT a.name, b.name, a.city\nFROM Students AS a\nJOIN Students AS b ON a.city = b.city AND a.id < b.id;\n```\nThis shows pairs of students from the same city.\n\n## Cross join\n`CROSS JOIN` combines **every** row with **every** row (no condition):\n\n```sql\nSELECT s.name, c.title FROM Students AS s CROSS JOIN Courses AS c;\n```\n8 students × 4 courses = 32 rows. Useful for making all possible combinations (for example a timetable).",
   "code": "SELECT a.name AS student1, b.name AS student2, a.city\nFROM Students AS a\nJOIN Students AS b ON a.city = b.city AND a.id < b.id;",
   "ex": [
    [
     "Cross join",
     "SELECT s.name, c.title FROM Students AS s CROSS JOIN Courses AS c LIMIT 8;"
    ],
    [
     "How many combinations?",
     "SELECT COUNT(*) AS pairs FROM Students CROSS JOIN Courses;"
    ]
   ],
   "x": [
    "Combine every student with every course.",
    "SELECT * FROM Students ___ JOIN Courses;",
    [
     "CROSS",
     "cross"
    ]
   ],
   "xs": [
    [
     "Give the second copy of the table the alias b.",
     "SELECT a.name, b.name FROM Students AS a JOIN Students AS ___ ON a.city = b.city;",
     [
      "b"
     ]
    ]
   ],
   "q": [
    "How many rows does a CROSS JOIN of 5 rows and 3 rows give?",
    [
     "8",
     "15",
     "5"
    ],
    1
   ]
  },
  {
   "t": "UNION",
   "ch": "Joins",
   "b": "## Stack results\n`JOIN` puts tables **side by side**. `UNION` puts results **one under another**:\n\n```sql\nSELECT name FROM Students WHERE city = 'Kulob'\nUNION\nSELECT name FROM Students WHERE score > 90;\n```\n\n## Rules\n- both queries must have the **same number of columns**\n- the columns should have similar types\n- `UNION` removes repeated rows, `UNION ALL` keeps them (and is faster)\n\n## INTERSECT and EXCEPT\n- `INTERSECT` – rows that are in **both** results\n- `EXCEPT` – rows of the first result that are **not** in the second",
   "code": "SELECT name, 'Kulob' AS reason FROM Students WHERE city = 'Kulob'\nUNION\nSELECT name, 'top score' FROM Students WHERE score > 90;",
   "ex": [
    [
     "UNION ALL keeps copies",
     "SELECT city FROM Students WHERE age = 12\nUNION ALL\nSELECT city FROM Students WHERE age = 13;"
    ],
    [
     "INTERSECT",
     "SELECT name FROM Students WHERE city = 'Dushanbe'\nINTERSECT\nSELECT name FROM Students WHERE score > 90;"
    ],
    [
     "EXCEPT",
     "SELECT name FROM Students\nEXCEPT\nSELECT name FROM Students WHERE score < 70;"
    ]
   ],
   "x": [
    "Stack the two results and keep repeated rows.",
    "SELECT city FROM Students UNION ___ SELECT title FROM Courses;",
    [
     "ALL",
     "all"
    ]
   ],
   "xs": [
    [
     "Rows in the first result but not in the second.",
     "SELECT name FROM Students ___ SELECT name FROM Students WHERE age = 12;",
     [
      "EXCEPT",
      "except"
     ]
    ]
   ],
   "q": [
    "What must be the same in both queries of a UNION?",
    [
     "The name of the table",
     "The number of rows",
     "The number of columns"
    ],
    2
   ]
  },
  {
   "t": "Subqueries",
   "ch": "Advanced SQL",
   "b": "## A query inside a query\nA **subquery** is a `SELECT` in brackets inside another query.\n\n## Compare with one value\nWho has a score above the average?\n\n```sql\nSELECT name, score FROM Students\nWHERE score > (SELECT AVG(score) FROM Students);\n```\n\nThe inner query runs first and gives one number.\n\n## A list of values with IN\nWhich students take the ICT course?\n\n```sql\nSELECT name FROM Students\nWHERE id IN (SELECT student_id FROM Enrollments WHERE course_id = 1);\n```\n\n## Subquery in SELECT\n```sql\nSELECT name, score, (SELECT MAX(score) FROM Students) - score AS behind_best\nFROM Students;\n```",
   "code": "SELECT name, score FROM Students\nWHERE score > (SELECT AVG(score) FROM Students);",
   "ex": [
    [
     "The best student (without LIMIT)",
     "SELECT name, score FROM Students\nWHERE score = (SELECT MAX(score) FROM Students);"
    ],
    [
     "Students in the ICT course",
     "SELECT name FROM Students\nWHERE id IN (SELECT student_id FROM Enrollments\n             WHERE course_id = (SELECT id FROM Courses WHERE title = 'ICT'));"
    ],
    [
     "Subquery in SELECT",
     "SELECT name, score, (SELECT MAX(score) FROM Students) - score AS behind_best\nFROM Students;"
    ]
   ],
   "x": [
    "Show students with a score above the average.",
    "SELECT name FROM Students WHERE score > (SELECT ___(score) FROM Students);",
    [
     "AVG",
     "avg"
    ]
   ],
   "xs": [
    [
     "Use a list from a subquery.",
     "SELECT name FROM Students WHERE id ___ (SELECT student_id FROM Enrollments);",
     [
      "IN",
      "in"
     ]
    ]
   ],
   "q": [
    "In WHERE score > (SELECT AVG(score) FROM Students), which part runs first?",
    [
     "The inner query in brackets",
     "The outer query with WHERE",
     "Both parts run in random order"
    ],
    0
   ]
  },
  {
   "t": "EXISTS",
   "ch": "Advanced SQL",
   "b": "## Is there at least one row?\n`EXISTS (subquery)` is true when the subquery returns **at least one** row:\n\n```sql\nSELECT c.title FROM Courses AS c\nWHERE EXISTS (SELECT 1 FROM Enrollments AS e WHERE e.course_id = c.id);\n```\n\nThe subquery uses `c.id` from the outer query. It is checked again for **each** course – this is a **correlated subquery**.\n\n## NOT EXISTS\n```sql\nSELECT s.name FROM Students AS s\nWHERE NOT EXISTS (SELECT 1 FROM Enrollments AS e WHERE e.student_id = s.id);\n```\nStudents who take no course – the same result as the LEFT JOIN trick.",
   "code": "SELECT c.title FROM Courses AS c\nWHERE EXISTS (SELECT 1 FROM Enrollments AS e WHERE e.course_id = c.id);",
   "ex": [
    [
     "NOT EXISTS",
     "SELECT s.name FROM Students AS s\nWHERE NOT EXISTS (SELECT 1 FROM Enrollments AS e WHERE e.student_id = s.id);"
    ],
    [
     "Correlated subquery in SELECT",
     "SELECT s.name,\n  (SELECT COUNT(*) FROM Enrollments AS e WHERE e.student_id = s.id) AS courses\nFROM Students AS s;"
    ]
   ],
   "x": [
    "Find students who take at least one course.",
    "SELECT name FROM Students AS s WHERE ___ (SELECT 1 FROM Enrollments AS e WHERE e.student_id = s.id);",
    [
     "EXISTS",
     "exists"
    ]
   ],
   "xs": [
    [
     "Find courses that nobody takes.",
     "SELECT title FROM Courses AS c WHERE ___ EXISTS (SELECT 1 FROM Enrollments AS e WHERE e.course_id = c.id);",
     [
      "NOT",
      "not"
     ]
    ]
   ],
   "q": [
    "When is EXISTS (subquery) true?",
    [
     "When the subquery returns exactly one row",
     "When the subquery returns at least one row",
     "When the subquery returns no rows at all"
    ],
    1
   ]
  },
  {
   "t": "Views",
   "ch": "Advanced SQL",
   "b": "## A saved query\nA **view** is a query with a name. You can use it like a table:\n\n```sql\nCREATE VIEW StudentCourses AS\nSELECT s.name, c.title\nFROM Students AS s\nJOIN Enrollments AS e ON s.id = e.student_id\nJOIN Courses AS c ON c.id = e.course_id;\n\nSELECT * FROM StudentCourses WHERE title = 'ICT';\n```\n\n## Why views?\n- long queries become short and easy to reuse\n- you can show users only some columns (safety)\n- a view keeps no own data – it always shows the **current** data of the tables\n\n`DROP VIEW StudentCourses;` removes the view (not the data).",
   "code": "CREATE VIEW StudentCourses AS\nSELECT s.name, c.title\nFROM Students AS s\nJOIN Enrollments AS e ON s.id = e.student_id\nJOIN Courses AS c ON c.id = e.course_id;\nSELECT * FROM StudentCourses WHERE title = 'ICT';",
   "ex": [
    [
     "A view always shows fresh data",
     "CREATE VIEW TopStudents AS SELECT name, score FROM Students WHERE score >= 90;\nUPDATE Students SET score = 92 WHERE name = 'Ali';\nSELECT * FROM TopStudents;"
    ],
    [
     "A view with grouping",
     "CREATE VIEW CityStats AS\nSELECT city, COUNT(*) AS students, ROUND(AVG(score), 1) AS average\nFROM Students GROUP BY city;\nSELECT * FROM CityStats ORDER BY average DESC;"
    ]
   ],
   "x": [
    "Create a view.",
    "CREATE ___ Good AS SELECT name FROM Students WHERE score > 80;",
    [
     "VIEW",
     "view"
    ]
   ],
   "xs": [
    [
     "Remove the view.",
     "DROP ___ Good;",
     [
      "VIEW",
      "view"
     ]
    ]
   ],
   "q": [
    "Does a view store its own copy of the data?",
    [
     "Yes, it keeps a copy from the day it was made",
     "Yes, and the copy updates once every day",
     "No, it shows the current data of the tables"
    ],
    2
   ]
  },
  {
   "t": "Indexes",
   "ch": "Advanced SQL",
   "b": "## Find data faster\nAn **index** is like the index at the back of a book. Without it, the database reads **every** row to find what you need. With an index it jumps right to the rows.\n\n```sql\nCREATE INDEX idx_students_city ON Students(city);\n```\n\nNow `WHERE city = 'Kulob'` is fast even with millions of rows.\n\n## Good to know\n- primary keys get an index automatically\n- `CREATE UNIQUE INDEX` also stops repeated values\n- indexes make **reading** faster but **writing** a little slower – do not index every column\n- `EXPLAIN QUERY PLAN` shows if the database uses an index",
   "code": "CREATE INDEX idx_students_city ON Students(city);\nEXPLAIN QUERY PLAN SELECT * FROM Students WHERE city = 'Kulob';",
   "ex": [
    [
     "Without an index the whole table is scanned",
     "EXPLAIN QUERY PLAN SELECT * FROM Students WHERE city = 'Kulob';"
    ],
    [
     "A unique index",
     "CREATE UNIQUE INDEX idx_course_title ON Courses(title);\nINSERT INTO Courses (title, teacher) VALUES ('ICT', 'Someone');   -- error!"
    ]
   ],
   "x": [
    "Create an index on the score column.",
    "CREATE ___ idx_score ON Students(score);",
    [
     "INDEX",
     "index"
    ]
   ],
   "xs": [
    [
     "Finish the command.",
     "CREATE INDEX idx_age ___ Students(age);",
     [
      "ON",
      "on"
     ]
    ]
   ],
   "q": [
    "What is the main job of an index?",
    [
     "To make searching faster",
     "To store a backup of the data",
     "To check the type of a column"
    ],
    0
   ]
  },
  {
   "t": "Dates and Times",
   "ch": "Advanced SQL",
   "b": "## Dates in SQLite\nSQLite keeps dates as text in the format `'YYYY-MM-DD'` (for example `'2026-09-01'`). Because of this format, dates sort and compare correctly.\n\n| Function | Result |\n|---|---|\n| `date('now')` | today |\n| `date('now', '+7 days')` | a week later |\n| `strftime('%Y', d)` | the year of d |\n| `julianday(a) - julianday(b)` | days between two dates |\n\n```sql\nSELECT date('now') AS today, date('now', '+30 days') AS in_a_month;\n```\n\n> MySQL uses `CURDATE()` and `DATEDIFF()`, PostgreSQL uses `CURRENT_DATE` and `AGE()`. The ideas are the same.",
   "code": "SELECT date('now') AS today, date('now', '+30 days') AS in_a_month;",
   "ex": [
    [
     "Homework deadlines",
     "CREATE TABLE Homework (task TEXT, due DATE);\nINSERT INTO Homework VALUES ('Essay', '2026-05-10'), ('Quiz', '2026-03-02'), ('Project', '2026-06-20');\nSELECT * FROM Homework ORDER BY due;"
    ],
    [
     "Parts of a date",
     "SELECT strftime('%Y', '2026-09-01') AS year, strftime('%m', '2026-09-01') AS month;"
    ],
    [
     "Days between two dates",
     "SELECT julianday('2026-06-01') - julianday('2026-05-25') AS days;"
    ]
   ],
   "x": [
    "Show today's date.",
    "SELECT date('___');",
    [
     "now"
    ]
   ],
   "xs": [
    [
     "Get the year part of a date.",
     "SELECT ___('%Y', '2026-09-01');",
     [
      "strftime"
     ]
    ]
   ],
   "q": [
    "Why is the format YYYY-MM-DD good for dates kept as text?",
    [
     "It uses less memory than numbers",
     "Dates sort correctly as text",
     "It works only in the year 2026"
    ],
    1
   ]
  },
  {
   "t": "WITH (Common Table Expressions)",
   "ch": "Advanced SQL",
   "b": "## Name a part of the query\n`WITH` creates a temporary result with a name – a **CTE**. It makes long queries readable, like variables:\n\n```sql\nWITH CityAvg AS (\n  SELECT city, AVG(score) AS avg_score FROM Students GROUP BY city\n)\nSELECT * FROM CityAvg WHERE avg_score > 80;\n```\n\n## Many CTEs\n```sql\nWITH Good AS (SELECT * FROM Students WHERE score >= 80),\n     Young AS (SELECT * FROM Good WHERE age <= 12)\nSELECT name FROM Young;\n```\n\n## Recursive CTE\n`WITH RECURSIVE` can repeat itself – for example to count from 1 to 10:\n\n```sql\nWITH RECURSIVE n(x) AS (SELECT 1 UNION ALL SELECT x + 1 FROM n WHERE x < 10)\nSELECT x FROM n;\n```",
   "code": "WITH CityAvg AS (\n  SELECT city, AVG(score) AS avg_score FROM Students GROUP BY city\n)\nSELECT city, ROUND(avg_score, 1) AS avg_score FROM CityAvg WHERE avg_score > 80;",
   "ex": [
    [
     "Two CTEs",
     "WITH Good AS (SELECT * FROM Students WHERE score >= 80),\n     Young AS (SELECT * FROM Good WHERE age <= 12)\nSELECT name, age, score FROM Young;"
    ],
    [
     "Count from 1 to 10",
     "WITH RECURSIVE n(x) AS (SELECT 1 UNION ALL SELECT x + 1 FROM n WHERE x < 10)\nSELECT x, x * x AS square FROM n;"
    ]
   ],
   "x": [
    "Start a common table expression.",
    "___ Top AS (SELECT * FROM Students WHERE score > 90) SELECT name FROM Top;",
    [
     "WITH",
     "with"
    ]
   ],
   "xs": [
    [
     "A CTE that repeats itself.",
     "WITH ___ n(x) AS (SELECT 1 UNION ALL SELECT x + 1 FROM n WHERE x < 5) SELECT x FROM n;",
     [
      "RECURSIVE",
      "recursive"
     ]
    ]
   ],
   "q": [
    "What is a CTE made with WITH?",
    [
     "A new table saved forever in the database",
     "A comment that explains the whole query",
     "A named temporary result used in one query"
    ],
    2
   ]
  },
  {
   "t": "Window Functions",
   "ch": "Advanced SQL",
   "b": "## Groups without losing rows\n`GROUP BY` makes **one row per group**. A **window function** calculates over a group but keeps **every row**. It uses `OVER (...)`:\n\n```sql\nSELECT name, city, score,\n  AVG(score) OVER (PARTITION BY city) AS city_average\nFROM Students;\n```\n\n## Ranking\n```sql\nSELECT name, score,\n  RANK() OVER (ORDER BY score DESC) AS place\nFROM Students;\n```\n\n| Function | Meaning |\n|---|---|\n| `ROW_NUMBER()` | 1, 2, 3, 4 … |\n| `RANK()` | equal values share a place |\n| `SUM(x) OVER (ORDER BY …)` | running total |\n| `LAG(x)` / `LEAD(x)` | value of the previous / next row |",
   "code": "SELECT name, score,\n  RANK() OVER (ORDER BY score DESC) AS place\nFROM Students;",
   "ex": [
    [
     "Average of the city next to every student",
     "SELECT name, city, score,\n  ROUND(AVG(score) OVER (PARTITION BY city), 1) AS city_average\nFROM Students;"
    ],
    [
     "Best in each city",
     "SELECT name, city, score FROM (\n  SELECT name, city, score,\n    ROW_NUMBER() OVER (PARTITION BY city ORDER BY score DESC) AS n\n  FROM Students\n) WHERE n = 1;"
    ],
    [
     "Running total",
     "SELECT id, name, score, SUM(score) OVER (ORDER BY id) AS running_total\nFROM Students;"
    ]
   ],
   "x": [
    "Number the rows 1, 2, 3 …",
    "SELECT name, ___() OVER (ORDER BY name) FROM Students;",
    [
     "ROW_NUMBER",
     "row_number"
    ]
   ],
   "xs": [
    [
     "Calculate inside each city.",
     "SELECT name, AVG(score) OVER (___ BY city) FROM Students;",
     [
      "PARTITION",
      "partition"
     ]
    ]
   ],
   "q": [
    "What is the difference between GROUP BY and a window function?",
    [
     "A window function keeps every row",
     "A window function deletes the groups",
     "GROUP BY keeps every row of the table"
    ],
    0
   ]
  },
  {
   "t": "SQL Final Project",
   "ch": "Advanced SQL",
   "b": "## Build a school report\nYou now know enough SQL to build a real report. Let's put it all together in one script:\n\n1. **Tables** – create a table `Marks` with a foreign key to `Students`\n2. **Data** – insert marks with `INSERT`\n3. **Questions** – use `JOIN`, `GROUP BY`, `HAVING`, `CASE` and window functions\n\n## What you practised\n- `SELECT`, `WHERE`, `ORDER BY`, `LIMIT`\n- functions and `CASE`\n- `GROUP BY` and `HAVING`\n- `CREATE TABLE`, constraints, keys\n- `INSERT`, `UPDATE`, `DELETE`, transactions\n- all kinds of `JOIN`\n- subqueries, views, indexes, CTEs and window functions\n\n## Next steps\n- Do the **course project** \"My School Library\" (link in the course menu)\n- Try the same queries in MySQL or PostgreSQL\n- Learn how Python reads a database with `sqlite3`",
   "code": "CREATE TABLE Marks (\n  id INTEGER PRIMARY KEY,\n  student_id INTEGER REFERENCES Students(id),\n  subject TEXT NOT NULL,\n  mark INTEGER CHECK (mark BETWEEN 1 AND 10)\n);\nINSERT INTO Marks (student_id, subject, mark) VALUES\n  (1, 'ICT', 9), (1, 'Maths', 7), (2, 'ICT', 10), (2, 'Maths', 10),\n  (3, 'ICT', 6), (4, 'ICT', 9), (4, 'Maths', 8), (5, 'Maths', 5);\n\nWITH Report AS (\n  SELECT s.name, ROUND(AVG(m.mark), 1) AS average, COUNT(*) AS marks\n  FROM Students AS s\n  JOIN Marks AS m ON m.student_id = s.id\n  GROUP BY s.id\n)\nSELECT name, average, marks,\n  CASE WHEN average >= 9 THEN 'Excellent' WHEN average >= 7 THEN 'Good' ELSE 'Needs help' END AS level,\n  RANK() OVER (ORDER BY average DESC) AS place\nFROM Report;",
   "ex": [
    [
     "Best mark in each subject",
     "CREATE TABLE Marks (student_id INTEGER, subject TEXT, mark INTEGER);\nINSERT INTO Marks VALUES (1, 'ICT', 9), (2, 'ICT', 10), (1, 'Maths', 7), (2, 'Maths', 10), (5, 'Maths', 5);\nSELECT m.subject, s.name, m.mark FROM Marks AS m\nJOIN Students AS s ON s.id = m.student_id\nWHERE m.mark = (SELECT MAX(mark) FROM Marks WHERE subject = m.subject);"
    ]
   ],
   "x": [
    "Which clause filters groups in a report?",
    "SELECT student_id, AVG(mark) FROM Marks GROUP BY student_id ___ AVG(mark) >= 8;",
    [
     "HAVING",
     "having"
    ]
   ],
   "xs": [
    [
     "Which command adds marks to the table?",
     "___ INTO Marks (student_id, subject, mark) VALUES (1, 'ICT', 9);",
     [
      "INSERT",
      "insert"
     ]
    ]
   ],
   "q": [
    "Which feature gives every student a place (1st, 2nd …) without grouping rows?",
    [
     "A view made with CREATE VIEW",
     "A window function like RANK()",
     "An index made with CREATE INDEX"
    ],
    1
   ]
  }
 ]
});
