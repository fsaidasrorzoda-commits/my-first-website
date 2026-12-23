ECO.course("php", {
 "name": "PHP",
 "icon": "🐘",
 "run": "php",
 "full": true,
 "desc": [
  "Learn PHP from the first echo to functions, classes, forms, JSON and dates – and build a real web shop order.",
  "Изучите PHP: от первого echo до функций, классов, форм, JSON и дат – и создайте настоящий заказ интернет-магазина.",
  "PHP-ро аз аввалин echo то функсияҳо, синфҳо, формаҳо, JSON ва санаҳо омӯзед ва фармоиши воқеии мағозаи онлайн созед."
 ],
 "lessons": [
  {
   "t": "PHP Introduction",
   "ch": "PHP Basics",
   "b": "**PHP** is a language that runs on a **web server**. It builds web pages, reads forms, works with databases and sends the result to the browser. WordPress, Wikipedia and Facebook (at the start) were built with PHP.\n\n## How PHP works\n1. The browser asks the server for a page\n2. The server runs the PHP code\n3. PHP creates HTML and sends it back to the browser\n\nThe visitor never sees the PHP code – only its result.\n\n## PHP tags\nPHP code is written between `<?php` and `?>`. In a file that has only PHP code, the closing `?>` is usually left out.\n```php\n<?php\necho \"Hello, World!\";\n```\n> In ECOCODE the code runs on a real PHP server on the internet, and you see the text it prints.",
   "code": "<?php\necho \"Hello, World!\\n\";\necho \"Salom, PHP!\\n\";",
   "ex": [
    [
     "PHP can calculate",
     "<?php\necho 7 * 6;\necho \"\\n\";\necho \"The year is \" . 2026;"
    ]
   ],
   "x": [
    "Which keyword prints text?",
    "<?php\n___ \"Hello\";",
    [
     "echo"
    ]
   ],
   "xs": [
    [
     "Complete the opening PHP tag.",
     "<?___",
     [
      "php"
     ]
    ]
   ],
   "q": [
    "Where does PHP code run?",
    [
     "Inside the visitor's keyboard",
     "On the web server",
     "In the browser's address bar"
    ],
    1
   ],
   "out": "Hello, World!\nSalom, PHP!"
  },
  {
   "t": "Syntax and Echo",
   "ch": "PHP Basics",
   "b": "## Statements\n- Every statement ends with a **semicolon** `;`\n- Keywords like `echo` and `if` are not case-sensitive, but **variable names are**\n\n## echo and print\nBoth show text. `echo` can take several values separated by commas:\n```php\necho \"Hello\", \" \", \"World\";\nprint \"Hi\";\n```\n\n## New lines\nIn a terminal, `\"\\n\"` starts a new line. In a web page you need the HTML tag `<br>`:\n```php\necho \"Line 1\\n\";\necho \"Line 2<br>\";\n```\n\n## PHP inside HTML\nPHP is often mixed with HTML:\n```php\n<h1><?php echo \"Welcome\"; ?></h1>\n<p>Today is <?= date(\"l\") ?></p>\n```\n`<?= ... ?>` is a short way to write `<?php echo ... ?>`.",
   "code": "<?php\necho \"PHP \", \"is \", \"fun\", \"\\n\";\nprint \"Print works too\\n\";\necho 10 + 5, \"\\n\";\necho \"10 + 5\\n\";",
   "ex": [
    [
     "PHP that writes HTML",
     "<?php\necho \"<h1>My Page</h1>\\n\";\necho \"<p>Made with PHP</p>\\n\";"
    ]
   ],
   "x": [
    "What ends every PHP statement?",
    "echo \"Hi\"___",
    [
     ";"
    ]
   ],
   "xs": [
    [
     "Write a new line in terminal output.",
     "echo \"Done___\";",
     [
      "\\n"
     ]
    ]
   ],
   "q": [
    "What is <?= $name ?> short for?",
    [
     "<?php print_r($name); ?>",
     "<?php return $name; ?>",
     "<?php echo $name; ?>"
    ],
    2
   ],
   "out": "PHP is fun\nPrint works too\n15\n10 + 5"
  },
  {
   "t": "Comments",
   "ch": "PHP Basics",
   "b": "**Comments** are notes for people. PHP skips them.\n\n```php\n// a single-line comment\n# also a single-line comment\n/* a comment\n   on many lines */\n```\n\n## When to use comments\n- Explain **why** you wrote something\n- Switch off a line while testing\n- Write your name and the date at the top of a file\n\n> Comments are never sent to the browser – visitors cannot see them, not even with \"View source\".",
   "code": "<?php\n// Show the school name\necho \"Lyceum Adolat\\n\";\n# echo \"This line is switched off\\n\";\n/* Many lines\n   of notes */\necho \"End\\n\";",
   "ex": [
    [
     "Comment at the end of a line",
     "<?php\n$price = 25; // price in somoni\necho $price;"
    ]
   ],
   "x": [
    "Start a single-line comment with two slashes.",
    "___ note",
    [
     "//"
    ]
   ],
   "xs": [
    [
     "Start a multi-line comment.",
     "___ note */",
     [
      "/*"
     ]
    ]
   ],
   "q": [
    "Can website visitors see PHP comments?",
    [
     "No, they stay on the server",
     "Yes, at the top of the page",
     "Yes, in the browser title"
    ],
    0
   ],
   "out": "Lyceum Adolat\nEnd"
  },
  {
   "t": "Variables",
   "ch": "PHP Basics",
   "b": "In PHP every variable starts with a dollar sign **$**. You do not write a type – PHP finds it from the value.\n\n```php\n$name = \"Ali\";\n$age = 13;\n$height = 1.55;\n$isStudent = true;\n```\n\n## Rules\n- Starts with `$`, then a letter or `_`\n- Can contain letters, digits and `_`\n- Case-sensitive: `$age` and `$Age` are different\n\n## Variables in strings\nInside **double** quotes PHP puts the value of a variable:\n```php\necho \"My name is $name\";     // My name is Ali\necho 'My name is $name';     // My name is $name\n```\nUse curly braces when the name touches other letters: `\"{$age}th\"`.\n\n## Joining with a dot\nIn PHP the **dot** `.` joins strings (not `+`):\n```php\necho \"Age: \" . $age;\n```",
   "code": "<?php\n$name = \"Malika\";\n$age = 14;\n$city = \"Dushanbe\";\necho \"Name: $name\\n\";\necho \"Age: \" . $age . \"\\n\";\necho 'Single quotes: $city' . \"\\n\";\necho \"Double quotes: $city\\n\";",
   "ex": [
    [
     "Changing a variable",
     "<?php\n$score = 10;\necho \"Score: $score\\n\";\n$score = $score + 5;\necho \"Score: $score\\n\";"
    ]
   ],
   "x": [
    "Every PHP variable starts with…",
    "___name = \"Ali\";",
    [
     "$"
    ]
   ],
   "xs": [
    [
     "Join two strings in PHP.",
     "echo \"Hi \" ___ $name;",
     [
      "."
     ]
    ]
   ],
   "q": [
    "What does echo 'Hi $name'; print?",
    [
     "Hi Ali",
     "Hi $name",
     "Nothing"
    ],
    1
   ],
   "out": "Name: Malika\nAge: 14\nSingle quotes: $city\nDouble quotes: Dushanbe"
  },
  {
   "t": "Data Types",
   "ch": "PHP Basics",
   "b": "PHP has these main types:\n\n| Type | Example |\n|---|---|\n| string | \"Hello\" |\n| int | 42 |\n| float | 3.14 |\n| bool | true / false |\n| array | [1, 2, 3] |\n| null | null (no value) |\n\n## Checking a type\n- `var_dump($x)` shows the type **and** the value – very useful for testing\n- `gettype($x)` returns the type name as text\n- `is_int`, `is_string`, `is_numeric` … check a type and return true or false\n\n```php\nvar_dump(5);       // int(5)\nvar_dump(\"5\");     // string(1) \"5\"\nvar_dump(2.5);     // float(2.5)\n```\n\n## Type juggling\nPHP changes types automatically when needed: `\"5\" + 3` is `8`. You can also cast: `(int) \"12abc\"` is `12`.",
   "code": "<?php\n$items = 5;\n$price = 2.5;\n$shop = \"Bazaar\";\n$open = true;\n$nothing = null;\nvar_dump($items);\nvar_dump($price);\nvar_dump($shop);\nvar_dump($open);\nvar_dump($nothing);",
   "ex": [
    [
     "Automatic type changes",
     "<?php\necho \"5\" + 3, \"\\n\";\necho (int) \"12 apples\", \"\\n\";\necho gettype(3.0), \"\\n\";\nvar_dump(is_numeric(\"42\"));"
    ]
   ],
   "x": [
    "Show the type and value of a variable.",
    "___($x);",
    [
     "var_dump"
    ]
   ],
   "xs": [
    [
     "The type of 3.14 is…",
     "// ___",
     [
      "float",
      "double"
     ]
    ]
   ],
   "q": [
    "What is the type of \"25\" (with quotes)?",
    [
     "int",
     "float",
     "string"
    ],
    2
   ],
   "out": "int(5)\nfloat(2.5)\nstring(6) \"Bazaar\"\nbool(true)\nNULL"
  },
  {
   "t": "Strings",
   "ch": "Strings and Math",
   "b": "A **string** is text in quotes.\n\n## Single or double quotes?\n| | Variables inside | Escape codes like \\n |\n|---|---|---|\n| \"double\" | replaced by their value | work |\n| 'single' | shown as written | do not work |\n\n## Joining strings\n```php\n$first = \"Ali\";\n$full = $first . \" \" . \"Karimov\";\n$full .= \"!\";        // add to the end\n```\n\n## Length and characters\n```php\nstrlen(\"Hello\");    // 5\n$word = \"Hello\";\n$word[0];           // \"H\"  (positions start at 0)\n$word[-1];          // \"o\"  (last character)\n```\n\n## Heredoc – long text\n```php\n$text = <<<TXT\nDear $first,\nwelcome to our school!\nTXT;\n```",
   "code": "<?php\n$first = \"Firdavs\";\n$school = \"Adolat\";\n$text = $first . \" studies at \" . $school;\n$text .= \".\";\necho $text, \"\\n\";\necho \"Length: \" . strlen($text) . \"\\n\";\necho \"First letter: \" . $text[0] . \"\\n\";\necho \"Last letter: \" . $text[-1] . \"\\n\";",
   "ex": [
    [
     "Heredoc for long text",
     "<?php\n$name = \"Sitora\";\necho <<<TXT\nHello, $name!\nYour lesson starts at 9:00.\n\nTXT;"
    ]
   ],
   "x": [
    "Get the length of a string.",
    "$n = ___(\"hello\");",
    [
     "strlen"
    ]
   ],
   "xs": [
    [
     "Add text to the end of $s.",
     "$s ___ \"!\";",
     [
      ".="
     ]
    ]
   ],
   "q": [
    "Which quotes replace $name with its value?",
    [
     "Double quotes \"...\"",
     "Single quotes '...'",
     "Both kinds of quotes"
    ],
    0
   ],
   "out": "Firdavs studies at Adolat.\nLength: 26\nFirst letter: F\nLast letter: ."
  },
  {
   "t": "String Functions",
   "ch": "Strings and Math",
   "b": "PHP has many built-in functions for text:\n\n| Function | Example | Result |\n|---|---|---|\n| strtoupper | strtoupper(\"php\") | PHP |\n| strtolower | strtolower(\"PHP\") | php |\n| ucfirst | ucfirst(\"ali\") | Ali |\n| trim | trim(\"  hi  \") | hi |\n| str_replace | str_replace(\"a\", \"o\", \"cat\") | cot |\n| strpos | strpos(\"hello\", \"l\") | 2 |\n| substr | substr(\"hello\", 1, 3) | ell |\n| str_contains | str_contains(\"hello\", \"ell\") | true |\n| str_repeat | str_repeat(\"-\", 5) | ----- |\n| strrev | strrev(\"abc\") | cba |\n\n## sprintf and number_format\n```php\nsprintf(\"%s has %d points\", \"Ali\", 90);\nsprintf(\"%.2f\", 3.14159);         // 3.14\nnumber_format(1234567.891, 2);    // 1,234,567.89\n```",
   "code": "<?php\n$city = \"  dushanbe  \";\n$clean = trim($city);\necho ucfirst($clean), \"\\n\";\necho strtoupper($clean), \"\\n\";\necho str_replace(\"d\", \"D\", $clean), \"\\n\";\necho substr($clean, 0, 4), \"\\n\";\necho strpos($clean, \"shan\"), \"\\n\";\necho str_repeat(\"=\", 10), \"\\n\";",
   "ex": [
    [
     "sprintf and number_format",
     "<?php\n$price = 1250.5;\necho sprintf(\"Price: %.2f\", $price), \"\\n\";\necho number_format($price, 2), \"\\n\";\necho sprintf(\"%s is %d years old\", \"Nilufar\", 13), \"\\n\";"
    ]
   ],
   "x": [
    "Make all letters capital.",
    "echo ___(\"hello\");",
    [
     "strtoupper"
    ]
   ],
   "xs": [
    [
     "Replace text inside a string.",
     "echo ___(\"cat\", \"dog\", $text);",
     [
      "str_replace"
     ]
    ]
   ],
   "q": [
    "What does strrev(\"PHP\") return?",
    [
     "php",
     "PHP",
     "HPP"
    ],
    1
   ],
   "out": "Dushanbe\nDUSHANBE\nDushanbe\ndush\n2\n=========="
  },
  {
   "t": "Numbers and Math",
   "ch": "Strings and Math",
   "b": "## Arithmetic operators\n| Operator | Meaning | Example | Result |\n|---|---|---|---|\n| + | add | 7 + 2 | 9 |\n| - | subtract | 7 - 2 | 5 |\n| * | multiply | 7 * 2 | 14 |\n| / | divide | 7 / 2 | 3.5 |\n| % | remainder | 7 % 2 | 1 |\n| ** | power | 2 ** 3 | 8 |\n\nUnlike Java and C++, `7 / 2` in PHP gives `3.5`. For whole-number division use `intdiv(7, 2)` → `3`.\n\n## Shortcuts\n`$x += 5`, `$x -= 2`, `$x *= 3`, `$x++`, `$x--`\n\n## Math functions\n| Function | Example | Result |\n|---|---|---|\n| round | round(3.567, 2) | 3.57 |\n| floor / ceil | floor(4.8) / ceil(4.2) | 4 / 5 |\n| abs | abs(-7) | 7 |\n| sqrt | sqrt(81) | 9 |\n| max / min | max(3, 9, 5) | 9 |\n| rand | rand(1, 6) | 1 … 6 |\n| pi | pi() | 3.14159… |",
   "code": "<?php\n$a = 17;\n$b = 5;\necho $a + $b, \"\\n\";\necho $a / $b, \"\\n\";\necho intdiv($a, $b), \"\\n\";\necho $a % $b, \"\\n\";\necho $a ** 2, \"\\n\";\necho round(10 / 3, 2), \"\\n\";\necho max(4, 19, 7), \"\\n\";",
   "ex": [
    [
     "Area of a circle",
     "<?php\n$r = 3;\n$area = pi() * $r ** 2;\necho \"Area: \" . round($area, 2);"
    ],
    [
     "Roll a dice",
     "<?php\n$dice = rand(1, 6);\necho \"You rolled $dice\";"
    ]
   ],
   "x": [
    "Get the remainder of 10 divided by 3.",
    "$r = 10 ___ 3;",
    [
     "%"
    ]
   ],
   "xs": [
    [
     "Round to 2 decimals.",
     "echo ___($x, 2);",
     [
      "round"
     ]
    ]
   ],
   "q": [
    "What does 9 / 2 give in PHP?",
    [
     "4",
     "5",
     "4.5"
    ],
    2
   ],
   "out": "22\n3.4\n3\n2\n289\n3.33\n19"
  },
  {
   "t": "Constants and Comparison",
   "ch": "Strings and Math",
   "b": "## Constants\nA **constant** is a value that never changes. It has no `$`:\n```php\ndefine(\"SCHOOL\", \"Adolat\");\nconst MAX_MARK = 10;\necho SCHOOL;\n```\nPHP has built-in constants too: `PHP_VERSION`, `PHP_EOL` (a new line), `M_PI`.\n\n## Comparison operators\n| Operator | Meaning |\n|---|---|\n| == | equal value |\n| === | equal value **and** same type |\n| != | not equal |\n| !== | not identical |\n| < > <= >= | less, greater … |\n| <=> | spaceship: -1, 0 or 1 |\n\n```php\nvar_dump(5 == \"5\");    // true\nvar_dump(5 === \"5\");   // false – int and string\n```\n> Use `===` when you can. It avoids surprises from automatic type changes.\n\n## Logical operators\n`&&` (and), `||` (or), `!` (not)",
   "code": "<?php\ndefine(\"SCHOOL\", \"Adolat\");\nconst MAX_MARK = 10;\necho SCHOOL . \" - max mark \" . MAX_MARK . PHP_EOL;\nvar_dump(5 == \"5\");\nvar_dump(5 === \"5\");\nvar_dump(3 <=> 7);\nvar_dump(true && false);",
   "ex": [
    [
     "The spaceship operator",
     "<?php\necho 5 <=> 3, PHP_EOL;\necho 5 <=> 5, PHP_EOL;\necho 3 <=> 5, PHP_EOL;"
    ]
   ],
   "x": [
    "Check value AND type.",
    "if ($a ___ $b) { }",
    [
     "==="
    ]
   ],
   "xs": [
    [
     "Create a constant with a function.",
     "___(\"LIMIT\", 100);",
     [
      "define"
     ]
    ]
   ],
   "q": [
    "What is the result of 10 === \"10\"?",
    [
     "false",
     "true",
     "null"
    ],
    0
   ],
   "out": "Adolat - max mark 10\nbool(true)\nbool(false)\nint(-1)\nbool(false)"
  },
  {
   "t": "If and Else",
   "ch": "Conditions and Loops",
   "b": "```php\n$mark = 8;\nif ($mark >= 9) {\n  echo \"Excellent\";\n} elseif ($mark >= 6) {\n  echo \"Good\";\n} else {\n  echo \"Try again\";\n}\n```\nPHP checks the conditions from top to bottom and runs the **first** true block. Note: `elseif` is one word in PHP (`else if` also works).\n\n## The ternary operator\n```php\n$type = ($age >= 18) ? \"adult\" : \"child\";\n```\n\n## The null coalescing operator ??\nGives a default value when a variable does not exist or is null – very common with form data:\n```php\n$name = $_GET[\"name\"] ?? \"Guest\";\n```",
   "code": "<?php\n$temperature = 24;\nif ($temperature > 30) {\n  echo \"Very hot\\n\";\n} elseif ($temperature > 20) {\n  echo \"Warm\\n\";\n} else {\n  echo \"Cold\\n\";\n}\n$age = 15;\necho ($age >= 18) ? \"Adult\\n\" : \"Not adult yet\\n\";",
   "ex": [
    [
     "AND, OR and ??",
     "<?php\n$age = 13;\n$ticket = true;\nif ($age >= 12 && $ticket) {\n  echo \"Welcome!\\n\";\n}\n$nickname = null;\necho $nickname ?? \"No nickname\", \"\\n\";"
    ]
   ],
   "x": [
    "PHP writes \"else if\" as one word.",
    "} ___ ($x > 5) {",
    [
     "elseif",
     "else if"
    ]
   ],
   "xs": [
    [
     "Use a default value when $name is null.",
     "echo $name ___ \"Guest\";",
     [
      "??"
     ]
    ]
   ],
   "q": [
    "What does $x ?? \"none\" return when $x is 0?",
    [
     "\"none\"",
     "0",
     "null"
    ],
    1
   ],
   "out": "Warm\nNot adult yet"
  },
  {
   "t": "Switch and Match",
   "ch": "Conditions and Loops",
   "b": "## switch\n```php\nswitch ($day) {\n  case 1:\n    echo \"Monday\";\n    break;\n  case 2:\n    echo \"Tuesday\";\n    break;\n  default:\n    echo \"Another day\";\n}\n```\nDo not forget `break` – without it PHP continues into the next case.\n\n## match (PHP 8)\n`match` is shorter and **returns** a value. It uses strict comparison (`===`) and needs no `break`:\n```php\n$name = match ($day) {\n  1 => \"Monday\",\n  2 => \"Tuesday\",\n  6, 7 => \"Weekend\",\n  default => \"Another day\",\n};\n```",
   "code": "<?php\n$grade = \"B\";\nswitch ($grade) {\n  case \"A\":\n    echo \"Excellent!\\n\";\n    break;\n  case \"B\":\n    echo \"Well done\\n\";\n    break;\n  default:\n    echo \"Keep trying\\n\";\n}\n$month = 7;\n$season = match (true) {\n  $month <= 2, $month == 12 => \"Winter\",\n  $month <= 5 => \"Spring\",\n  $month <= 8 => \"Summer\",\n  default => \"Autumn\",\n};\necho $season, \"\\n\";",
   "ex": [
    [
     "match with several values",
     "<?php\n$day = 6;\necho match ($day) {\n  1, 2, 3, 4, 5 => \"School day\",\n  6, 7 => \"Weekend\",\n};"
    ]
   ],
   "x": [
    "Stop a switch after a case.",
    "___;",
    [
     "break"
    ]
   ],
   "xs": [
    [
     "The PHP 8 expression that returns a value.",
     "$x = ___ ($n) { 1 => \"one\", default => \"many\" };",
     [
      "match"
     ]
    ]
   ],
   "q": [
    "Which comparison does match use?",
    [
     "Loose, like ==",
     "It compares only the types",
     "Strict, like ==="
    ],
    2
   ],
   "out": "Well done\nSummer"
  },
  {
   "t": "While Loops",
   "ch": "Conditions and Loops",
   "b": "A `while` loop repeats its block **as long as** the condition is true:\n```php\n$i = 1;\nwhile ($i <= 5) {\n  echo $i;\n  $i++;\n}\n```\n> Always change the variable inside the loop, or it never stops.\n\n## do … while\nRuns the block **at least once**, then checks the condition:\n```php\n$n = 10;\ndo {\n  echo $n;\n} while ($n < 5);   // prints 10 once\n```\n\n## break and continue\n- `break` – leave the loop\n- `continue` – skip to the next round",
   "code": "<?php\n$count = 5;\nwhile ($count > 0) {\n  echo \"Countdown: $count\\n\";\n  $count--;\n}\necho \"Go!\\n\";",
   "ex": [
    [
     "Sum of 1 to 100",
     "<?php\n$i = 1;\n$sum = 0;\nwhile ($i <= 100) {\n  $sum += $i;\n  $i++;\n}\necho $sum;"
    ],
    [
     "break and continue",
     "<?php\n$n = 0;\nwhile (true) {\n  $n++;\n  if ($n % 2 == 0) continue;\n  if ($n > 9) break;\n  echo $n, \" \";\n}"
    ]
   ],
   "x": [
    "Repeat while the condition is true.",
    "___ ($i < 10) { $i++; }",
    [
     "while"
    ]
   ],
   "xs": [
    [
     "Leave the loop now.",
     "if ($found) ___;",
     [
      "break"
     ]
    ]
   ],
   "q": [
    "How many times does a do-while loop run at least?",
    [
     "1",
     "0",
     "2"
    ],
    0
   ],
   "out": "Countdown: 5\nCountdown: 4\nCountdown: 3\nCountdown: 2\nCountdown: 1\nGo!"
  },
  {
   "t": "For and Foreach",
   "ch": "Conditions and Loops",
   "b": "## for\nUse `for` when you know how many times to repeat:\n```php\nfor ($i = 1; $i <= 5; $i++) {\n  echo $i;\n}\n```\nThree parts: start; condition; step.\n\n## foreach\n`foreach` goes through every item of an **array** – the most used loop in PHP:\n```php\n$fruits = [\"apple\", \"pear\", \"grape\"];\nforeach ($fruits as $fruit) {\n  echo $fruit;\n}\n```\nWith keys:\n```php\nforeach ($fruits as $index => $fruit) {\n  echo \"$index: $fruit\";\n}\n```",
   "code": "<?php\nfor ($i = 1; $i <= 5; $i++) {\n  echo \"7 x $i = \" . (7 * $i) . \"\\n\";\n}\n$subjects = [\"Maths\", \"ICT\", \"English\"];\nforeach ($subjects as $n => $subject) {\n  echo ($n + 1) . \". $subject\\n\";\n}",
   "ex": [
    [
     "A star triangle",
     "<?php\nfor ($row = 1; $row <= 4; $row++) {\n  echo str_repeat(\"*\", $row), \"\\n\";\n}"
    ]
   ],
   "x": [
    "Loop through every item of an array.",
    "___ ($list as $item) { }",
    [
     "foreach"
    ]
   ],
   "xs": [
    [
     "Complete the foreach with keys.",
     "foreach ($marks as $name ___ $mark) { }",
     [
      "=>"
     ]
    ]
   ],
   "q": [
    "Which loop is made for going through arrays?",
    [
     "do-while",
     "foreach",
     "switch"
    ],
    1
   ],
   "out": "7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n1. Maths\n2. ICT\n3. English"
  },
  {
   "t": "Indexed Arrays",
   "ch": "Arrays",
   "b": "An **array** keeps many values in one variable.\n\n```php\n$colors = [\"red\", \"green\", \"blue\"];\necho $colors[0];       // red\n$colors[1] = \"yellow\"; // change\n$colors[] = \"white\";   // add to the end\necho count($colors);   // 4\n```\nIndexes start at **0**.\n\n## Printing an array\n`echo` cannot print a whole array. Use:\n- `print_r($colors)` – a readable list\n- `var_dump($colors)` – with types\n- `implode(\", \", $colors)` – join into one string\n\n## Arrays can grow\nUnlike Java arrays, PHP arrays change size freely and can even mix types.",
   "code": "<?php\n$subjects = [\"Maths\", \"ICT\", \"English\"];\necho $subjects[1], \"\\n\";\n$subjects[] = \"Physics\";\n$subjects[0] = \"Algebra\";\necho count($subjects), \"\\n\";\necho implode(\", \", $subjects), \"\\n\";\nprint_r($subjects);",
   "ex": [
    [
     "Turning a string into an array",
     "<?php\n$words = explode(\" \", \"I love PHP\");\nprint_r($words);\necho count($words);"
    ]
   ],
   "x": [
    "Get the number of items in an array.",
    "$n = ___($list);",
    [
     "count"
    ]
   ],
   "xs": [
    [
     "Add an item to the end of the array.",
     "$list___ = \"new\";",
     [
      "[]"
     ]
    ]
   ],
   "q": [
    "What does implode(\", \", [\"a\", \"b\"]) return?",
    [
     "[\"a\", \"b\"]",
     "\"ab, \"",
     "\"a, b\""
    ],
    2
   ],
   "out": "ICT\n4\nAlgebra, ICT, English, Physics\nArray\n(\n    [0] => Algebra\n    [1] => ICT\n    [2] => English\n    [3] => Physics\n)"
  },
  {
   "t": "Associative Arrays",
   "ch": "Arrays",
   "b": "An **associative array** uses named **keys** instead of numbers – like a dictionary.\n\n```php\n$student = [\n  \"name\" => \"Ali\",\n  \"age\" => 13,\n  \"city\" => \"Dushanbe\",\n];\necho $student[\"name\"];     // Ali\n$student[\"age\"] = 14;      // change\n$student[\"class\"] = \"7A\";  // add a new key\n```\n\n## Loop with keys\n```php\nforeach ($student as $key => $value) {\n  echo \"$key: $value\";\n}\n```\n\n## Useful checks\n- `array_key_exists(\"age\", $student)` or `isset($student[\"age\"])`\n- `array_keys($student)` – all keys\n- `array_values($student)` – all values\n- `unset($student[\"city\"])` – remove a key",
   "code": "<?php\n$marks = [\"Ali\" => 8, \"Zarina\" => 10, \"Daler\" => 7];\n$marks[\"Sitora\"] = 9;\n$marks[\"Ali\"] = 9;\nforeach ($marks as $name => $mark) {\n  echo \"$name: $mark\\n\";\n}\necho \"Students: \" . count($marks) . \"\\n\";\necho isset($marks[\"Daler\"]) ? \"Daler is here\\n\" : \"No Daler\\n\";",
   "ex": [
    [
     "Counting words",
     "<?php\n$text = \"a b a c b a\";\n$count = [];\nforeach (explode(\" \", $text) as $w) {\n  $count[$w] = ($count[$w] ?? 0) + 1;\n}\nprint_r($count);"
    ]
   ],
   "x": [
    "Write the arrow between a key and a value.",
    "$age = [\"Ali\" ___ 13];",
    [
     "=>"
    ]
   ],
   "xs": [
    [
     "Remove a key from an array.",
     "___($student[\"city\"]);",
     [
      "unset"
     ]
    ]
   ],
   "q": [
    "In [\"name\" => \"Ali\"], what is \"name\"?",
    [
     "The key",
     "The value",
     "The index number 0"
    ],
    0
   ],
   "out": "Ali: 9\nZarina: 10\nDaler: 7\nSitora: 9\nStudents: 4\nDaler is here"
  },
  {
   "t": "Array Functions",
   "ch": "Arrays",
   "b": "PHP has more than 70 array functions. The most useful:\n\n| Function | Does |\n|---|---|\n| sort / rsort | sort values up / down |\n| asort / arsort | sort by value, keep keys |\n| ksort | sort by key |\n| in_array | is a value in the array? |\n| array_search | find the key of a value |\n| array_sum | add all numbers |\n| array_push / array_pop | add / remove at the end |\n| array_slice | take a part |\n| array_merge | join arrays |\n| array_unique | remove duplicates |\n| array_reverse | reverse the order |\n\n```php\n$n = [5, 2, 9];\nsort($n);              // [2, 5, 9]\narray_sum($n);         // 16\nin_array(9, $n);       // true\nmax($n);               // 9\n```",
   "code": "<?php\n$marks = [7, 10, 6, 9, 8];\nsort($marks);\necho implode(\" \", $marks), \"\\n\";\nrsort($marks);\necho implode(\" \", $marks), \"\\n\";\necho \"Sum: \" . array_sum($marks) . \"\\n\";\necho \"Average: \" . array_sum($marks) / count($marks) . \"\\n\";\necho \"Max: \" . max($marks) . \"\\n\";\nvar_dump(in_array(10, $marks));",
   "ex": [
    [
     "Sort by value, highest first, keeping the keys",
     "<?php\n$points = [\"Ali\" => 30, \"Malika\" => 50, \"Daler\" => 40];\narsort($points);\nforeach ($points as $name => $p) {\n  echo \"$name - $p\\n\";\n}"
    ],
    [
     "Merge and remove duplicates",
     "<?php\n$a = [\"red\", \"blue\"];\n$b = [\"blue\", \"green\"];\nprint_r(array_unique(array_merge($a, $b)));"
    ]
   ],
   "x": [
    "Add all numbers in an array.",
    "$total = ___($prices);",
    [
     "array_sum"
    ]
   ],
   "xs": [
    [
     "Is \"ICT\" inside the array?",
     "if (___(\"ICT\", $subjects)) { }",
     [
      "in_array"
     ]
    ]
   ],
   "q": [
    "Which function sorts an associative array by value from highest to lowest and keeps the keys?",
    [
     "rsort",
     "arsort",
     "ksort"
    ],
    1
   ],
   "out": "6 7 8 9 10\n10 9 8 7 6\nSum: 40\nAverage: 8\nMax: 10\nbool(true)"
  },
  {
   "t": "Multidimensional Arrays",
   "ch": "Arrays",
   "b": "Arrays can contain other arrays. This is how PHP stores **tables** and data from databases.\n\n```php\n$students = [\n  [\"name\" => \"Ali\", \"mark\" => 8],\n  [\"name\" => \"Sara\", \"mark\" => 10],\n];\necho $students[1][\"name\"];   // Sara\n```\n\n## Looping through a table\n```php\nforeach ($students as $s) {\n  echo $s[\"name\"] . \": \" . $s[\"mark\"];\n}\n```\n\n## Making an HTML table\nPHP often turns such arrays into HTML:\n```php\necho \"<table>\";\nforeach ($students as $s) {\n  echo \"<tr><td>{$s['name']}</td><td>{$s['mark']}</td></tr>\";\n}\necho \"</table>\";\n```",
   "code": "<?php\n$students = [\n  [\"name\" => \"Ali\", \"class\" => \"7A\", \"mark\" => 8],\n  [\"name\" => \"Sara\", \"class\" => \"7B\", \"mark\" => 10],\n  [\"name\" => \"Umed\", \"class\" => \"7A\", \"mark\" => 6],\n];\nforeach ($students as $s) {\n  echo str_pad($s[\"name\"], 8) . $s[\"class\"] . \"  \" . $s[\"mark\"] . \"\\n\";\n}\necho \"Second student: \" . $students[1][\"name\"] . \"\\n\";",
   "ex": [
    [
     "An HTML table from an array",
     "<?php\n$rows = [[\"Bread\", 4], [\"Milk\", 9]];\necho \"<table>\\n\";\nforeach ($rows as [$item, $price]) {\n  echo \"  <tr><td>$item</td><td>$price</td></tr>\\n\";\n}\necho \"</table>\\n\";"
    ]
   ],
   "x": [
    "Get the mark of the first student.",
    "echo $students[0][___];",
    [
     "\"mark\"",
     "'mark'"
    ]
   ],
   "xs": [
    [
     "Complete the loop over rows.",
     "___ ($table as $row) { }",
     [
      "foreach"
     ]
    ]
   ],
   "q": [
    "What is $grid[1][0] in [[1, 2], [3, 4]]?",
    [
     "2",
     "4",
     "3"
    ],
    2
   ],
   "out": "Ali     7A  8\nSara    7B  10\nUmed    7A  6\nSecond student: Sara"
  },
  {
   "t": "Functions",
   "ch": "Functions",
   "b": "A **function** is a named block of code. Write it once, **call** it many times.\n\n```php\nfunction sayHello() {\n  echo \"Hello!\";\n}\n\nsayHello();\nsayHello();\n```\n- Function names are not case-sensitive, but use the same spelling everywhere\n- A good name is a verb: `showMenu`, `countWords`\n\n## Return a value\n```php\nfunction square($n) {\n  return $n * $n;\n}\necho square(6);   // 36\n```\n`return` also stops the function.\n\nPHP already has more than 1000 built-in functions – `strlen`, `count`, `round` – and you can add your own.",
   "code": "<?php\nfunction line() {\n  echo str_repeat(\"-\", 20) . \"\\n\";\n}\n\nfunction greet($name) {\n  return \"Welcome, $name!\";\n}\n\nline();\necho greet(\"Malika\") . \"\\n\";\necho greet(\"Daler\") . \"\\n\";\nline();",
   "ex": [
    [
     "A function in a loop",
     "<?php\nfunction isEven($n) {\n  return $n % 2 == 0;\n}\n\nfor ($i = 1; $i <= 6; $i++) {\n  echo $i . (isEven($i) ? \" even\" : \" odd\") . \"\\n\";\n}"
    ]
   ],
   "x": [
    "Create a function.",
    "___ hello() { echo \"Hi\"; }",
    [
     "function"
    ]
   ],
   "xs": [
    [
     "Give back the result.",
     "___ $a + $b;",
     [
      "return"
     ]
    ]
   ],
   "q": [
    "What does a function need to give back a value?",
    [
     "The return keyword",
     "The echo keyword",
     "The global keyword"
    ],
    0
   ],
   "out": "--------------------\nWelcome, Malika!\nWelcome, Daler!\n--------------------"
  },
  {
   "t": "Parameters and Types",
   "ch": "Functions",
   "b": "## Default values\nA parameter can have a default value, used when no argument is given:\n```php\nfunction greet($name = \"Guest\") {\n  return \"Hello, $name\";\n}\ngreet();        // Hello, Guest\ngreet(\"Ali\");   // Hello, Ali\n```\n\n## Type declarations\nModern PHP can check the types of parameters and of the result:\n```php\nfunction average(array $marks): float {\n  return array_sum($marks) / count($marks);\n}\n```\nIf you pass the wrong type, PHP shows an error – this finds bugs early.\n\n## Named arguments (PHP 8)\n```php\nfunction order(string $item, int $count = 1, bool $gift = false) { ... }\norder(\"Book\", gift: true);\n```\n\n## Many arguments\n```php\nfunction total(...$numbers) {\n  return array_sum($numbers);\n}\ntotal(4, 5, 6);   // 15\n```",
   "code": "<?php\nfunction average(array $marks): float {\n  return array_sum($marks) / count($marks);\n}\n\nfunction result(float $avg, float $pass = 6): string {\n  return $avg >= $pass ? \"Passed\" : \"Failed\";\n}\n\n$avg = average([7, 8, 9, 6]);\necho \"Average: $avg\\n\";\necho result($avg) . \"\\n\";\necho result($avg, pass: 9) . \"\\n\";",
   "ex": [
    [
     "Any number of arguments",
     "<?php\nfunction total(...$prices) {\n  return array_sum($prices);\n}\n\necho total(12, 30, 8), \"\\n\";\necho total(5), \"\\n\";"
    ]
   ],
   "x": [
    "Give a parameter a default value.",
    "function hi($name ___ \"Guest\") { }",
    [
     "="
    ]
   ],
   "xs": [
    [
     "This function returns a string.",
     "function title(): ___ { return \"Hi\"; }",
     [
      "string"
     ]
    ]
   ],
   "q": [
    "What does greet() print if the function is greet($name = \"Guest\")?",
    [
     "It shows an error",
     "It uses \"Guest\"",
     "It uses an empty name \"\""
    ],
    1
   ],
   "out": "Average: 7.5\nPassed\nFailed"
  },
  {
   "t": "Scope and References",
   "ch": "Functions",
   "b": "## Scope\nVariables inside a function are **local** – they do not see variables outside:\n```php\n$school = \"Adolat\";\nfunction show() {\n  echo $school;   // Warning: undefined variable\n}\n```\nPass the value as a parameter instead. (`global $school;` also works, but parameters are cleaner.)\n\n## static variables\nA `static` variable keeps its value between calls:\n```php\nfunction counter() {\n  static $n = 0;\n  $n++;\n  return $n;\n}\n```\n\n## Passing by reference\nNormally a function gets a **copy**. With `&` it gets the real variable and can change it:\n```php\nfunction addBonus(&$score) {\n  $score += 10;\n}\n$s = 50;\naddBonus($s);   // $s is now 60\n```",
   "code": "<?php\nfunction counter() {\n  static $n = 0;\n  $n++;\n  return $n;\n}\n\nfunction addBonus(&$score, $bonus) {\n  $score += $bonus;\n}\n\necho counter(), counter(), counter(), \"\\n\";\n$points = 50;\naddBonus($points, 10);\necho \"Points: $points\\n\";",
   "ex": [
    [
     "A copy does not change the original",
     "<?php\nfunction double($x) {\n  $x = $x * 2;\n  return $x;\n}\n\n$a = 5;\n$b = double($a);\necho \"a = $a, b = $b\";"
    ]
   ],
   "x": [
    "Pass a variable by reference.",
    "function grow(___$n) { $n++; }",
    [
     "&"
    ]
   ],
   "xs": [
    [
     "Keep the value between calls.",
     "___ $calls = 0;",
     [
      "static"
     ]
    ]
   ],
   "q": [
    "Can a function see a normal variable created outside it?",
    [
     "Yes, every variable is visible everywhere",
     "Yes, but only if its name starts with $_",
     "No, only if it is passed in or made global"
    ],
    2
   ],
   "out": "123\nPoints: 60"
  },
  {
   "t": "Anonymous and Arrow Functions",
   "ch": "Functions",
   "b": "## Anonymous functions\nA function without a name can be stored in a variable or passed to another function:\n```php\n$double = function ($x) {\n  return $x * 2;\n};\necho $double(5);   // 10\n```\n\n## Arrow functions\nA shorter form for one expression:\n```php\n$triple = fn($x) => $x * 3;\n```\n\n## Callbacks\nMany array functions take a function as an argument:\n```php\n$marks = [4, 9, 7, 10];\n$good = array_filter($marks, fn($m) => $m >= 7);   // [9, 7, 10]\n$plus = array_map(fn($m) => $m + 1, $marks);       // [5, 10, 8, 11]\nusort($marks, fn($a, $b) => $b <=> $a);            // 10, 9, 7, 4\n```\n`usort` with the spaceship operator `<=>` is the easy way to sort by any rule.",
   "code": "<?php\n$prices = [120, 45, 300, 80];\n$cheap = array_filter($prices, fn($p) => $p < 100);\n$withTax = array_map(fn($p) => $p * 1.1, $prices);\nusort($prices, fn($a, $b) => $b <=> $a);\necho implode(\", \", $cheap), \"\\n\";\necho implode(\", \", $withTax), \"\\n\";\necho implode(\", \", $prices), \"\\n\";",
   "ex": [
    [
     "Sorting rows by a field",
     "<?php\n$players = [\n  [\"name\" => \"Ali\", \"score\" => 70],\n  [\"name\" => \"Sara\", \"score\" => 95],\n  [\"name\" => \"Daler\", \"score\" => 80],\n];\nusort($players, fn($a, $b) => $b[\"score\"] <=> $a[\"score\"]);\nforeach ($players as $p) {\n  echo $p[\"name\"] . \" \" . $p[\"score\"] . \"\\n\";\n}"
    ]
   ],
   "x": [
    "Write a short arrow function.",
    "$sq = ___($x) => $x * $x;",
    [
     "fn"
    ]
   ],
   "xs": [
    [
     "Keep only the items that pass a test.",
     "$big = ___($nums, fn($n) => $n > 10);",
     [
      "array_filter"
     ]
    ]
   ],
   "q": [
    "Which call sorts numbers from biggest to smallest?",
    [
     "usort($a, fn($x, $y) => $y <=> $x)",
     "usort($a, fn($x, $y) => $x <=> $y)",
     "usort($a, fn($x, $y) => $x + $y)"
    ],
    0
   ],
   "out": "45, 80\n132, 49.5, 330, 88\n300, 120, 80, 45"
  },
  {
   "t": "Classes and Objects",
   "ch": "Object-Oriented PHP",
   "b": "A **class** is a plan. An **object** is a real thing made from that plan with `new`.\n\n```php\nclass Student {\n  public $name;\n  public $grade;\n\n  public function introduce() {\n    return \"I am $this->name\";\n  }\n}\n\n$s = new Student();\n$s->name = \"Ali\";\necho $s->introduce();\n```\n- **Properties** are the variables of a class, **methods** are its functions\n- PHP uses the **arrow** `->` to reach properties and methods (not a dot)\n- `$this` means \"this object\"",
   "code": "<?php\nclass Dog {\n  public $name;\n  public $age;\n\n  public function bark() {\n    return \"$this->name ($this->age years) says: Woof!\";\n  }\n}\n\n$d1 = new Dog();\n$d1->name = \"Rex\";\n$d1->age = 3;\n$d2 = new Dog();\n$d2->name = \"Bobik\";\n$d2->age = 5;\necho $d1->bark() . \"\\n\";\necho $d2->bark() . \"\\n\";",
   "ex": [
    [
     "A method that calculates",
     "<?php\nclass Rectangle {\n  public $width = 0;\n  public $height = 0;\n\n  public function area() {\n    return $this->width * $this->height;\n  }\n}\n\n$r = new Rectangle();\n$r->width = 4;\n$r->height = 3;\necho \"Area: \" . $r->area();"
    ]
   ],
   "x": [
    "Reach a property of an object.",
    "echo $car___color;",
    [
     "->"
    ]
   ],
   "xs": [
    [
     "Inside a class, the current object is…",
     "return ___->name;",
     [
      "$this"
     ]
    ]
   ],
   "q": [
    "Which symbol calls a method of an object in PHP?",
    [
     ".",
     "->",
     "::"
    ],
    1
   ],
   "out": "Rex (3 years) says: Woof!\nBobik (5 years) says: Woof!"
  },
  {
   "t": "Constructors and Access",
   "ch": "Object-Oriented PHP",
   "b": "## The constructor\n`__construct` runs automatically when an object is created:\n```php\nclass Book {\n  public function __construct(\n    public string $title,\n    public int $pages\n  ) {}\n}\n$b = new Book(\"Shahnameh\", 990);\n```\nThis short form (PHP 8) creates the properties and fills them in one step. The long form is:\n```php\npublic function __construct($title) {\n  $this->title = $title;\n}\n```\n\n## Access modifiers\n| Modifier | Who can use it |\n|---|---|\n| public | everyone |\n| protected | this class and its children |\n| private | only this class |\n\nMake data `private` and change it with methods that check the values – this is **encapsulation**.",
   "code": "<?php\nclass Student {\n  private int $mark = 0;\n\n  public function __construct(private string $name) {}\n\n  public function setMark(int $mark): void {\n    if ($mark >= 1 && $mark <= 10) {\n      $this->mark = $mark;\n    } else {\n      echo \"Wrong mark: $mark\\n\";\n    }\n  }\n\n  public function info(): string {\n    return \"$this->name: $this->mark\";\n  }\n}\n\n$s = new Student(\"Malika\");\n$s->setMark(9);\n$s->setMark(15);\necho $s->info() . \"\\n\";",
   "ex": [
    [
     "The long constructor form",
     "<?php\nclass Book {\n  public $title;\n  public $pages;\n\n  public function __construct($title, $pages) {\n    $this->title = $title;\n    $this->pages = $pages;\n  }\n}\n\n$b = new Book(\"The Little Prince\", 96);\necho \"$b->title - $b->pages pages\";"
    ]
   ],
   "x": [
    "Write the name of the constructor method.",
    "public function ___($name) { }",
    [
     "__construct"
    ]
   ],
   "xs": [
    [
     "Only this class can use the property.",
     "___ $balance = 0;",
     [
      "private"
     ]
    ]
   ],
   "q": [
    "When does __construct run?",
    [
     "When the program ends",
     "Every time a property is read",
     "When the object is created with new"
    ],
    2
   ],
   "out": "Wrong mark: 15\nMalika: 9"
  },
  {
   "t": "Inheritance",
   "ch": "Object-Oriented PHP",
   "b": "A class can **extend** another class and get all its public and protected properties and methods.\n\n```php\nclass Animal {\n  public function __construct(protected string $name) {}\n  public function eat() {\n    return \"$this->name is eating\";\n  }\n}\n\nclass Cat extends Animal {\n  public function meow() {\n    return \"$this->name says meow\";\n  }\n}\n```\n\n## Overriding\nA child can write its own version of a parent's method. Use `parent::` to call the parent version:\n```php\npublic function eat() {\n  return parent::eat() . \" fish\";\n}\n```\n\n## final\nA `final` class cannot be extended, and a `final` method cannot be overridden.",
   "code": "<?php\nclass Person {\n  public function __construct(protected string $name) {}\n\n  public function hello() {\n    return \"Hello, I am $this->name\";\n  }\n}\n\nclass Teacher extends Person {\n  public function __construct(string $name, private string $subject) {\n    parent::__construct($name);\n  }\n\n  public function hello() {\n    return parent::hello() . \" and I teach $this->subject\";\n  }\n}\n\n$t = new Teacher(\"Firdavs\", \"ICT\");\necho $t->hello() . \"\\n\";",
   "ex": [
    [
     "Many children, one method name",
     "<?php\nclass Animal {\n  public function sound() { return \"...\"; }\n}\nclass Dog extends Animal {\n  public function sound() { return \"Woof\"; }\n}\nclass Cow extends Animal {\n  public function sound() { return \"Moo\"; }\n}\n\nforeach ([new Dog(), new Cow()] as $a) {\n  echo get_class($a) . \": \" . $a->sound() . \"\\n\";\n}"
    ]
   ],
   "x": [
    "Make Car a child of Vehicle.",
    "class Car ___ Vehicle { }",
    [
     "extends"
    ]
   ],
   "xs": [
    [
     "Call the parent version of a method.",
     "return ___::info();",
     [
      "parent"
     ]
    ]
   ],
   "q": [
    "Which properties can a child class use directly?",
    [
     "public and protected",
     "only the private ones",
     "none of them at all"
    ],
    0
   ],
   "out": "Hello, I am Firdavs and I teach ICT"
  },
  {
   "t": "Interfaces and Static",
   "ch": "Object-Oriented PHP",
   "b": "## Interfaces\nAn **interface** lists methods that a class must have:\n```php\ninterface Shape {\n  public function area(): float;\n}\n\nclass Square implements Shape {\n  public function __construct(private float $side) {}\n  public function area(): float {\n    return $this->side ** 2;\n  }\n}\n```\nA class can implement many interfaces.\n\n## Static members\n`static` properties and methods belong to the **class**, not to an object. Use `::` to reach them:\n```php\nclass Counter {\n  public static int $count = 0;\n  public static function add() {\n    self::$count++;\n  }\n}\nCounter::add();\necho Counter::$count;   // 1\n```\n\n## Class constants\n```php\nclass School {\n  const NAME = \"Adolat\";\n}\necho School::NAME;\n```",
   "code": "<?php\ninterface Shape {\n  public function area(): float;\n  public function name(): string;\n}\n\nclass Square implements Shape {\n  public function __construct(private float $side) {}\n  public function area(): float { return $this->side ** 2; }\n  public function name(): string { return \"Square\"; }\n}\n\nclass Circle implements Shape {\n  public function __construct(private float $r) {}\n  public function area(): float { return pi() * $this->r ** 2; }\n  public function name(): string { return \"Circle\"; }\n}\n\n$shapes = [new Square(3), new Circle(2)];\nforeach ($shapes as $s) {\n  echo $s->name() . \": \" . round($s->area(), 2) . \"\\n\";\n}",
   "ex": [
    [
     "A static counter",
     "<?php\nclass Student {\n  public static int $count = 0;\n  const SCHOOL = \"Adolat\";\n\n  public function __construct(public string $name) {\n    self::$count++;\n  }\n}\n\nnew Student(\"Ali\");\nnew Student(\"Sara\");\necho Student::$count . \" students at \" . Student::SCHOOL;"
    ]
   ],
   "x": [
    "A class promises to have the methods of an interface.",
    "class Ball ___ Shape { }",
    [
     "implements"
    ]
   ],
   "xs": [
    [
     "Reach a static property of the class itself.",
     "___::$count++;",
     [
      "self"
     ]
    ]
   ],
   "q": [
    "Which operator reaches static members and constants?",
    [
     "->",
     "::",
     "=>"
    ],
    1
   ],
   "out": "Square: 9\nCircle: 12.57"
  },
  {
   "t": "Forms and Superglobals",
   "ch": "PHP for the Web",
   "b": "PHP gives you special arrays – **superglobals** – that are available everywhere:\n\n| Array | Contains |\n|---|---|\n| $_GET | data from the address: page.php?name=Ali |\n| $_POST | data sent by a form with method=\"post\" |\n| $_SERVER | information about the server and request |\n| $_SESSION | data kept between pages for one visitor |\n| $_COOKIE | small data saved in the browser |\n\n## A form and its PHP\n```html\n<form action=\"hello.php\" method=\"get\">\n  <input name=\"name\">\n  <button>Send</button>\n</form>\n```\n```php\n// hello.php\n$name = $_GET[\"name\"] ?? \"Guest\";\necho \"Hello, \" . htmlspecialchars($name);\n```\n\n## Never trust input!\nAlways clean what users send. `htmlspecialchars` turns `<` and `>` into safe codes, so nobody can put a script into your page.\n\n> In ECOCODE there is no real browser request, so the examples fill `$_GET` themselves to show how it works.",
   "code": "<?php\n$_GET = [\"name\" => \"Ali\", \"age\" => \"13\"];\n\n$name = $_GET[\"name\"] ?? \"Guest\";\n$age = (int) ($_GET[\"age\"] ?? 0);\n$city = $_GET[\"city\"] ?? \"unknown\";\necho \"Hello, \" . htmlspecialchars($name) . \"\\n\";\necho \"Next year you will be \" . ($age + 1) . \"\\n\";\necho \"City: $city\\n\";",
   "ex": [
    [
     "Why htmlspecialchars matters",
     "<?php\n$comment = \"<script>alert('hacked')</script>\";\necho htmlspecialchars($comment);"
    ],
    [
     "Checking a form value",
     "<?php\n$_POST = [\"email\" => \"ali@mail\"];\n$email = $_POST[\"email\"] ?? \"\";\nif (filter_var($email, FILTER_VALIDATE_EMAIL)) {\n  echo \"Email OK\";\n} else {\n  echo \"Please enter a correct email\";\n}"
    ]
   ],
   "x": [
    "Read the \"name\" from the address bar.",
    "$name = ___[\"name\"] ?? \"Guest\";",
    [
     "$_GET"
    ]
   ],
   "xs": [
    [
     "Make user text safe for HTML.",
     "echo ___($text);",
     [
      "htmlspecialchars"
     ]
    ]
   ],
   "q": [
    "Which array has the data of a form sent with method=\"post\"?",
    [
     "$_GET",
     "$_SERVER",
     "$_POST"
    ],
    2
   ],
   "out": "Hello, Ali\nNext year you will be 14\nCity: unknown"
  },
  {
   "t": "JSON",
   "ch": "PHP for the Web",
   "b": "**JSON** is the text format that websites and apps use to send data to each other.\n\n## Array → JSON\n```php\n$student = [\"name\" => \"Ali\", \"marks\" => [8, 9]];\necho json_encode($student);\n// {\"name\":\"Ali\",\"marks\":[8,9]}\n```\nAdd `JSON_PRETTY_PRINT` for nice, readable output.\n\n## JSON → array\n```php\n$json = '{\"city\":\"Dushanbe\",\"people\":1000000}';\n$data = json_decode($json, true);   // true = associative array\necho $data[\"city\"];\n```\n\n## Files\nPHP can read and write files – often JSON files used as a small database:\n```php\nfile_put_contents(\"data.json\", json_encode($list));\n$list = json_decode(file_get_contents(\"data.json\"), true);\n```",
   "code": "<?php\n$students = [\n  [\"name\" => \"Ali\", \"mark\" => 8],\n  [\"name\" => \"Sara\", \"mark\" => 10],\n];\necho json_encode($students) . \"\\n\";\necho json_encode($students[1], JSON_PRETTY_PRINT) . \"\\n\";\n$json = '{\"city\":\"Dushanbe\",\"school\":\"Adolat\"}';\n$data = json_decode($json, true);\necho $data[\"school\"] . \" is in \" . $data[\"city\"] . \"\\n\";",
   "ex": [
    [
     "Saving and loading a JSON file",
     "<?php\n$list = [\"bread\", \"milk\"];\nfile_put_contents(\"list.json\", json_encode($list));\n$loaded = json_decode(file_get_contents(\"list.json\"), true);\n$loaded[] = \"eggs\";\necho implode(\", \", $loaded);"
    ]
   ],
   "x": [
    "Turn an array into JSON text.",
    "echo ___($data);",
    [
     "json_encode"
    ]
   ],
   "xs": [
    [
     "Turn JSON text into an associative array.",
     "$a = json_decode($json, ___);",
     [
      "true"
     ]
    ]
   ],
   "q": [
    "What does json_decode($json, true) return?",
    [
     "An associative array",
     "A JSON text string",
     "A new PHP class"
    ],
    0
   ],
   "out": "[{\"name\":\"Ali\",\"mark\":8},{\"name\":\"Sara\",\"mark\":10}]\n{\n    \"name\": \"Sara\",\n    \"mark\": 10\n}\nAdolat is in Dushanbe"
  },
  {
   "t": "Dates and Time",
   "ch": "PHP for the Web",
   "b": "## date()\n`date()` formats the current date and time:\n\n| Code | Means | Example |\n|---|---|---|\n| d | day | 05 |\n| m | month | 09 |\n| Y | year | 2026 |\n| H:i | hours:minutes | 14:30 |\n| l | day name | Monday |\n| D | short day name | Mon |\n\n```php\necho date(\"d.m.Y\");   // 23.12.2026\n```\n\n## Timestamps\nA **timestamp** is the number of seconds since 1 January 1970. `time()` gives the current one, `mktime` and `strtotime` make others:\n```php\n$t = strtotime(\"2027-01-01\");\necho date(\"l\", $t);   // the weekday of New Year\n```\n\n## DateTime\nThe `DateTime` class makes calculations easy:\n```php\n$start = new DateTime(\"2026-09-01\");\n$end = new DateTime(\"2027-05-25\");\necho $start->diff($end)->days;   // days of the school year\n```",
   "code": "<?php\n$t = strtotime(\"2026-09-01\");\necho date(\"d.m.Y\", $t) . \"\\n\";\necho date(\"l\", $t) . \"\\n\";\n$start = new DateTime(\"2026-09-01\");\n$end = new DateTime(\"2027-05-25\");\necho \"School year: \" . $start->diff($end)->days . \" days\\n\";\n$start->modify(\"+10 days\");\necho $start->format(\"d M Y\") . \"\\n\";",
   "ex": [
    [
     "How old are you in days?",
     "<?php\n$birthday = new DateTime(\"2013-03-21\");\n$today = new DateTime(\"2026-12-23\");\necho $birthday->diff($today)->y . \" years, \";\necho $birthday->diff($today)->days . \" days\";"
    ]
   ],
   "x": [
    "Show the year with four digits.",
    "echo date(\"___\");",
    [
     "Y"
    ]
   ],
   "xs": [
    [
     "Turn text like \"2027-01-01\" into a timestamp.",
     "$t = ___(\"2027-01-01\");",
     [
      "strtotime"
     ]
    ]
   ],
   "q": [
    "What is a timestamp?",
    [
     "The time zone of the server",
     "Seconds since 1 January 1970",
     "The date written as text"
    ],
    1
   ],
   "out": "01.09.2026\nTuesday\nSchool year: 266 days\n11 Sep 2026"
  },
  {
   "t": "Exceptions",
   "ch": "PHP for the Web",
   "b": "An **exception** is an error you can catch and handle, so the page does not break.\n\n```php\ntry {\n  $result = intdiv(10, 0);\n} catch (DivisionByZeroError $e) {\n  echo \"Error: \" . $e->getMessage();\n} finally {\n  echo \"Done\";\n}\n```\n\n## Throwing exceptions\n```php\nfunction setAge(int $age) {\n  if ($age < 0) {\n    throw new InvalidArgumentException(\"age cannot be negative\");\n  }\n}\n```\n\n## Catching everything\n`Exception` catches all normal exceptions, and `Throwable` catches every error.\n\n> On a real website, show a friendly message to visitors and write the technical details to a log file.",
   "code": "<?php\nfunction divide(int $a, int $b): int {\n  if ($b === 0) {\n    throw new InvalidArgumentException(\"cannot divide by zero\");\n  }\n  return intdiv($a, $b);\n}\n\ntry {\n  echo divide(10, 2) . \"\\n\";\n  echo divide(5, 0) . \"\\n\";\n  echo \"not printed\\n\";\n} catch (InvalidArgumentException $e) {\n  echo \"Error: \" . $e->getMessage() . \"\\n\";\n} finally {\n  echo \"Check finished\\n\";\n}",
   "ex": [
    [
     "Bad JSON",
     "<?php\ntry {\n  json_decode(\"{bad json}\", true, 512, JSON_THROW_ON_ERROR);\n} catch (JsonException $e) {\n  echo \"Error: \" . $e->getMessage();\n}"
    ]
   ],
   "x": [
    "Put risky code in this block.",
    "___ { risky(); }",
    [
     "try"
    ]
   ],
   "xs": [
    [
     "Create your own error.",
     "___ new Exception(\"Oops\");",
     [
      "throw"
     ]
    ]
   ],
   "q": [
    "What does $e->getMessage() return?",
    [
     "The line number only",
     "The name of the PHP file",
     "The text of the error"
    ],
    2
   ],
   "out": "5\nError: cannot divide by zero\nCheck finished"
  }
 ]
});
